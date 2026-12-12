import { completedLessonPaths, LAST_LESSON_KEY, lessonPath, readStored } from "./learning-progress.ts";

type Lesson = { path: string; title: string };

export function recentLessonPath(storage: Storage) {
  const recent = readStored<{ path: string; at: number }>(storage, LAST_LESSON_KEY);
  if (!recent || !Number.isFinite(recent.at) || Date.now() - recent.at >= 180 * 86_400_000) return null;
  return lessonPath(recent.path);
}

/** Stay on unfinished reading, then move forward. Wrap around to any skipped lessons. */
export function nextLesson(lessons: Lesson[], completed: Set<string>, recent: string | null) {
  const start = lessons.findIndex(({ path }) => path === recent);
  const unfinished = ({ path }: Lesson) => !completed.has(path);
  return lessons.find((lesson, index) => index >= start && unfinished(lesson)) ?? lessons.find(unfinished);
}

export async function readResumeLesson(storage?: Storage) {
  try {
    const progress = storage ?? localStorage;
    const recent = recentLessonPath(progress);
    if (!recent) return null;

    // First-time visitors don't need to download the full course index.
    const { courses } = await import("./course-index.mjs");
    const course = courses.find(({ lessons }) => lessons.some(({ path }) => path === recent));
    if (!course) return null;

    const completed = completedLessonPaths(progress);
    const lesson = nextLesson(course.lessons, completed, recent);
    if (!lesson) return null;
    return {
      ...lesson,
      course: course.label,
      completedCount: course.lessons.filter(({ path }) => completed.has(path)).length,
      lessonCount: course.lessonCount,
    };
  } catch {
    // A storage restriction or an unavailable index should never block the homepage.
    return null;
  }
}
