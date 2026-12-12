/**
 * Runtime end-to-end verification against built dist/ using headless Chromium
 * (playwright-core).
 *
 * Tests real browser execution that static HTML checks cannot see:
 * - All 26 Mermaid-containing lesson pages render valid SVGs (no syntax errors)
 *   and re-render on light/dark theme toggle
 * - Quiz scoring, Wrong/Correct feedback, explanations, and reset
 * - LessonCompletion persistence + homepage "Continue learning" + /courses progress bar + ?q=
 * - CodePlayground live iframe execution & interactive Counter demo
 * - CheatSheets keyboard shortcuts (/ and Cmd/Ctrl+K), ?category=, #hash, and Copy
 * - Desktop & mobile (360px) layouts: zero horizontal overflow + Starlight nav drawer
 *
 * Usage: npm run check:runtime (after npm run build)
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import http from "node:http";
import { extname, join, relative, resolve } from "node:path";
import { chromium } from "playwright-core";

const DIST = resolve("dist");
if (!existsSync(DIST)) {
  console.error("check-runtime: dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

const CHROME_CANDIDATES = [
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const executablePath = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!executablePath) {
  console.error("check-runtime: No Chromium/Chrome binary found. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH.");
  process.exit(1);
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || "/").split("?")[0];
    let filePath = join(DIST, decodeURIComponent(cleanUrl));
    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, "index.html");
    } else if (!existsSync(filePath) && existsSync(`${filePath}.html`)) {
      filePath = `${filePath}.html`;
    } else if (!existsSync(filePath)) {
      filePath = join(DIST, "404.html");
      res.statusCode = 404;
    }
    const ext = extname(filePath);
    res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
    res.end(readFileSync(filePath));
  });
  return new Promise((resolveServer) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolveServer({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

// Find all built HTML routes containing Mermaid diagrams
const mermaidRoutes = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== "pagefind" && name !== "_astro") walk(p);
    } else if (name === "index.html") {
      const html = readFileSync(p, "utf8");
      if (html.includes("mermaid-container")) {
        const rel = relative(DIST, dir).replace(/\\/g, "/");
        mermaidRoutes.push(`/${rel}`);
      }
    }
  }
})(DIST);

const failures = [];
const assert = (cond, label, detail = "") => {
  if (!cond) {
    failures.push(detail ? `${label}: ${detail}` : label);
    console.error(`  FAIL ${label}${detail ? ` — ${detail}` : ""}`);
  } else {
    console.log(`  PASS ${label}`);
  }
};

const { server, baseUrl } = await startStaticServer();
const browser = await chromium.launch({ executablePath, headless: true });

try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(`${page.url()}: ${err.message}`));

  // 1. Verify ALL Mermaid routes render SVGs with no Mermaid syntax errors
  console.log(`\n[1/5] Checking ${mermaidRoutes.length} Mermaid lesson pages...`);
  let totalSvgsRendered = 0;
  for (const route of mermaidRoutes) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    await page.waitForFunction(
      () => {
        const containers = document.querySelectorAll(".mermaid-container");
        return (
          containers.length > 0 &&
          Array.from(containers).every((c) => c.querySelector("svg") !== null)
        );
      },
      null,
      { timeout: 10000 },
    );

    const check = await page.evaluate(() => {
      const containers = Array.from(document.querySelectorAll(".mermaid-container"));
      const issues = [];
      let svgs = 0;
      for (const c of containers) {
        const svg = c.querySelector("svg");
        if (!svg) {
          issues.push("missing <svg>");
          continue;
        }
        svgs++;
        const box = svg.getBoundingClientRect();
        if (box.width <= 0 || box.height <= 0) {
          issues.push(`zero-size svg (${box.width}x${box.height})`);
        }
        const text = (svg.textContent || "").toLowerCase();
        if (text.includes("syntax error in text") || text.includes("mermaid version")) {
          issues.push(`mermaid syntax error banner in SVG: ${(svg.textContent || "").slice(0, 80)}`);
        }
      }
      return { svgs, issues };
    });
    totalSvgsRendered += check.svgs;
    if (check.issues.length > 0) {
      failures.push(`Mermaid on ${route}: ${check.issues.join("; ")}`);
      console.error(`  FAIL ${route}: ${check.issues.join("; ")}`);
    }
  }
  assert(
    mermaidRoutes.length >= 26 && totalSvgsRendered >= mermaidRoutes.length,
    `All ${mermaidRoutes.length} Mermaid lessons rendered ${totalSvgsRendered} clean SVGs`,
  );

  // Test light/dark theme switch re-renders Mermaid cleanly
  await page.goto(`${baseUrl}/docker/introduction/what-is-docker`, { waitUntil: "networkidle" });
  await page.waitForSelector(".mermaid-container.is-rendered svg");
  const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.locator("header astro-theme-toggle").first().click();
  await page.waitForFunction(
    (prev) => document.documentElement.dataset.theme !== prev,
    initialTheme,
    { timeout: 5000 },
  );
  await page.waitForSelector(".mermaid-container.is-rendered svg", { timeout: 5000 });
  const afterTheme = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    svgCount: document.querySelectorAll(".mermaid-container.is-rendered svg").length,
  }));
  assert(
    afterTheme.theme !== initialTheme && afterTheme.svgCount > 0,
    `Mermaid re-renders on theme change (${initialTheme} -> ${afterTheme.theme}, SVGs: ${afterTheme.svgCount})`,
  );

  // 2. Verify Interactive Quiz scoring, feedback, and reset
  console.log("\n[2/5] Checking Interactive <Quiz /> across fixed & newly added quizzes...");
  const quizChecks = [
    { path: "/docker/introduction/what-is-docker", answers: [0, 0], expected: "1 / 2" }, // 1st right, 2nd wrong (correct is 1)
    { path: "/linux-devops/01-cli-basics/01-navigation-and-files", answers: [1, 2], expected: "2 / 2" },
    { path: "/html/next/steps", answers: [1, 0, 2], expected: "3 / 3" },
    { path: "/python/module-10", answers: [2, 0, 2], expected: "3 / 3" },
    { path: "/react-typescript/data", answers: [1, 0, 1], expected: "3 / 3" },
    { path: "/ai-proficiency/capstone/introduction", answers: [1, 1, 1], expected: "3 / 3" },
  ];
  for (const qc of quizChecks) {
    await page.goto(`${baseUrl}${qc.path}`, { waitUntil: "networkidle" });
    const quizCards = page.locator("h3").filter({ hasText: /^\d+\.\s/ });
    for (let i = 0; i < qc.answers.length; i++) {
      await quizCards.nth(i).locator("..").locator("button").nth(qc.answers[i]).click();
    }
    await page.getByRole("button", { name: /အဖြေများ စစ်ဆေးမည်/ }).click();
    const scoreText = await page.locator("text=/ရမှတ်:/").locator("..").innerText();
    assert(
      scoreText.includes(qc.expected),
      `Quiz score on ${qc.path} -> "${scoreText.replace(/\s+/g, " ")}"`,
    );
    await page.getByRole("button", { name: /ပြန်လည်စမ်းသပ်ရန်/ }).click();
    const submitVisibleAgain = await page.getByRole("button", { name: /အဖြေများ စစ်ဆေးမည်/ }).isVisible();
    assert(submitVisibleAgain, `Quiz reset works on ${qc.path}`);
  }

  // 3. Verify LessonCompletion + Notes + Quiz Mistakes -> /my-learning -> Homepage -> /courses
  console.log("\n[3/5] Checking <LessonCompletion />, Notes, Mistakes Review & /courses...");
  await page.evaluate(() => localStorage.clear());
  await page.goto(`${baseUrl}/html/structure/simple`, { waitUntil: "networkidle" });
  const completeBtns = page.getByRole("button", { name: /Mark as Completed/ });
  assert((await completeBtns.count()) === 1, "Single auto-injected LessonCompletion on HTML lesson");
  await completeBtns.click();
  await page.waitForSelector("button:has-text('ပြီးမြောက်ပြီး')");
  await page.getByRole("button", { name: /မှတ်စုရေးမယ်/ }).click();
  await page.locator("#takkatho-lesson-note-input").fill("HTML skeleton note");
  await page.waitForSelector("text=သိမ်းပြီးပါပြီ");
  await page.getByRole("button", { name: /AI Tutor Prompt ကူးမယ်/ }).click();
  await page.waitForSelector("button:has-text('Prompt ကူးပြီးပါပြီ')");
  await page.reload({ waitUntil: "networkidle" });
  assert(
    await page.locator("button:has-text('ပြီးမြောက်ပြီး')").isVisible(),
    "LessonCompletion persists across reload",
  );
  assert(
    await page.getByRole("button", { name: /မှတ်စု \(ရှိပြီး\)/ }).isVisible(),
    "Saved lesson note persists across reload",
  );

  // Trigger 1 missed quiz question so /my-learning#review-mistakes populates
  await page.goto(`${baseUrl}/docker/introduction/what-is-docker`, { waitUntil: "networkidle" });
  const dockerQuizCards = page.locator("h3").filter({ hasText: /^\d+\.\s/ });
  await dockerQuizCards.nth(0).locator("..").locator("button").nth(0).click();
  await dockerQuizCards.nth(1).locator("..").locator("button").nth(0).click();
  await page.getByRole("button", { name: /အဖြေများ စစ်ဆေးမည်/ }).click();
  await page.waitForSelector("text=My Learning → ပြန်လေ့ကျင့်ရန်");

  // Verify /my-learning shows notes + interactive mistakes review + clears mastered item
  await page.goto(`${baseUrl}/my-learning`, { waitUntil: "networkidle" });
  assert(
    await page.locator("#lesson-notes").getByText("HTML skeleton note").isVisible(),
    "/my-learning displays saved lesson notes",
  );
  const mistakeItem = page.locator("#review-mistakes li").first();
  assert(await mistakeItem.isVisible(), "/my-learning displays missed quiz question");
  await mistakeItem.locator("button").nth(1).click();
  await page.waitForSelector("text=✓ မှန်ပါတယ်!");
  await mistakeItem.getByRole("button", { name: /နားလည်ပြီ/ }).click();
  assert(
    (await page.locator("#review-mistakes li").count()) === 0,
    "/my-learning removes mastered review question",
  );

  // Also test Linux DevOps lesson completion syncing to /courses
  await page.goto(`${baseUrl}/linux-devops/01-cli-basics/01-navigation-and-files`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Mark as Completed/ }).click();
  await page.waitForSelector("button:has-text('ပြီးမြောက်ပြီး')");

  // The degree scale and both traces have one clock, including reduced-motion mode.
  await page.emulateMedia({ reducedMotion: "reduce" });
  // Homepage Continue Learning card
  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  const continueVisible = await page.locator("#continue-learning").isVisible();
  const continueHref = await page.locator("#continue-learning-link").getAttribute("href");
  assert(
    continueVisible && continueHref?.includes("/linux-devops/"),
    `Homepage Continue Learning visible (${continueHref})`,
  );

  const motion = page.locator(".dial-motion");
  const angle = page.locator(".instrument .angle");
  const restingAngle = await angle.textContent();
  await page.waitForTimeout(180);
  assert(restingAngle === await angle.textContent() && await motion.isVisible(), "Reduced motion starts at rest");
  await motion.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction((start) => document.querySelector(".instrument .angle").textContent !== start, restingAngle);
  await page.keyboard.press("Space");
  const paused = await angle.textContent();
  await page.waitForTimeout(180);
  assert(paused === await angle.textContent(), "Keyboard playback and pause stop the dial");
  await page.emulateMedia({ reducedMotion: "no-preference" });

  // /courses progress bars + ?q= search
  await page.goto(`${baseUrl}/courses`, { waitUntil: "networkidle" });
  const htmlDoneVisible = await page.locator("text=✓ 1/24 ပြီး").isVisible();
  const linuxDoneVisible = await page.locator("text=✓ 1/10 ပြီး").isVisible();
  assert(htmlDoneVisible && linuxDoneVisible, "/courses renders live localStorage progress bars (HTML + Linux)");

  await page.goto(`${baseUrl}/courses?q=docker`, { waitUntil: "networkidle" });
  await page.waitForTimeout(200);
  const dockerSummary = await page.locator("text=/Course.*တွေ့ပါတယ်/").innerText();
  assert(dockerSummary.includes("Course 1 ခု တွေ့ပါတယ်"), `/courses?q=docker pre-filters -> "${dockerSummary}"`);

  const searchField = page.locator(".courses-search input");
  for (const [query, href] of [
    ["Flexbox", "/css/layout/flexbox"],
    ["SQL join", "/sql-course/joins/understanding-joins"],
    ["git branch", "/git-course/branches/branches-introduction"],
  ]) {
    await searchField.fill(query);
    const link = page.locator(`.courses-grid a[href="${href}"]`);
    await link.waitFor({ timeout: 5000 });
    assert(await link.isVisible(), `Topic search "${query}" links directly to ${href}`);
  }

  // 4. Verify <CodePlayground /> live iframe execution
  console.log("\n[4/5] Checking <CodePlayground /> live sandbox...");
  await page.goto(`${baseUrl}/javascript/projects/counter`, { waitUntil: "networkidle" });
  const frame = page.frameLocator('iframe[title*="Counter App Playground"]');
  await frame.locator("#increase").click();
  await frame.locator("#increase").click();
  const counterVal = await frame.locator("#value").innerText();
  assert(counterVal === "2", `Counter Playground clicks update live DOM inside iframe (0 -> ${counterVal})`);
  await page.getByRole("button", { name: /Reset/i }).first().click();
  await page.waitForTimeout(200);
  const counterReset = await frame.locator("#value").innerText();
  assert(counterReset === "0", `CodePlayground Reset button restores iframe state (${counterReset})`);

  // Verify CodePlayground automated assertions on /javascript/dom-manipulation/interactive
  await page.goto(`${baseUrl}/javascript/dom-manipulation/interactive`, { waitUntil: "networkidle" });
  await page.waitForSelector("text=0 / 3 အောင်မြင်ပါတယ်");
  const jsEditor = page.getByRole("textbox", { name: "JavaScript code editor" });
  await jsEditor.fill(`const h1 = document.querySelector("#title");
const badge = document.querySelector("#badge");
const box = document.querySelector("#box");
h1.textContent = "JavaScript is Cool!";
badge.setAttribute("data-animal", "Dog");
box.style.backgroundColor = "blue";
box.style.width = "200px";`);
  await page.getByRole("button", { name: /Run Code/i }).click();
  await page.waitForSelector("text=3 / 3 အောင်မြင်ပါတယ်");
  assert(
    await page.locator("text=3 / 3 အောင်မြင်ပါတယ်").isVisible(),
    "CodePlayground automated DOM assertions pass (0/3 -> 3/3)",
  );

  // Verify Python & SQL CodePlayground modes render cleanly
  await page.goto(`${baseUrl}/python/module-1`, { waitUntil: "networkidle" });
  assert(
    await page.getByRole("button", { name: /Run Python/i }).isVisible(),
    "Python WASM CodePlayground renders on /python/module-1",
  );
  // Opt in to a real Pyodide download with CHECK_PYTHON=1 npm run check:runtime.
  if (process.env.CHECK_PYTHON === "1") {
    const { checkPythonRuntime } = await import("./check-python-runtime.mjs");
    await checkPythonRuntime(page, assert);
  }
  await page.goto(`${baseUrl}/sql-course/basic-queries/select-from`, { waitUntil: "networkidle" });
  assert(
    await page.getByRole("button", { name: /Run SQL/i }).isVisible(),
    "SQL WASM CodePlayground renders on /sql-course/basic-queries/select-from",
  );

  // 5. Verify CheatSheets + Desktop/Mobile Layouts (360px overflow & Starlight Mobile Nav)
  console.log("\n[5/5] Checking CheatSheets, Starlight Nav & 360px Mobile overflow...");
  await page.goto(`${baseUrl}/cheatsheets#git`, { waitUntil: "networkidle" });
  await page.waitForTimeout(200);
  const gitFilteredText = await page.locator(".cs-bar-meta").innerText();
  assert(gitFilteredText.includes("commands") && gitFilteredText.includes("Clear filters"), `/cheatsheets#git hash filter active`);

  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.keyboard.press("/");
  const isSearchFocused = await page.evaluate(() => document.activeElement?.classList.contains("cs-input"));
  assert(Boolean(isSearchFocused), "Pressing / focuses CheatSheets search bar");
  await page.keyboard.type("docker compose");
  await page.waitForTimeout(150);
  const dockerMatches = await page.locator(".cs-bar-meta").innerText();
  assert(/^[1-9]\d*\s+command/.test(dockerMatches.trim()), `CheatSheets search filters live -> "${dockerMatches.split("\n")[0]}"`);

  // Desktop Starlight header nav visibility
  await page.goto(`${baseUrl}/linux-devops/01-cli-basics/01-navigation-and-files`, { waitUntil: "networkidle" });
  const desktopNavLinks = await page.locator('header nav a').allInnerTexts();
  assert(
    ["Courses", "Roadmaps", "Cheat Sheets", "About"].every((l) => desktopNavLinks.some((t) => t.includes(l))),
    `Starlight desktop header shows nav links (${desktopNavLinks.map((s) => s.trim()).join(", ")})`,
  );

  // Mobile 360px overflow & MobileMenuFooter nav links
  await page.setViewportSize({ width: 360, height: 780 });
  for (const mobileRoute of ["/", "/courses", "/cheatsheets", "/roadmaps", "/my-learning", "/request-course", "/linux-devops/01-cli-basics/01-navigation-and-files"]) {
    await page.goto(`${baseUrl}${mobileRoute}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(overflow <= 1, `No horizontal overflow at 360px on ${mobileRoute} (delta=${overflow}px)`);
  }

  // Open Starlight mobile drawer and verify .sl-mobile-site-nav
  await page.locator("nova-mobile-menu-toggle").click();
  await page.waitForTimeout(200);
  const mobileNavVisible = await page.locator(".sl-mobile-site-nav a").first().isVisible();
  assert(mobileNavVisible, "Starlight mobile menu drawer shows site navigation links");

  assert(pageErrors.length === 0, `Zero uncaught runtime pageerrors (${pageErrors.length})`, pageErrors.join(" | "));
} finally {
  await browser.close();
  server.close();
}

if (failures.length > 0) {
  console.error(`\ncheck-runtime: FAILED (${failures.length} check(s))`);
  process.exit(1);
}
console.log("\ncheck-runtime: ALL E2E CHECKS PASSED");
