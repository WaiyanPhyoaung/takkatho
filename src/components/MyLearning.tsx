import { useEffect, useRef, useState } from "react";
import {
  bookmarkedLessonPaths,
  clearQuizMistake,
  completedLessonPaths,
  countThisWeekStudyDays,
  exportLearningBackup,
  importLearningBackup,
  localDateStamp,
  readLessonNotes,
  readQuizMistakes,
  readStudyDays,
  saveLessonNote,
  type LessonNote,
  type QuizMistake,
} from "@/lib/learning-progress";
import { nextLesson, recentLessonPath } from "@/lib/resume-lesson";

type Lesson = { path: string; title: string };
type LearningCourse = { dir: string; label: string; href: string; lessons: Lesson[] };

export default function MyLearning({ courses }: { courses: LearningCourse[] }) {
  const [activity, setActivity] = useState<{
    completed: Set<string>;
    bookmarks: Set<string>;
    recent: string | null;
    mistakes: QuizMistake[];
    notes: LessonNote[];
    weeklyDays: number;
  }>();
  const [reviewChoices, setReviewChoices] = useState<Record<string, number>>({});
  const [backupMessage, setBackupMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refresh = () => {
    try {
      const studyDays = readStudyDays(localStorage);
      const notes = Object.values(readLessonNotes(localStorage)).sort((a, b) => b.updatedAt - a.updatedAt);
      setActivity({
        completed: completedLessonPaths(localStorage),
        bookmarks: bookmarkedLessonPaths(localStorage),
        recent: recentLessonPath(localStorage),
        mistakes: readQuizMistakes(localStorage),
        notes,
        weeklyDays: countThisWeekStudyDays(studyDays),
      });
    } catch {
      setActivity({
        completed: new Set(),
        bookmarks: new Set(),
        recent: null,
        mistakes: [],
        notes: [],
        weeklyDays: 0,
      });
    }
  };

  useEffect(() => {
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  if (!activity) return <p role="status">သင်ယူမှုမှတ်တမ်း ဖတ်နေပါတယ်။</p>;
  const lessons = courses.flatMap((course) => course.lessons);
  const recent = lessons.find((lesson) => lesson.path === activity.recent);
  const bookmarks = lessons.filter((lesson) => activity.bookmarks.has(lesson.path));
  const activeCourses = courses
    .map((course) => ({
      ...course,
      completedCount: course.lessons.filter(({ path }) => activity.completed.has(path)).length,
      next: nextLesson(course.lessons, activity.completed, activity.recent),
    }))
    .filter((course) => course.completedCount > 0 || course.lessons.some(({ path }) => path === activity.recent));

  const handleDismissMistake = (id: string) => {
    try {
      clearQuizMistake(localStorage, id);
      setReviewChoices((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      refresh();
    } catch {
      // Ignore storage errors.
    }
  };

  const handleDeleteNote = (path: string) => {
    try {
      saveLessonNote(localStorage, path, "");
      refresh();
    } catch {
      // Ignore storage errors.
    }
  };

  const handleExport = () => {
    try {
      const payload = exportLearningBackup(localStorage);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `takkatho-learning-backup-${localDateStamp()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setBackupMessage({
        type: "ok",
        text: `Backup ဖိုင် သိမ်းပြီးပါပြီ (ပြီးမြောက်ပြီး ${payload.completedPaths.length} ခု၊ မှတ်စု ${Object.keys(payload.notes).length} ခု)။`,
      });
    } catch {
      setBackupMessage({ type: "err", text: "Backup ဖိုင် ထုတ်ယူလို့ မရပါဘူး။" });
    }
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const result = importLearningBackup(localStorage, text);
      if (result.ok) {
        refresh();
        setBackupMessage({
          type: "ok",
          text: `Backup ပြန်တင်ပြီးပါပြီ — သင်ခန်းစာ ${result.completed} ခု၊ မှတ်စု ${result.notes} ခု၊ ပြန်လေ့ကျင့်ရန် ${result.mistakes} ခု ပေါင်းထည့်ပေးပါပြီ။` +
            (result.skippedCheckpoints ? ` မကိုက်ညီတဲ့ Roadmap ${result.skippedCheckpoints} ဆင့်ကို ကျော်ခဲ့ပါတယ်။` : ""),
        });
      } else {
        setBackupMessage({ type: "err", text: result.error });
      }
    } catch {
      setBackupMessage({ type: "err", text: "ဖိုင်ဖတ်ရာမှာ အမှားဖြစ်နေပါတယ်။" });
    }
  };

  return (
    <div className="space-y-10">
      {/* Quick Summary Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-4">
          <span className="block text-xs text-gray-600 dark:text-gray-400">ပြီးမြောက်ပြီး</span>
          <strong className="mt-1 block text-2xl text-orange-800 dark:text-orange-400">{activity.completed.size}</strong>
        </div>
        <div className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-4">
          <span className="block text-xs text-gray-600 dark:text-gray-400">ဒီအပတ် လေ့လာရက်</span>
          <strong className="mt-1 block text-2xl text-gray-900 dark:text-white">{activity.weeklyDays} / 7</strong>
        </div>
        <div className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-4">
          <span className="block text-xs text-gray-600 dark:text-gray-400">ပြန်လေ့ကျင့်ရန်</span>
          <strong className="mt-1 block text-2xl text-gray-900 dark:text-white">{activity.mistakes.length}</strong>
        </div>
        <div className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-4">
          <span className="block text-xs text-gray-600 dark:text-gray-400">ကိုယ်ပိုင်မှတ်စု</span>
          <strong className="mt-1 block text-2xl text-gray-900 dark:text-white">{activity.notes.length}</strong>
        </div>
      </div>

      {recent && (
        <a className="block rounded-2xl bg-orange-800 p-5 text-white no-underline hover:bg-orange-900" href={recent.path}>
          <span className="block text-sm">နောက်ဆုံးဖတ်ခဲ့တဲ့ သင်ခန်းစာ</span>
          <strong className="text-lg">{recent.title} <span aria-hidden="true">→</span></strong>
        </a>
      )}

      {/* Active Courses */}
      <section aria-labelledby="active-courses-title">
        <h2 id="active-courses-title" className="mb-4 text-xl font-bold">လေ့လာနေတဲ့ Course တွေ</h2>
        {activeCourses.length === 0 ? (
          <p>သင်ခန်းစာတစ်ခု စတင်ဖတ်ပါ။ <a className="font-semibold underline" href="/courses">Course တွေ ကြည့်ရန်</a></p>
        ) : (
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
            {activeCourses.map((course) => {
              const isFinished = course.completedCount >= course.lessons.length && course.lessons.length > 0;
              return (
                <li className="min-w-0 rounded-2xl border border-orange-500/25 bg-white p-5 dark:bg-stone-900" key={course.dir}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="m-0 font-bold"><a href={course.href}>{course.label}</a></h3>
                    {isFinished && (
                      <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-900/40 dark:text-green-300">
                        🎉 ပြီးဆုံးပြီး (100%)
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm">{course.completedCount}/{course.lessons.length} သင်ခန်းစာ ပြီးပါပြီ</p>
                  <progress className="my-3 block w-full accent-orange-700" value={course.completedCount} max={course.lessons.length} aria-label={course.label} />
                  {course.next && <a className="break-words text-sm font-semibold underline" href={course.next.path}>ဆက်လေ့လာရန် · {course.next.title}</a>}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Review Missed Quiz Questions */}
      <section id="review-mistakes" aria-labelledby="review-mistakes-title" className="scroll-mt-20">
        <h2 id="review-mistakes-title" className="mb-2 text-xl font-bold">ပြန်လေ့ကျင့်ရန် မေးခွန်းများ</h2>
        <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          Quiz တွေဖြေရင်း မှားသွားတဲ့ မေးခွန်းတွေကို ဒီနေရာမှာ ပြန်စမ်းသပ်နိုင်ပါတယ်။ မှန်သွားရင် စာရင်းထဲက ဖယ်ရှားနိုင်ပါတယ်။
        </p>
        {activity.mistakes.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-4 text-sm text-gray-600 dark:text-gray-400">
            လောလောဆယ် ပြန်လေ့ကျင့်ဖို့ ကျန်နေတဲ့ မေးခွန်း မရှိသေးပါဘူး။ သင်ခန်းစာ Quiz တွေ ဖြေကြည့်ပါ။
          </p>
        ) : (
          <ul className="m-0 list-none space-y-4 p-0">
            {activity.mistakes.map((m) => {
              const chosen = reviewChoices[m.id];
              const answered = typeof chosen === "number";
              const isCorrect = chosen === m.correctIndex;
              return (
                <li key={m.id} className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <a href={m.lessonPath} className="font-semibold text-orange-800 dark:text-orange-300 underline">
                      {m.lessonTitle}
                    </a>
                    <span>မှားခဲ့သည့်အကြိမ်: {m.wrongCount}</span>
                  </div>
                  <p className="m-0 font-bold text-sm sm:text-base text-gray-900 dark:text-white">{m.question}</p>
                  <div className="space-y-2">
                    {m.options.map((opt, idx) => {
                      const picked = chosen === idx;
                      const right = idx === m.correctIndex;
                      let cls = "border-stone-300 dark:border-stone-700 bg-gray-50 dark:bg-stone-800/70";
                      if (answered && right) {
                        cls = "border-green-700 bg-green-50 text-green-950 dark:bg-green-900/30 dark:text-green-200 dark:border-green-500 font-semibold";
                      } else if (answered && picked && !right) {
                        cls = "border-red-700 bg-red-50 text-red-950 dark:bg-red-900/30 dark:text-red-200 dark:border-red-500";
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setReviewChoices((prev) => ({ ...prev, [m.id]: idx }))}
                          className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="space-y-2 pt-1">
                      <p className={`m-0 text-xs font-semibold ${isCorrect ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}>
                        {isCorrect ? "✓ မှန်ပါတယ်!" : "✕ ထပ်စဉ်းစားကြည့်ပါဦး။"}
                      </p>
                      {m.explanation && (
                        <p className="m-0 rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-500/20 p-3 text-xs leading-relaxed text-orange-950 dark:text-orange-200">
                          💡 <strong>ရှင်းလင်းချက်:</strong> {m.explanation}
                        </p>
                      )}
                      {isCorrect && (
                        <button
                          type="button"
                          onClick={() => handleDismissMistake(m.id)}
                          className="rounded-xl bg-green-700 hover:bg-green-800 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                        >
                          နားလည်ပြီ (စာရင်းမှ ဖယ်ရှားမယ်) ✓
                        </button>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Personal Lesson Notes */}
      <section id="lesson-notes" aria-labelledby="lesson-notes-title" className="scroll-mt-20">
        <h2 id="lesson-notes-title" className="mb-2 text-xl font-bold">သင်ခန်းစာ မှတ်စုများ</h2>
        <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          သင်ခန်းစာအောက်ခြေက "📝 မှတ်စုရေးမယ်" ထဲမှာ ရေးသိမ်းထားတဲ့ မှတ်စုတွေပါ။
        </p>
        {activity.notes.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-4 text-sm text-gray-600 dark:text-gray-400">
            သိမ်းထားတဲ့ မှတ်စု မရှိသေးပါဘူး။
          </p>
        ) : (
          <ul className="m-0 list-none space-y-3 p-0">
            {activity.notes.map((note) => (
              <li key={note.path} className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a href={note.path} className="font-bold text-sm text-orange-800 dark:text-orange-300 underline break-words">
                    {note.title}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(note.path)}
                    className="text-xs font-semibold text-red-700 dark:text-red-400 hover:underline cursor-pointer"
                  >
                    ဖျက်မယ်
                  </button>
                </div>
                <p className="m-0 whitespace-pre-wrap [overflow-wrap:anywhere] text-sm leading-relaxed text-gray-800 dark:text-gray-200">{note.text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Bookmarks */}
      <section aria-labelledby="bookmarks-title">
        <h2 id="bookmarks-title" className="mb-4 text-xl font-bold">သိမ်းထားတဲ့ သင်ခန်းစာတွေ</h2>
        {bookmarks.length ? (
          <ul className="m-0 list-none space-y-3 p-0">
            {bookmarks.map((lesson) => <li key={lesson.path}><a className="break-words underline" href={lesson.path}>{lesson.title}</a></li>)}
          </ul>
        ) : <p>နောက်မှ ပြန်ဖတ်ချင်တဲ့ သင်ခန်းစာကို သင်ခန်းစာအောက်ခြေမှာ သိမ်းထားနိုင်ပါတယ်။</p>}
      </section>

      {/* Export / Import Progress Backup */}
      <section aria-labelledby="backup-title" className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-5 space-y-3">
        <h2 id="backup-title" className="m-0 text-lg font-bold">သင်ယူမှုမှတ်တမ်း Backup သိမ်းရန် / ပြန်တင်ရန်</h2>
        <p className="m-0 text-sm text-gray-600 dark:text-gray-400">
          Browser ပြောင်းသုံးတာ ဒါမှမဟုတ် စက်အသစ်ပြောင်းတဲ့အခါ ပြီးမြောက်ပြီးသား သင်ခန်းစာတွေ၊ မှတ်စုတွေနဲ့ Bookmark တွေ မပျောက်အောင် JSON ဖိုင်အဖြစ် သိမ်းဆည်းထားနိုင်ပါတယ်။
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="rounded-xl bg-orange-800 hover:bg-orange-900 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            📥 Progress Backup သိမ်းမယ် (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-xl border border-stone-300 dark:border-stone-700 px-4 py-2.5 text-sm font-semibold text-gray-800 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
          >
            📤 Backup ဖိုင် ပြန်တင်မယ်
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
            aria-label="Backup JSON ဖိုင် ရွေးရန်"
          />
        </div>
        {backupMessage && (
          <p
            role="status"
            className={`m-0 text-sm font-medium ${backupMessage.type === "ok" ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}
          >
            {backupMessage.text}
          </p>
        )}
      </section>
    </div>
  );
}
