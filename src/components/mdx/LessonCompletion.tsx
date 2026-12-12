import React, { useState, useEffect, useRef } from "react";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
  BOOKMARKS_KEY,
  bookmarkedLessonPaths,
  COMPLETED_PREFIX,
  COURSE_PATHS_KEY,
  readLessonNotes,
  readStored,
  recordStudyDay,
  saveLessonNote,
  type CompletedCourseMap,
} from "@/lib/learning-progress";

interface LessonCompletionProps {
  lessonId?: string;
  lessonTitle?: string;
  legacyId?: string;
}

export const LessonCompletion: React.FC<LessonCompletionProps> = ({
  lessonId,
  lessonTitle,
  legacyId,
}) => {
  const [completed, setCompleted] = useState<boolean>(false);
  const [key, setKey] = useState<string>("");
  const [normalizedPath, setNormalizedPath] = useState<string>("");
  const [bookmarked, setBookmarked] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteStatus, setNoteStatus] = useState<"idle" | "saved" | "unsaved">("idle");
  const [promptCopied, setPromptCopied] = useState(false);
  const noteTimer = useRef<number | undefined>(undefined);
  const promptTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(noteTimer.current);
      window.clearTimeout(promptTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (noteStatus !== "unsaved") return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [noteStatus]);

  useEffect(() => {
    const pathId = window.location.pathname.replace(/\/$/, "");
    const resolvedId = (lessonId || pathId).replace(/\/$/, "");
    setNormalizedPath(pathId || resolvedId);
    const storageKey = `${COMPLETED_PREFIX}${resolvedId}`;
    setKey(storageKey);

    try {
      setBookmarked(bookmarkedLessonPaths(localStorage).has(pathId));
      const notes = readLessonNotes(localStorage);
      if (notes[pathId]?.text) {
        setNoteText(notes[pathId].text);
      }
      const isDone = localStorage.getItem(storageKey) === "true";
      const legacyKey = legacyId ? `${COMPLETED_PREFIX}${legacyId}` : "";
      const isLegacyDone = legacyKey ? localStorage.getItem(legacyKey) === "true" : false;

      if (isDone || isLegacyDone) {
        setCompleted(true);
        // Migrate legacy completion state into canonical path + course progress map
        if (isLegacyDone && !isDone) {
          localStorage.setItem(storageKey, "true");
        }
        const canonicalPath = pathId || resolvedId;
        if (canonicalPath.startsWith("/")) {
          const parsed = readStored<CompletedCourseMap>(localStorage, COURSE_PATHS_KEY) ?? {};
          if (!parsed[canonicalPath]) {
            const courseDir = canonicalPath.split("/").filter(Boolean)[0] ?? "";
            parsed[canonicalPath] = {
              path: canonicalPath,
              courseDir,
              title:
                lessonTitle ||
                document.title.split("|")[0]?.trim() ||
                canonicalPath,
              completedAt: Date.now(),
            };
            localStorage.setItem(COURSE_PATHS_KEY, JSON.stringify(parsed));
          }
        }
      }
    } catch {
      // Storage may be unavailable in private browsing or strict privacy modes.
    }
  }, [lessonId, lessonTitle, legacyId]);

  const toggleCompletion = () => {
    if (!key) return;
    const nextState = !completed;
    setCompleted(nextState);
    try {
      const parsed = readStored<CompletedCourseMap>(localStorage, COURSE_PATHS_KEY) ?? {};
      if (nextState) {
        localStorage.setItem(key, "true");
        recordStudyDay(localStorage);
        if (normalizedPath) {
          const courseDir = normalizedPath.split("/").filter(Boolean)[0] ?? "";
          parsed[normalizedPath] = {
            path: normalizedPath,
            courseDir,
            title:
              lessonTitle ||
              document.title.split("|")[0]?.trim() ||
              normalizedPath,
            completedAt: Date.now(),
          };
          localStorage.setItem(COURSE_PATHS_KEY, JSON.stringify(parsed));
        }
      } else {
        localStorage.removeItem(key);
        if (legacyId) {
          localStorage.removeItem(`${COMPLETED_PREFIX}${legacyId}`);
        }
        if (normalizedPath && parsed[normalizedPath]) {
          delete parsed[normalizedPath];
          localStorage.setItem(COURSE_PATHS_KEY, JSON.stringify(parsed));
        }
      }
    } catch {
      // Ignore storage quota / access errors so toggle state still works in-memory.
    }
  };

  const toggleBookmark = () => {
    if (!normalizedPath) return;
    try {
      const bookmarks = bookmarkedLessonPaths(localStorage);
      const nextState = !bookmarks.has(normalizedPath);
      if (nextState) bookmarks.add(normalizedPath);
      else bookmarks.delete(normalizedPath);
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify([...bookmarks]));
      setBookmarked(nextState);
    } catch {
      // Learning remains available if the browser blocks storage.
    }
  };

  const handleNoteChange = (value: string) => {
    setNoteText(value);
    window.clearTimeout(noteTimer.current);
    const target = normalizedPath || window.location.pathname.replace(/\/$/, "");
    try {
      const title =
        lessonTitle ||
        document.title.split("|")[0]?.trim() ||
        target;
      saveLessonNote(localStorage, target, value, title);
      setNoteStatus("saved");
      noteTimer.current = window.setTimeout(() => setNoteStatus("idle"), 1800);
    } catch {
      setNoteStatus("unsaved");
      return;
    }
    try {
      if (value.trim()) recordStudyDay(localStorage);
    } catch {
      // The note was saved even if the separate activity log exceeded the quota.
    }
  };

  const handleCopyTutorPrompt = async () => {
    const title =
      lessonTitle ||
      document.title.split("|")[0]?.trim() ||
      normalizedPath ||
      "Takkatho Lesson";
    const headings = Array.from(document.querySelectorAll(".sl-markdown-content h2"))
      .map((el) => el.textContent?.trim())
      .filter((t): t is string => Boolean(t))
      .slice(0, 6);

    const lines = [
      "မင်္ဂလာပါ — ကျွန်တော် Takkatho (takkatho.dev) မှာ အောက်ပါ သင်ခန်းစာကို လေ့လာနေပါတယ်။",
      `သင်ခန်းစာ: ${title}`,
      `လင့်ခ်: ${window.location.href}`,
      ...(headings.length ? [`အဓိက ခေါင်းစဉ်များ: ${headings.join(" · ")}`] : []),
      ...(noteText.trim() ? [`ကျွန်တော့် မှတ်စု: ${noteText.trim().slice(0, 500)}`] : []),
      "",
      "ကျေးဇူးပြုပြီး Myanmar Programming Tutor တစ်ယောက်လို ကူညီပေးပါ —",
      "1. ကျွန်တော့်ကို \"ခင်ဗျား\" လို့ ခေါ်ပြီး ရိုးရှင်းတဲ့ မြန်မာစကားပြောဟန်နဲ့ ရှင်းပြပေးပါ (Technical terms တွေကိုတော့ English အတိုင်း ထားပေးပါ)။",
      "2. အဖြေအပြည့်အစုံကို တန်းမပေးဘဲ ကျွန်တော် ဘယ်နေရာမှာ မရှင်းတာလဲ / ဘယ် Code error တက်နေတာလဲ အရင်မေးပြီး အဆင့်လိုက် hint ပေးကာ စဉ်းစားခိုင်းပေးပါ။",
      "3. ရှင်းပြပြီးတိုင်း ကျွန်တော် တကယ် နားလည်သွားမသွား စစ်ဆေးဖို့ မေးခွန်းတို ၁ ခု မေးပေးပါ။",
      "",
      "ကျွန်တော် မေးချင်တဲ့ မေးခွန်း (သို့) ကြုံနေရတဲ့ Code/Error ကတော့ — ",
    ];

    const ok = await copyTextToClipboard(lines.join("\n"));
    if (!ok) return;
    setPromptCopied(true);
    window.clearTimeout(promptTimer.current);
    promptTimer.current = window.setTimeout(() => setPromptCopied(false), 3000);
  };

  return (
    <div className="not-content my-8 p-5 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-orange-500/10 border border-orange-500/20 backdrop-blur-md shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors shrink-0 ${completed ? "bg-green-700 text-white" : "bg-orange-500/20 text-orange-700 dark:text-orange-400"}`}
        >
          {completed ? "✓" : "📖"}
        </div>
        <div>
          <p className="font-bold text-base text-gray-900 dark:text-white m-0">
            {completed ? "သင်ခန်းစာ ပြီးမြောက်ပါပြီ!" : "ဒီသင်ခန်းစာ ဖတ်ပြီးပြီလား?"}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 m-0 mt-0.5">
            {completed ? "ခင်ဗျားရဲ့ လေ့လာမှု တိုးတက်မှုကို သိမ်းဆည်းပြီးပါပြီ" : "ပြီးမြောက်ကြောင်း မှတ်သားထားဖို့ အောက်က ခလုတ်ကို နှိပ်ပါ"}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={toggleCompletion}
        className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-md active:scale-95 flex items-center gap-2 cursor-pointer ${
          completed
            ? "bg-green-700 hover:bg-green-800 text-white"
            : "bg-gradient-to-r from-orange-700 to-amber-700 hover:from-orange-800 hover:to-amber-800 text-white"
        }`}
      >
        {completed ? (
          <>
            <span>✓ ပြီးမြောက်ပြီး</span>
            <span className="text-xs opacity-80">(ပြန်ဖျက်ရန် နှိပ်ပါ)</span>
          </>
        ) : (
          <span>Mark as Completed ✓</span>
        )}
      </button>
      <button
        type="button"
        onClick={toggleBookmark}
        aria-pressed={bookmarked}
        className="rounded-xl border border-orange-600/35 px-4 py-2.5 text-sm font-semibold text-orange-800 dark:text-orange-300 cursor-pointer hover:bg-orange-500/10"
      >
        {bookmarked ? "သိမ်းထားပြီး" : "နောက်မှ ဖတ်ရန် သိမ်းမယ်"}
      </button>
      <button
        type="button"
        onClick={() => setNotesOpen((v) => !v)}
        aria-expanded={notesOpen}
        className="rounded-xl border border-stone-300 dark:border-stone-700 px-4 py-2.5 text-sm font-semibold text-gray-800 dark:text-gray-200 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5"
      >
        {noteStatus === "unsaved" ? "မှတ်စု (မသိမ်းရသေး)" : noteText.trim() ? "📝 မှတ်စု (ရှိပြီး)" : "📝 မှတ်စုရေးမယ်"}
      </button>
      <button
        type="button"
        onClick={handleCopyTutorPrompt}
        className="rounded-xl border border-stone-300 dark:border-stone-700 px-4 py-2.5 text-sm font-semibold text-gray-800 dark:text-gray-200 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5"
      >
        {promptCopied ? "✓ Prompt ကူးပြီးပါပြီ" : "🤖 AI Tutor Prompt ကူးမယ်"}
      </button>
      </div>
      </div>

      {promptCopied && (
        <p role="status" className="m-0 text-xs font-medium text-green-700 dark:text-green-400">
          ✓ Burmese Socratic Prompt ကို ကူးပြီးပါပြီ — ChatGPT, Gemini ဒါမှမဟုတ် Claude ထဲမှာ Paste ချပြီး ကိုယ်မေးချင်တာ ဆက်ရိုက်မေးနိုင်ပါတယ်။
        </p>
      )}

      {notesOpen && (
        <div className="pt-3 border-t border-orange-500/20 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="takkatho-lesson-note-input" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              ကိုယ်ပိုင် သင်ခန်းစာ မှတ်စု (ဒီ Browser ထဲမှာပဲ အလိုအလျောက် သိမ်းပေးပါတယ်)
            </label>
            <span className="text-xs text-green-700 dark:text-green-400" role="status">
              {noteStatus === "saved" ? "✓ သိမ်းပြီးပါပြီ" : ""}
            </span>
          </div>
          <textarea
            id="takkatho-lesson-note-input"
            aria-describedby={noteStatus === "unsaved" ? "takkatho-note-error" : undefined}
            rows={3}
            value={noteText}
            onChange={(e) => handleNoteChange(e.target.value)}
            placeholder="ဒီသင်ခန်းစာက မှတ်ထားချင်တဲ့ key idea၊ command ဒါမှမဟုတ် မရှင်းသေးတဲ့ အချက်တွေကို ရေးထားနိုင်ပါတယ်..."
            className="box-border w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm text-gray-900 dark:text-stone-100 placeholder:text-gray-500 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/25"
          />
          {noteStatus === "unsaved" && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-700/40 bg-red-50 p-3 text-sm text-red-900 dark:bg-red-950/40 dark:text-red-200">
              <p className="m-0 flex-1 min-w-36" role="alert" id="takkatho-note-error">
                မှတ်စုကို သိမ်းလို့ မရသေးပါဘူး။ စာမျက်နှာက မထွက်ခင် မှတ်စုကို ကူးထားပါ။
              </p>
              <button type="button" className="cursor-pointer py-2 font-semibold underline" onClick={() => handleNoteChange(noteText)}>
                ပြန်သိမ်းမယ်
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LessonCompletion;
