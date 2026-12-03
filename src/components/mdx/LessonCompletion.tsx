import React, { useState, useEffect } from "react";
import { BOOKMARKS_KEY, bookmarkedLessonPaths, COMPLETED_PREFIX, COURSE_PATHS_KEY, readStored, type CompletedCourseMap } from "@/lib/learning-progress";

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

  useEffect(() => {
    const pathId = window.location.pathname.replace(/\/$/, "");
    const resolvedId = (lessonId || pathId).replace(/\/$/, "");
    setNormalizedPath(pathId || resolvedId);
    const storageKey = `${COMPLETED_PREFIX}${resolvedId}`;
    setKey(storageKey);

    try {
      setBookmarked(bookmarkedLessonPaths(localStorage).has(pathId));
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

  return (
    <div className="not-content my-8 p-5 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-orange-500/10 border border-orange-500/20 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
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
        className="rounded-xl border border-orange-600/35 px-4 py-2.5 text-sm font-semibold text-orange-800 dark:text-orange-300"
      >
        {bookmarked ? "သိမ်းထားပြီး" : "နောက်မှ ဖတ်ရန် သိမ်းမယ်"}
      </button>
      </div>
    </div>
  );
};

export default LessonCompletion;
