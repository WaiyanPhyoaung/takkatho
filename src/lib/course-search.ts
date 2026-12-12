const aliases: Record<string, string[]> = {
  html: ["အိတ်ချ်တီအမ်အယ်လ်", "ဝက်ဘ်အခြေခံ"],
  css: ["စီအက်စ်အက်စ်", "ဝက်ဘ်ဒီဇိုင်း"],
  javascript: ["js", "ဂျာဗားစခရစ်", "ဂျာဗားစကရစ်", "ဂျာဗားစကရစ်ပ်"],
  python: ["ပိုင်သွန်", "ပိုင်သန်", "ပိုင်သွန်း", "ပိုင်တန်", "python basic", "python basics", "python အခြေခံ"],
  java: ["ဂျာဗား"],
  typescript: ["ts", "တိုက်ပ်စခရစ်", "တိုက်ပ်စကရစ်"],
  "react-typescript": ["react", "reactjs", "react.js", "ရီအက်", "ရီအက်တ်", "react typescript", "react အခြေခံ"],
  nodejs: ["node", "node.js", "နုတ်ဂျေအက်စ်", "express"],
  nextjs: ["next", "next.js", "နက်စ်ဂျေအက်စ်"],
  "sql-course": ["sql", "အက်စ်ကျူအယ်လ်", "စကွယ်"],
  "git-course": ["git", "github", "ဂစ်", "ဂစ်ဟပ်"],
  "n8n-course": ["n8n", "အန်အိတ်အန်", "အင်န်အိတ်အင်န်", "လုပ်ငန်းအလိုအလျောက်"],
  docker: ["ဒေါ့ကာ", "ဒေါကာ"],
  "linux-devops": ["linux", "လင်းနပ်စ်", "ဆာဗာ"],
  "python-datascience": ["data science", "web scraping", "ပိုင်သွန် ဒေတာ"],
  "ai-proficiency": ["ai", "အေအိုင်", "prompting"],
  "ai-agents": ["ai agent", "ai agents", "အေအိုင် အေးဂျင့်"],
};

export function normalizeCourseQuery(value: string) {
  return value.normalize("NFC").toLowerCase().replace(/[\u200B\u200C\u200D\uFEFF]/g, "").trim().replace(/\s+/g, " ");
}

export type CourseSearchEntry = {
  dir: string;
  title: string;
  description?: string;
  tags?: string[];
};

export function rankCourse(entry: CourseSearchEntry, normalizedQuery: string) {
  if (!normalizedQuery) return 1;
  const title = normalizeCourseQuery(entry.title);
  const terms = [entry.dir, ...(aliases[entry.dir] ?? [])].map(normalizeCourseQuery);
  if (title === normalizedQuery || terms.includes(normalizedQuery)) return 4;
  if (title.startsWith(normalizedQuery)) return 3;
  if (title.includes(normalizedQuery) || terms.some((term) => term.includes(normalizedQuery))) return 2;
  return [entry.description ?? "", ...(entry.tags ?? [])].some((term) =>
    normalizeCourseQuery(term).includes(normalizedQuery),
  ) ? 1 : 0;
}

type Topic = { title: string; path: string };

/** A course name can qualify a topic, e.g. "git branch" or "SQL join". */
export function matchingLessons(entry: CourseSearchEntry, lessons: Topic[], query: string) {
  if (!query) return [];
  const words = query.split(" ");
  const topicWords = words.filter((word) => rankCourse(entry, word) < 2);
  if (!topicWords.length) return [];
  return lessons.filter(({ title, path }) => {
    const topic = normalizeCourseQuery(title + " " + path.slice(path.indexOf("/", 1) + 1));
    return topicWords.every((word) => topic.includes(word));
  });
}
