/**
 * Course facts derived from the docs sidebar (src/config/sidebar.mjs).
 *
 * The sidebar is what learners can actually navigate, so it is the one place
 * lesson counts and course entry points come from. Hand-typed counts drifted
 * badly before this existed: the JavaScript card said 9 lessons while the
 * course had 36.
 *
 * Plain ESM with no Astro imports, so astro.config.mjs can use it too.
 */
import { sidebar } from "../config/sidebar.mjs";

const collectLessons = (items = []) =>
  items.flatMap((item) => {
    if (item.items) return collectLessons(item.items);
    return item.slug ? [{ path: `/${item.slug}`, title: item.label }] : [];
  });

/**
 * One entry per course, in sidebar order.
 * @type {{ label: string, dir: string, href: string, lessonCount: number, lessons: { path: string, title: string }[] }[]}
 */
export const courses = sidebar.map((group) => {
  const entries = collectLessons(group.items);
  const dirs = new Set(entries.map(({ path }) => path.split("/")[1]));
  if (dirs.size !== 1) {
    throw new Error(
      `Sidebar group "${group.label}" mixes course folders (${[...dirs].join(", ")}). ` +
        "Each top-level group must hold one course.",
    );
  }
  const [dir] = dirs;
  const lessons = entries.filter(({ path }) => path !== `/${dir}`);
  return {
    label: group.label,
    dir,
    // Where a course card should send a learner: the first page in the sidebar.
    href: entries[0].path,
    // A course's own overview page (slug equal to the folder name) introduces
    // the course; it is not a lesson.
    lessonCount: lessons.length,
    lessons,
  };
});
