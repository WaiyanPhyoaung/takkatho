import { roadmaps } from "../data/roadmaps.ts";

export const COURSE_PATHS_KEY = "takkatho_course_paths";
export const COMPLETED_PREFIX = "takkatho_completed_";
export const BOOKMARKS_KEY = "takkatho_lesson_bookmarks";
export const LAST_LESSON_KEY = "takkatho-last-lesson";
export const NOTES_KEY = "takkatho_lesson_notes";
export const MISTAKES_KEY = "takkatho_quiz_mistakes";
export const STUDY_DAYS_KEY = "takkatho_study_days";
export const ROADMAP_CHECKPOINTS_KEY = "takkatho_roadmap_checkpoints";

export const LEGACY_COMPLETION_IDS: Record<string, string> = {
  "/docker/introduction/what-is-docker": "docker-01-intro",
  "/linux-devops/01-cli-basics/01-navigation-and-files": "linux-devops-01-navigation",
  "/linux-devops/01-cli-basics/02-permissions-and-users": "linux-devops-02-permissions",
  "/linux-devops/02-system-management/01-package-management": "linux-devops-03-packages",
  "/linux-devops/02-system-management/02-processes-and-services": "linux-devops-04-processes-systemd",
  "/linux-devops/03-server-security/01-ssh-keys-and-access": "linux-devops-05-ssh-hardening",
  "/linux-devops/03-server-security/02-firewall-and-hardening": "linux-devops-06-firewall-swap",
  "/linux-devops/04-nginx-reverse-proxy/01-nginx-fundamentals": "linux-devops-07-nginx-basics",
  "/linux-devops/04-nginx-reverse-proxy/02-reverse-proxy-and-ssl": "linux-devops-08-reverse-proxy-ssl",
  "/linux-devops/05-cicd-automation/01-github-actions-basics": "linux-devops-09-github-actions",
  "/linux-devops/05-cicd-automation/02-automated-vps-deployment": "linux-devops-10-automated-deployment",
};

export function lessonPath(value: unknown) {
  if (typeof value !== "string" || !/^\/(?:[\w-]+\/)+[\w-]+\/?$/.test(value)) return null;
  return value.replace(/\/$/, "");
}

export function readStored<T>(storage: Storage, key: string): T | null {
  try {
    return JSON.parse(storage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export type CompletedCourseMap = Record<
  string,
  { path: string; courseDir: string; title: string; completedAt: number }
>;

export type LessonNote = {
  path: string;
  title: string;
  text: string;
  updatedAt: number;
};

export type QuizMistake = {
  id: string;
  lessonPath: string;
  lessonTitle: string;
  quizTitle: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  wrongCount: number;
  lastMissedAt: number;
};

export function completedLessonPaths(storage: Storage) {
  const paths = new Set<string>();
  const map = readStored<CompletedCourseMap>(storage, COURSE_PATHS_KEY);
  const add = (value: unknown) => {
    const normalized = lessonPath(value);
    if (normalized) paths.add(normalized);
  };
  for (const [key, entry] of Object.entries(map ?? {})) add(entry?.path ?? key);
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(COMPLETED_PREFIX) && storage.getItem(key) === "true") {
      add(key.slice(COMPLETED_PREFIX.length));
    }
  }
  for (const [path, id] of Object.entries(LEGACY_COMPLETION_IDS)) {
    if (storage.getItem(COMPLETED_PREFIX + id) === "true") paths.add(path);
  }
  return paths;
}

export function bookmarkedLessonPaths(storage: Storage) {
  const value = readStored<unknown>(storage, BOOKMARKS_KEY);
  return new Set(Array.isArray(value) ? value.map(lessonPath).filter((path) => path !== null) : []);
}

export function readLessonNotes(storage: Storage): Record<string, LessonNote> {
  const raw = readStored<Record<string, unknown>>(storage, NOTES_KEY);
  if (!raw || typeof raw !== "object") return {};
  const notes: Record<string, LessonNote> = {};
  for (const [key, entry] of Object.entries(raw)) {
    const normalized = lessonPath(key);
    if (!normalized || !entry || typeof entry !== "object") continue;
    const rec = entry as Partial<LessonNote>;
    const text = typeof rec.text === "string" ? rec.text : "";
    if (!text.trim()) continue;
    notes[normalized] = {
      path: normalized,
      title: typeof rec.title === "string" && rec.title.trim() ? rec.title.slice(0, 200) : normalized,
      text,
      updatedAt: Number.isFinite(rec.updatedAt) ? Number(rec.updatedAt) : Date.now(),
    };
  }
  return notes;
}

export function saveLessonNote(storage: Storage, rawPath: string, text: string, title?: string) {
  const path = lessonPath(rawPath);
  if (!path) throw new Error("Missing lesson path");
  const notes = readLessonNotes(storage);
  if (!text.trim()) {
    delete notes[path];
  } else {
    notes[path] = {
      path,
      title: title?.trim() ? title.trim().slice(0, 200) : notes[path]?.title ?? path,
      text,
      updatedAt: Date.now(),
    };
  }
  storage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function readMistakeMap(storage: Storage): Record<string, QuizMistake> {
  const raw = readStored<Record<string, unknown>>(storage, MISTAKES_KEY);
  if (!raw || typeof raw !== "object") return {};
  const map: Record<string, QuizMistake> = {};
  for (const [id, entry] of Object.entries(raw)) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Partial<QuizMistake>;
    const path = lessonPath(item.lessonPath);
    if (
      !path ||
      typeof item.question !== "string" ||
      !Array.isArray(item.options) ||
      typeof item.correctIndex !== "number" ||
      item.correctIndex < 0 ||
      item.correctIndex >= item.options.length
    ) {
      continue;
    }
    map[id] = {
      id,
      lessonPath: path,
      lessonTitle: typeof item.lessonTitle === "string" && item.lessonTitle ? item.lessonTitle : path,
      quizTitle: typeof item.quizTitle === "string" ? item.quizTitle : "",
      question: item.question,
      options: item.options.filter((o): o is string => typeof o === "string").slice(0, 8),
      correctIndex: item.correctIndex,
      explanation: typeof item.explanation === "string" ? item.explanation : undefined,
      wrongCount: typeof item.wrongCount === "number" && item.wrongCount > 0 ? item.wrongCount : 1,
      lastMissedAt: Number.isFinite(item.lastMissedAt) ? Number(item.lastMissedAt) : Date.now(),
    };
  }
  return map;
}

export function readQuizMistakes(storage: Storage): QuizMistake[] {
  return Object.values(readMistakeMap(storage)).sort((a, b) => b.lastMissedAt - a.lastMissedAt);
}

export function buildMistakeId(rawPath: string, question: string) {
  return `${rawPath}::${question.trim().slice(0, 120)}`;
}

export function syncQuizResults(
  storage: Storage,
  rawPath: string,
  lessonTitle: string,
  quizTitle: string,
  results: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanation?: string;
    isCorrect: boolean;
  }>,
) {
  const path = lessonPath(rawPath);
  if (!path) return 0;
  const map = readMistakeMap(storage);
  let missedNow = 0;
  const now = Date.now();
  for (const r of results) {
    if (r.correctIndex < 0 || r.correctIndex >= r.options.length) continue;
    const id = buildMistakeId(path, r.question);
    if (r.isCorrect) {
      delete map[id];
    } else {
      missedNow++;
      const prev = map[id];
      map[id] = {
        id,
        lessonPath: path,
        lessonTitle: lessonTitle || path,
        quizTitle,
        question: r.question,
        options: r.options,
        correctIndex: r.correctIndex,
        explanation: r.explanation,
        wrongCount: (prev?.wrongCount ?? 0) + 1,
        lastMissedAt: now,
      };
    }
  }
  storage.setItem(MISTAKES_KEY, JSON.stringify(map));
  return missedNow;
}

export function clearQuizMistake(storage: Storage, id: string) {
  const map = readMistakeMap(storage);
  if (map[id]) {
    delete map[id];
    storage.setItem(MISTAKES_KEY, JSON.stringify(map));
  }
}

export function localDateStamp(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function readStudyDays(storage: Storage): string[] {
  const raw = readStored<unknown>(storage, STUDY_DAYS_KEY);
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter((d): d is string => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort();
}

export function recordStudyDay(storage: Storage, date = new Date()) {
  const today = localDateStamp(date);
  const days = readStudyDays(storage);
  if (!days.includes(today)) {
    days.push(today);
    storage.setItem(STUDY_DAYS_KEY, JSON.stringify(days.slice(-90)));
  }
}

export function countThisWeekStudyDays(days: string[], now = new Date()) {
  const dayOfWeek = (now.getDay() + 6) % 7; // Mon=0 .. Sun=6
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
  const weekStartStr = localDateStamp(weekStart);
  const todayStr = localDateStamp(now);
  return days.filter((d) => d >= weekStartStr && d <= todayStr).length;
}

export type LearningBackupPayload = {
  version: 1;
  exportedAt: string;
  completedPaths: string[];
  bookmarks: string[];
  roadmapCheckpoints: string[];
  notes: Record<string, LessonNote>;
  mistakes: Record<string, QuizMistake>;
  studyDays: string[];
};

export function exportLearningBackup(storage: Storage): LearningBackupPayload {
  const checkpoints = readStored<unknown>(storage, ROADMAP_CHECKPOINTS_KEY);
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    completedPaths: [...completedLessonPaths(storage)].sort(),
    bookmarks: [...bookmarkedLessonPaths(storage)].sort(),
    roadmapCheckpoints: Array.isArray(checkpoints)
      ? checkpoints.filter((c): c is string => typeof c === "string")
      : [],
    notes: readLessonNotes(storage),
    mistakes: readMistakeMap(storage),
    studyDays: readStudyDays(storage),
  };
}

export function importLearningBackup(
  storage: Storage,
  rawJson: string,
): { ok: true; completed: number; notes: number; mistakes: number; checkpoints: number; skippedCheckpoints: number }
  | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: "JSON ဖိုင်ပုံစံ မှားနေပါတယ်။" };
  }
  if (!parsed || typeof parsed !== "object") {
    return { ok: false, error: "Backup ဖိုင်ထဲမှာ အချက်အလက် မတွေ့ပါဘူး။" };
  }
  const data = parsed as Partial<LearningBackupPayload>;
  if (data.version !== 1) {
    return { ok: false, error: "မသိတဲ့ Backup version ဖြစ်နေပါတယ်။" };
  }

  // Merge completed lessons safely
  const existingMap = readStored<CompletedCourseMap>(storage, COURSE_PATHS_KEY) ?? {};
  const completedList = Array.isArray(data.completedPaths) ? data.completedPaths : [];
  let completedCount = 0;
  for (const raw of completedList) {
    const path = lessonPath(raw);
    if (!path) continue;
    completedCount++;
    storage.setItem(`${COMPLETED_PREFIX}${path}`, "true");
    if (!existingMap[path]) {
      existingMap[path] = {
        path,
        courseDir: path.split("/").filter(Boolean)[0] ?? "",
        title: path,
        completedAt: Date.now(),
      };
    }
  }
  storage.setItem(COURSE_PATHS_KEY, JSON.stringify(existingMap));

  // Merge bookmarks
  const bookmarks = bookmarkedLessonPaths(storage);
  if (Array.isArray(data.bookmarks)) {
    for (const raw of data.bookmarks) {
      const path = lessonPath(raw);
      if (path) bookmarks.add(path);
    }
  }
  storage.setItem(BOOKMARKS_KEY, JSON.stringify([...bookmarks]));

  // Merge roadmap checkpoints
  const prevCheckpoints = readStored<unknown>(storage, ROADMAP_CHECKPOINTS_KEY);
  const checkpointSet = new Set(
    Array.isArray(prevCheckpoints) ? prevCheckpoints.filter((c): c is string => typeof c === "string") : [],
  );
  // A roadmap step can point to a course overview, e.g. /react-typescript.
  const validSteps = new Set(roadmaps.flatMap(({ id, steps }) => steps.map(({ slug }) => `${id}:${slug}`)));
  const importedSteps = new Set(Array.isArray(data.roadmapCheckpoints) ? data.roadmapCheckpoints : []);
  let skippedCheckpoints = 0;
  for (const step of importedSteps) {
    if (validSteps.has(step)) checkpointSet.add(step);
    else skippedCheckpoints++;
  }
  storage.setItem(ROADMAP_CHECKPOINTS_KEY, JSON.stringify([...checkpointSet]));

  // Merge lesson notes (newer updatedAt wins)
  const existingNotes = readLessonNotes(storage);
  let notesCount = 0;
  if (data.notes && typeof data.notes === "object") {
    for (const [rawKey, entry] of Object.entries(data.notes)) {
      const path = lessonPath(rawKey);
      if (!path || !entry || typeof entry !== "object") continue;
      const text = typeof entry.text === "string" ? entry.text : "";
      if (!text.trim()) continue;
      const updatedAt = Number.isFinite(entry.updatedAt) ? Number(entry.updatedAt) : Date.now();
      if (!existingNotes[path] || updatedAt >= existingNotes[path].updatedAt) {
        existingNotes[path] = {
          path,
          title: typeof entry.title === "string" && entry.title.trim() ? entry.title.slice(0, 200) : path,
          text,
          updatedAt,
        };
      }
      notesCount++;
    }
  }
  storage.setItem(NOTES_KEY, JSON.stringify(existingNotes));

  // Merge quiz mistakes
  const existingMistakes = readMistakeMap(storage);
  let mistakesCount = 0;
  if (data.mistakes && typeof data.mistakes === "object") {
    for (const [id, entry] of Object.entries(data.mistakes)) {
      if (!entry || typeof entry !== "object") continue;
      const path = lessonPath(entry.lessonPath);
      if (
        !path ||
        typeof entry.question !== "string" ||
        !Array.isArray(entry.options) ||
        typeof entry.correctIndex !== "number" ||
        entry.correctIndex < 0 ||
        entry.correctIndex >= entry.options.length
      ) {
        continue;
      }
      existingMistakes[id] = {
        id,
        lessonPath: path,
        lessonTitle: typeof entry.lessonTitle === "string" ? entry.lessonTitle : path,
        quizTitle: typeof entry.quizTitle === "string" ? entry.quizTitle : "",
        question: entry.question,
        options: entry.options.filter((o): o is string => typeof o === "string").slice(0, 8),
        correctIndex: entry.correctIndex,
        explanation: typeof entry.explanation === "string" ? entry.explanation : undefined,
        wrongCount: typeof entry.wrongCount === "number" && entry.wrongCount > 0 ? entry.wrongCount : 1,
        lastMissedAt: Number.isFinite(entry.lastMissedAt) ? Number(entry.lastMissedAt) : Date.now(),
      };
      mistakesCount++;
    }
  }
  storage.setItem(MISTAKES_KEY, JSON.stringify(existingMistakes));

  // Merge study days
  const days = new Set(readStudyDays(storage));
  if (Array.isArray(data.studyDays)) {
    for (const d of data.studyDays) {
      if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) days.add(d);
    }
  }
  storage.setItem(STUDY_DAYS_KEY, JSON.stringify([...days].sort().slice(-90)));

  return {
    ok: true,
    completed: completedCount,
    notes: notesCount,
    mistakes: mistakesCount,
    checkpoints: importedSteps.size - skippedCheckpoints,
    skippedCheckpoints,
  };
}
