import React, { useEffect, useId, useRef, useState } from "react";
import { copyTextToClipboard } from "@/lib/clipboard";

export interface PlaygroundTest {
  label: string;
  check: string;
}

interface CodePlaygroundProps {
  title?: string;
  mode?: "web" | "python" | "sql";
  initialHtml?: string;
  initialCss?: string;
  initialJs?: string;
  initialCode?: string;
  setupSql?: string;
  defaultTab?: "html" | "css" | "js";
  tests?: PlaygroundTest[];
}

type TestResult = { label: string; pass: boolean; error?: string };
type SqlTableResult = { columns: string[]; values: unknown[][] };

const defaultHtml = `<div class="card">
  <h1>Hello Takkatho! 👋</h1>
  <p>မင်္ဂလာပါ! Live Code Playground တွင် စမ်းသပ် ပြင်ဆင်ကြည့်ပါ။</p>
  <button id="btn">Click Me!</button>
</div>`;

const defaultCss = `body {
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}

.card {
  background: #1e293b;
  padding: 2rem;
  border-radius: 1rem;
  border: 1px solid #334155;
  text-align: center;
  box-shadow: 0 10px 25px -5px rgba(0,0,0,0.5);
}

h1 {
  color: #f97316;
  margin-top: 0;
}

button {
  background: linear-gradient(135deg, #f97316, #f59e0b);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s;
}

button:hover {
  transform: scale(1.05);
}`;

const defaultJs = `document.getElementById('btn').addEventListener('click', () => {
  alert('🎉 Takkatho Playground တွင် အောင်မြင်စွာ စမ်းသပ်ပြီးပါပြီ!');
});`;

interface PythonNamespace {
  destroy(): void;
}

interface PythonRuntime {
  toPy(values: Record<string, string>): PythonNamespace;
  runPythonAsync(code: string, options: { globals: PythonNamespace }): Promise<unknown>;
  setStdout(opts: { batched: (msg: string) => void }): void;
  setStderr(opts: { batched: (msg: string) => void }): void;
}

declare global {
  interface Window {
    __takkathoPyodidePromise?: Promise<PythonRuntime>;
    __takkathoSqlJsPromise?: Promise<{
      Database: new () => {
        run: (sql: string) => void;
        exec: (sql: string) => SqlTableResult[];
        close: () => void;
      };
    }>;
    initSqlJs?: (config: { locateFile: (file: string) => string }) => Promise<unknown>;
  }
}

let pythonRetries = 0;

function loadPyodideRuntime() {
  if (!window.__takkathoPyodidePromise) {
    const indexURL = "https://cdn.jsdelivr.net/pyodide/v0.27.3/full/";
    // Browsers can cache failed module imports. Retry with a fresh URL on the next Run.
    const url = indexURL + "pyodide.mjs" + (pythonRetries ? `?retry=${pythonRetries}` : "");
    window.__takkathoPyodidePromise = import(/* @vite-ignore */ url)
      .then((mod) => mod.loadPyodide({ indexURL }) as Promise<PythonRuntime>)
      .catch((error) => {
        delete window.__takkathoPyodidePromise;
        pythonRetries++;
        throw error;
      });
  }
  return window.__takkathoPyodidePromise;
}

function pythonErrorMessage(error: unknown) {
  // Keep the learner's line number and Python error, omitting Pyodide internals.
  const message = (error instanceof Error ? error.message : String(error)).trim();
  const detail = message.split("\n").at(-1) || message;
  if (detail.startsWith("AssertionError: ")) return detail.slice("AssertionError: ".length);
  const line = Array.from(message.matchAll(/File "<exec>", line (\d+)/g)).at(-1)?.[1];
  return line ? `စာကြောင်း ${line} · ${detail}` : detail;
}

async function loadSqlJsRuntime() {
  if (!window.__takkathoSqlJsPromise) {
    window.__takkathoSqlJsPromise = new Promise((resolve, reject) => {
      const finish = () => {
        if (typeof window.initSqlJs !== "function") {
          reject(new Error("sql.js failed to load"));
          return;
        }
        window
          .initSqlJs({
            locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/${file}`,
          })
          .then((sql) => resolve(sql as Awaited<NonNullable<Window["__takkathoSqlJsPromise"]>>))
          .catch(reject);
      };

      if (typeof window.initSqlJs === "function") {
        finish();
        return;
      }

      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-wasm.js";
      script.async = true;
      script.onload = finish;
      script.onerror = () => reject(new Error("sql.js script load failed"));
      document.head.appendChild(script);
    });
  }
  return window.__takkathoSqlJsPromise;
}

export const CodePlayground: React.FC<CodePlaygroundProps> = ({
  title = "Interactive Live Playground",
  mode = "web",
  initialHtml = defaultHtml,
  initialCss = defaultCss,
  initialJs = defaultJs,
  initialCode = "",
  setupSql = "",
  defaultTab = "html",
  tests = [],
}) => {
  const instanceId = useId();
  const [html, setHtml] = useState(initialHtml);
  const [css, setCss] = useState(initialCss);
  const [js, setJs] = useState(initialJs);
  const [code, setCode] = useState(initialCode);
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">(defaultTab);
  const [srcDoc, setSrcDoc] = useState("");
  const [runId, setRunId] = useState(0);
  const [copied, setCopied] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [sqlResults, setSqlResults] = useState<SqlTableResult[]>([]);
  const [runtimeError, setRuntimeError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [running, setRunning] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const buildDoc = (h: string, c: string, j: string) => {
    const safeTests = JSON.stringify(tests).replace(/<\//g, "<\\/");
    const safeId = JSON.stringify(instanceId);
    const escapedJs = j.replace(/<\/script>/gi, "<\\/script>");
    return `<!DOCTYPE html>
<html>
  <head>
    <style>${c}</style>
  </head>
  <body>
    ${h}
    <script>
      (function () {
        var __id = ${safeId};
        var __logs = [];
        var __origLog = console.log;
        var __origErr = console.error;
        var __fmt = function (args) {
          return Array.prototype.slice.call(args).map(function (a) {
            if (typeof a === "string") return a;
            try { return JSON.stringify(a); } catch (e) { return String(a); }
          }).join(" ");
        };
        console.log = function () {
          __logs.push(__fmt(arguments));
          try { __origLog.apply(console, arguments); } catch (e) {}
        };
        console.error = function () {
          __logs.push("Error: " + __fmt(arguments));
          try { __origErr.apply(console, arguments); } catch (e) {}
        };
        var __userError = "";
        try {
          ${escapedJs}
        } catch (err) {
          __userError = err && err.message ? err.message : String(err);
          __logs.push("Runtime Error: " + __userError);
        }
        var __tests = ${safeTests};
        var __results = [];
        for (var i = 0; i < __tests.length; i++) {
          var t = __tests[i];
          try {
            var fn = new Function(t.check);
            var passed = Boolean(fn());
            __results.push({ label: t.label, pass: passed });
          } catch (err) {
            __results.push({ label: t.label, pass: false, error: err && err.message ? err.message : String(err) });
          }
        }
        try {
          window.parent.postMessage({ type: "takkatho-pg", id: __id, logs: __logs, tests: __results, error: __userError }, "*");
        } catch (e) {}
      })();
    </script>
  </body>
</html>`;
  };

  useEffect(() => {
    if (mode !== "web") return;
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as {
        type?: string;
        id?: string;
        logs?: string[];
        tests?: TestResult[];
        error?: string;
      };
      if (data?.type !== "takkatho-pg" || data.id !== instanceId) return;
      setConsoleLogs(Array.isArray(data.logs) ? data.logs : []);
      setTestResults(Array.isArray(data.tests) ? data.tests : []);
      setRuntimeError(typeof data.error === "string" ? data.error : "");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [instanceId, mode]);

  useEffect(() => {
    if (mode === "web") {
      setSrcDoc(buildDoc(initialHtml, initialCss, initialJs));
    } else {
      setCode(initialCode);
      setConsoleLogs([]);
      setTestResults([]);
      setSqlResults([]);
      setRuntimeError("");
    }
  }, [mode, initialHtml, initialCss, initialJs, initialCode]);

  const runPython = async (source: string) => {
    setRunning(true);
    setRuntimeError("");
    setConsoleLogs([]);
    setTestResults([]);
    setStatusMessage("Python runtime ကို Browser ထဲ Load လုပ်နေပါတယ် (ပထမဆုံးအကြိမ် စက္ကန့်အနည်းငယ် ကြာနိုင်ပါတယ်)...");
    let globals: PythonNamespace | undefined;
    try {
      let pyodide: PythonRuntime;
      try {
        pyodide = await loadPyodideRuntime();
      } catch {
        setRuntimeError("Python ကို ဖွင့်မရသေးပါ။ အင်တာနက်ချိတ်ဆက်မှုကို စစ်ပြီး Run Python ကို ထပ်နှိပ်ပါ။");
        return;
      }
      setStatusMessage("Python code run နေပါတယ်...");
      const logs: string[] = [];
      pyodide.setStdout({ batched: (msg) => logs.push(msg) });
      pyodide.setStderr({ batched: (msg) => logs.push(`Error: ${msg}`) });
      // Reuse the downloaded engine. Only this attempt and its checks share variables.
      globals = pyodide.toPy({ __name__: "__main__" });
      await pyodide.runPythonAsync(source, { globals });
      const results: TestResult[] = [];
      for (const t of tests) {
        try {
          const out = await pyodide.runPythonAsync(t.check, { globals });
          results.push({ label: t.label, pass: out === undefined ? true : Boolean(out) });
        } catch (err) {
          results.push({
            label: t.label,
            pass: false,
            error: pythonErrorMessage(err),
          });
        }
      }
      setConsoleLogs(logs);
      setTestResults(results);
    } catch (err) {
      setRuntimeError(pythonErrorMessage(err));
    } finally {
      globals?.destroy();
      setStatusMessage("");
      setRunning(false);
    }
  };

  const runSql = async (source: string) => {
    setRunning(true);
    setRuntimeError("");
    setSqlResults([]);
    setTestResults([]);
    setStatusMessage("SQLite (WASM) engine ကို Load လုပ်နေပါတယ်...");
    try {
      const SQL = await loadSqlJsRuntime();
      const db = new SQL.Database();
      try {
        if (setupSql.trim()) db.run(setupSql);
        const results = db.exec(source);
        setSqlResults(results);
        const checked: TestResult[] = tests.map((t) => {
          try {
            const fn = new Function("results", t.check);
            return { label: t.label, pass: Boolean(fn(results)) };
          } catch (err) {
            return {
              label: t.label,
              pass: false,
              error: err instanceof Error ? err.message : String(err),
            };
          }
        });
        setTestResults(checked);
      } finally {
        db.close();
      }
      setStatusMessage("");
    } catch (err) {
      setRuntimeError(err instanceof Error ? err.message : String(err));
      setStatusMessage("");
    } finally {
      setRunning(false);
    }
  };

  const runCode = () => {
    if (mode === "web") {
      setSrcDoc(buildDoc(html, css, js));
      setRunId((n) => n + 1);
    } else if (mode === "python") {
      void runPython(code);
    } else if (mode === "sql") {
      void runSql(code);
    }
  };

  const handleReset = () => {
    if (mode === "web") {
      setHtml(initialHtml);
      setCss(initialCss);
      setJs(initialJs);
      setSrcDoc(buildDoc(initialHtml, initialCss, initialJs));
      setRunId((n) => n + 1);
    } else {
      setCode(initialCode);
      setConsoleLogs([]);
      setSqlResults([]);
      setTestResults([]);
      setRuntimeError("");
      setStatusMessage("");
    }
  };

  const handleCopy = async () => {
    let textToCopy = code;
    if (mode === "web") {
      textToCopy = activeTab === "css" ? css : activeTab === "js" ? js : html;
    }
    const ok = await copyTextToClipboard(textToCopy);
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const passedCount = testResults.filter((t) => t.pass).length;

  return (
    <div className="not-content my-10 rounded-3xl bg-stone-950 border border-orange-500/30 text-stone-100 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-stone-900 border-b border-stone-800">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 font-bold flex items-center justify-center text-sm"
            aria-hidden="true"
          >
            💻
          </div>
          <p className="text-base font-bold text-white m-0">{title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-semibold text-stone-200 transition-colors cursor-pointer"
          >
            {copied ? "✓ Copied!" : "📋 Copy Code"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={running}
            className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-semibold text-stone-200 transition-colors cursor-pointer"
          >
            🔄 Reset
          </button>
          <button
            type="button"
            onClick={runCode}
            disabled={running}
            className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-orange-700 to-amber-700 hover:from-orange-800 hover:to-amber-800 disabled:opacity-60 text-white font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer"
          >
            {mode === "python" ? "Run Python ⚡" : mode === "sql" ? "Run SQL ⚡" : "Run Code ⚡"}
          </button>
        </div>
      </div>

      {/* Main Grid: Code Editor & Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-stone-800 min-h-[380px]">
        {/* Left Column: Code Editor */}
        <div className="flex flex-col bg-stone-950">
          {mode === "web" ? (
            <>
              <div className="flex border-b border-stone-800 bg-stone-900/50">
                <button
                  type="button"
                  onClick={() => setActiveTab("html")}
                  className={`px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === "html"
                      ? "bg-orange-500/20 text-orange-400 border-b-2 border-orange-500"
                      : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  HTML
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("css")}
                  className={`px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === "css"
                      ? "bg-orange-500/20 text-orange-400 border-b-2 border-orange-500"
                      : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  CSS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("js")}
                  className={`px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === "js"
                      ? "bg-orange-500/20 text-orange-400 border-b-2 border-orange-500"
                      : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  JavaScript
                </button>
              </div>
              <div className="relative flex-1 p-4">
                {activeTab === "html" && (
                  <textarea
                    aria-label="HTML code editor"
                    value={html}
                    onChange={(e) => setHtml(e.target.value)}
                    className="w-full h-full min-h-[320px] bg-transparent text-orange-300 font-mono text-xs leading-relaxed outline-none resize-none"
                    spellCheck={false}
                  />
                )}
                {activeTab === "css" && (
                  <textarea
                    aria-label="CSS code editor"
                    value={css}
                    onChange={(e) => setCss(e.target.value)}
                    className="w-full h-full min-h-[320px] bg-transparent text-amber-300 font-mono text-xs leading-relaxed outline-none resize-none"
                    spellCheck={false}
                  />
                )}
                {activeTab === "js" && (
                  <textarea
                    aria-label="JavaScript code editor"
                    value={js}
                    onChange={(e) => setJs(e.target.value)}
                    className="w-full h-full min-h-[320px] bg-transparent text-yellow-300 font-mono text-xs leading-relaxed outline-none resize-none"
                    spellCheck={false}
                  />
                )}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900/50 px-4 py-2.5 text-xs font-bold text-orange-400">
                <span>{mode === "python" ? "Python 3 (Pyodide WASM)" : "SQL (SQLite WASM)"}</span>
              </div>
              <div className="relative flex-1 p-4">
                <textarea
                  aria-label={mode === "python" ? "Python code editor" : "SQL query editor"}
                  value={code}
                  readOnly={running}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setTestResults([]);
                    setConsoleLogs([]);
                    setSqlResults([]);
                    setRuntimeError("");
                  }}
                  className="w-full h-full min-h-44 lg:min-h-[320px] bg-transparent text-yellow-300 font-mono text-xs leading-relaxed resize-none"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
              </div>
            </>
          )}
        </div>

        {/* Right Column: Live Output */}
        <div className="flex flex-col bg-stone-950">
          <div className="px-4 py-2 bg-stone-900 border-b border-stone-800 text-xs font-semibold text-stone-300 flex items-center justify-between">
            <span>{mode === "web" ? "Live Output Preview" : mode === "python" ? "Python Output" : "Query Results"}</span>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
          </div>

          {mode === "web" ? (
            <iframe
              ref={iframeRef}
              key={runId}
              srcDoc={srcDoc}
              title={`Live Output: ${title}`}
              sandbox="allow-scripts"
              className="w-full flex-1 min-h-[320px] border-none bg-white"
            />
          ) : (
            <div aria-live="polite" className="flex-1 min-h-24 lg:min-h-[320px] p-4 font-mono text-xs overflow-auto space-y-3">
              {statusMessage && <p className="m-0 text-amber-300">{statusMessage}</p>}
              {runtimeError && <p className="m-0 text-red-400 whitespace-pre-wrap">{runtimeError}</p>}
              {!statusMessage && !runtimeError && mode === "python" && (
                consoleLogs.length > 0 ? (
                  <pre className="m-0 whitespace-pre-wrap text-green-300">{consoleLogs.join("\n")}</pre>
                ) : (
                  <p className="m-0 text-stone-400">
                    Code ကို ပြင်ရေးပြီး "Run Python ⚡" နှိပ်ကြည့်ပါ။
                  </p>
                )
              )}
              {!statusMessage && !runtimeError && mode === "sql" && (
                sqlResults.length > 0 ? (
                  <div className="space-y-4">
                    {sqlResults.map((table, idx) => (
                      <div key={idx} className="overflow-x-auto rounded-lg border border-stone-800">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="bg-stone-900 text-orange-300">
                              {table.columns.map((col, ci) => (
                                <th key={ci} className="border-b border-stone-800 px-3 py-2 font-semibold">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {table.values.map((row, ri) => (
                              <tr key={ri} className="border-b border-stone-900 text-stone-200">
                                {row.map((cell, ci) => (
                                  <td key={ci} className="px-3 py-2">
                                    {cell === null ? "NULL" : String(cell)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="m-0 text-stone-400">
                    Query ကို ရေးပြီး "Run SQL ⚡" နှိပ်ကြည့်ပါ။
                  </p>
                )
              )}
            </div>
          )}

          {mode === "web" && consoleLogs.length > 0 && (
            <div className="border-t border-stone-800 bg-stone-900/90 px-4 py-2.5 font-mono text-xs space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Console</div>
              {consoleLogs.map((line, idx) => (
                <div key={idx} className={line.startsWith("Error:") || line.startsWith("Runtime Error:") ? "text-red-400" : "text-green-300"}>
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Automated Check Results */}
      {tests.length > 0 && (
        <div className="border-t border-stone-800 bg-stone-900/95 px-6 py-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="text-stone-200">လက်တွေ့ စစ်ဆေးချက်များ (Checks)</span>
            {testResults.length > 0 && (
              <span role="status" className={passedCount === tests.length ? "text-green-400" : "text-amber-300"}>
                {passedCount} / {tests.length} အောင်မြင်ပါတယ်
              </span>
            )}
          </div>
          <ul className="m-0 list-none space-y-1.5 p-0 text-xs">
            {tests.map((t, idx) => {
              const res = testResults[idx];
              return (
                <li
                  key={idx}
                  className={`flex items-start gap-2 rounded-lg px-3 py-2 ${
                    !res
                      ? "bg-stone-800/60 text-stone-300"
                      : res.pass
                        ? "bg-green-950/60 text-green-300 border border-green-700/40"
                        : "bg-red-950/60 text-red-300 border border-red-700/40"
                  }`}
                >
                  <span aria-hidden="true">{!res ? "○" : res.pass ? "✓" : "✕"}</span>
                  <span>
                    {t.label}
                    {res && !res.pass && res.error ? ` — ${res.error}` : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CodePlayground;
