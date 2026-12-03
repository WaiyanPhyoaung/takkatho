import { useEffect, useState } from "react";
import { bookmarkedLessonPaths, completedLessonPaths, LAST_LESSON_KEY, lessonPath, readStored } from "@/lib/learning-progress";

type Lesson = { path: string; title: string };
type LearningCourse = { dir: string; label: string; href: string; lessons: Lesson[] };

export default function MyLearning({ courses }: { courses: LearningCourse[] }) {
  const [activity, setActivity] = useState<{
    completed: Set<string>;
    bookmarks: Set<string>;
    recent: string | null;
  }>();

  useEffect(() => {
    const refresh = () => {
      try {
        const recent = readStored<{ at: number; path: string }>(localStorage, LAST_LESSON_KEY);
        setActivity({
          completed: completedLessonPaths(localStorage),
          bookmarks: bookmarkedLessonPaths(localStorage),
          recent: recent && Date.now() - recent.at < 180 * 86_400_000 ? lessonPath(recent.path) : null,
        });
      } catch {
        setActivity({ completed: new Set(), bookmarks: new Set(), recent: null });
      }
    };
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  if (!activity) return <p role="status">သင်ယူမှုမှတ်တမ်း ဖတ်နေပါသည်။</p>;
  const lessons = courses.flatMap((course) => course.lessons);
  const recent = lessons.find((lesson) => lesson.path === activity.recent);
  const bookmarks = lessons.filter((lesson) => activity.bookmarks.has(lesson.path));
  const activeCourses = courses
    .map((course) => ({
      ...course,
      completedCount: course.lessons.filter(({ path }) => activity.completed.has(path)).length,
      next: course.lessons.find(({ path }) => !activity.completed.has(path)),
    }))
    .filter((course) => course.completedCount > 0 || course.lessons.some(({ path }) => path === activity.recent));

  return (
    <div className="space-y-8">
      {recent && (
        <a className="block rounded-2xl bg-orange-800 p-5 text-white hover:bg-orange-900" href={recent.path}>
          <span className="block text-sm">နောက်ဆုံးဖတ်ခဲ့သော သင်ခန်းစာ</span>
          <strong>{recent.title} <span aria-hidden="true">→</span></strong>
        </a>
      )}
      <section aria-labelledby="active-courses-title">
        <h2 id="active-courses-title" className="mb-4 text-xl font-bold">လေ့လာနေသော သင်တန်းများ</h2>
        {activeCourses.length === 0 ? (
          <p>သင်ခန်းစာတစ်ခု စတင်ဖတ်ပါ။ <a className="font-semibold underline" href="/courses">သင်တန်းများ ကြည့်ရန်</a></p>
        ) : (
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
            {activeCourses.map((course) => (
              <li className="min-w-0 rounded-2xl border border-orange-500/25 bg-white p-5 dark:bg-stone-900" key={course.dir}>
                <h3 className="font-bold"><a href={course.href}>{course.label}</a></h3>
                <p className="mt-1 text-sm">{course.completedCount}/{course.lessons.length} သင်ခန်းစာ ပြီးပါပြီ</p>
                <progress className="my-3 block w-full accent-orange-700" value={course.completedCount} max={course.lessons.length} aria-label={course.label} />
                {course.next && <a className="break-words text-sm font-semibold underline" href={course.next.path}>ဆက်လေ့လာရန် · {course.next.title}</a>}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section aria-labelledby="bookmarks-title">
        <h2 id="bookmarks-title" className="mb-4 text-xl font-bold">သိမ်းထားသော သင်ခန်းစာများ</h2>
        {bookmarks.length ? (
          <ul className="m-0 list-none space-y-3 p-0">
            {bookmarks.map((lesson) => <li key={lesson.path}><a className="break-words underline" href={lesson.path}>{lesson.title}</a></li>)}
          </ul>
        ) : <p>နောက်မှ ပြန်ဖတ်လိုသော သင်ခန်းစာကို သင်ခန်းစာအောက်ခြေတွင် သိမ်းထားနိုင်ပါသည်။</p>}
      </section>
    </div>
  );
}
