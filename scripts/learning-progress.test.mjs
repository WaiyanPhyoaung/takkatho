// Run with the project Node version: node --test scripts/learning-progress.test.mjs
import { strict as assert } from "node:assert";
import { test } from "node:test";
import { roadmaps } from "../src/data/roadmaps.ts";
import { courseFor } from "../src/lib/course-stats.mjs";
import {
  COMPLETED_PREFIX,
  LAST_LESSON_KEY,
  ROADMAP_CHECKPOINTS_KEY,
  exportLearningBackup,
  importLearningBackup,
  readLessonNotes,
  saveLessonNote,
} from "../src/lib/learning-progress.ts";
import { readResumeLesson } from "../src/lib/resume-lesson.ts";

function memoryStorage() {
  const data = new Map();
  return {
    get length() { return data.size; },
    key: (index) => [...data.keys()][index] ?? null,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
  };
}

test("long notes and all published roadmap steps survive a backup and repeated restore", () => {
  const source = memoryStorage();
  const target = memoryStorage();
  const path = "/html/introduction/welcome-to-html";
  const text = "a".repeat(3999) + "📝 အရေးကြီးတဲ့ နောက်ဆုံးစာကြောင်း";
  saveLessonNote(source, path, text);
  assert.equal(readLessonNotes(source)[path].text, text);
  const steps = roadmaps.flatMap(({ id, steps }) => steps.map(({ slug }) => `${id}:${slug}`));
  assert.ok(steps.includes("fullstack:/react-typescript"));
  source.setItem(ROADMAP_CHECKPOINTS_KEY, JSON.stringify(steps));
  const backup = exportLearningBackup(source);
  backup.roadmapCheckpoints.push("fullstack:/unknown/topic");
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = importLearningBackup(target, JSON.stringify(backup));
    assert.equal(result.ok, true);
    assert.equal(result.checkpoints, steps.length);
    assert.equal(result.skippedCheckpoints, 1);
    assert.deepEqual(exportLearningBackup(target).roadmapCheckpoints, steps);
    assert.equal(readLessonNotes(target)[path].text, text);
  }
});

test("resume unfinished reading, advance past completed lessons, then wrap to gaps", async () => {
  const storage = memoryStorage();
  const { lessons } = courseFor("html");
  const visit = (path) => storage.setItem(LAST_LESSON_KEY, JSON.stringify({ path, at: Date.now() }));
  const complete = ({ path }) => storage.setItem(COMPLETED_PREFIX + path, "true");
  assert.equal(await readResumeLesson(storage), null);
  visit(lessons[0].path + "/");
  assert.equal((await readResumeLesson(storage)).path, lessons[0].path);
  complete(lessons[0]);
  assert.equal((await readResumeLesson(storage)).path, lessons[1].path);
  visit(lessons[2].path);
  complete(lessons[2]);
  const next = await readResumeLesson(storage);
  assert.equal(next.path, lessons[3].path);
  assert.equal(next.completedCount, 2);
  lessons.slice(3).forEach(complete);
  assert.equal((await readResumeLesson(storage)).path, lessons[1].path);
  complete(lessons[1]);
  assert.equal(await readResumeLesson(storage), null);
});

test("stale or invalid history cannot create a continue link", async () => {
  const storage = memoryStorage();
  for (const record of [
    { path: "/html/introduction/editor", at: 1 },
    { path: "//other-host/lesson", at: Date.now() },
    { path: "/html/missing-lesson", at: Date.now() },
  ]) {
    storage.setItem(LAST_LESSON_KEY, JSON.stringify(record));
    assert.equal(await readResumeLesson(storage), null);
  }
});
