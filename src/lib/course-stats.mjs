/** Build-time helpers and redirects. Client components use course-index.mjs. */
import { existsSync } from "node:fs";
import { join } from "node:path";

import { courses } from "./course-index.mjs";

export { courses };

const byDir = new Map(courses.map((course) => [course.dir, course]));

/** Course facts for a folder name such as "git-course", or undefined. */
export const courseFor = (dir) => byDir.get(dir);

/** Course folder from a site path such as "/git-course/introduction/why-git". */
export const courseDirOf = (path) => path.split("/").filter(Boolean)[0] ?? "";

/** Lesson count for a folder name. Throws on unknown folders so typos fail the build. */
export const lessonCountFor = (dir) => {
  const course = byDir.get(dir);
  if (!course) throw new Error(`No sidebar group for course folder "${dir}".`);
  return course.lessonCount;
};

export const totalLessons = courses.reduce((sum, course) => sum + course.lessonCount, 0);

const hasOverviewPage = (dir) =>
  ["index.mdx", "index.md"].some((file) =>
    // process.cwd() rather than import.meta.url: during the build this module
    // is bundled, which moves import.meta.url away from src/.
    existsSync(join(process.cwd(), "src/content/docs", dir, file)),
  );

/**
 * Bare course URLs without an overview page, mapped to the course's first
 * lesson: { "/git-course": "/git-course/introduction/why-git", ... }.
 * astro.config.mjs turns these into 301s. Those only match the no-slash form,
 * so the 404 page reads this same map to forward "/git-course/" too.
 * Build-time only (it reads the filesystem): import it from .astro files and
 * astro.config.mjs, never from a client component.
 */
export const courseRootRedirects = Object.fromEntries(
  courses
    .filter(({ dir }) => !hasOverviewPage(dir))
    .map(({ dir, href }) => [`/${dir}`, href]),
);
