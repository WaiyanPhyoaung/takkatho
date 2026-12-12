import React, { useEffect, useMemo, useState, type JSX } from "react";
import { matchingLessons, normalizeCourseQuery, rankCourse } from "@/lib/course-search";
import { completedLessonPaths } from "@/lib/learning-progress";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Code,
  Database,
  Filter,
  GitBranch,
  Globe,
  GraduationCap,
  Palette,
  Rocket,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";

export type Course = {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  icon: keyof typeof icons;
  /** Course folder under src/content/docs, e.g. "git-course". */
  dir: string;
  tags: string[];
  estimatedTime?: string;
};

/**
 * Per-course facts derived at build time from the docs sidebar
 * (src/lib/course-stats.mjs), keyed by course folder. Passed in as a prop so
 * the sidebar itself never ships to the browser.
 */
export type CourseFacts = Record<string, { href: string; lessonCount: number }>;

// Course data
export const coursesData: Course[] = [
  {
    id: "html",
    title: "HTML",
    description:
      "Web development အတွက် မရှိမဖြစ် အခြေခံ HTML ကို လွယ်လွယ်ကူကူ စတင်လေ့လာမယ်။",
    difficulty: "beginner",
    category: "Web Development",
    icon: "globe",
    dir: "html",
    tags: ["HTML", "Web Basics", "Markup"],
    estimatedTime: "2 weeks",
  },
  {
    id: "css",
    title: "CSS",
    description:
      "Webpage တွေကို သပ်ရပ်လှပအောင် ဒီဇိုင်းဆွဲနည်း၊ Layout ချနည်းနဲ့ Responsive ဖြစ်အောင် ဖန်တီးနည်းတွေကို လေ့လာမယ်။",
    difficulty: "beginner",
    category: "Web Development",
    icon: "palette",
    dir: "css",
    tags: ["CSS", "Design", "Responsive"],
    estimatedTime: "3 weeks",
  },
  {
    id: "javascript",
    title: "Interactive JavaScript",
    description:
      "Website တွေကို အသက်ဝင်လှုပ်ရှားစေဖို့ JavaScript ကို အခြေခံကနေ လက်တွေ့ Project တွေနဲ့ လေ့လာမယ်။",
    difficulty: "beginner",
    category: "Web Development",
    icon: "code",
    dir: "javascript",
    tags: ["JavaScript", "DOM", "Interactivity"],
    estimatedTime: "4 weeks",
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    description:
      "Brute force ကနေ Optimized thinking ဆီ ကူးပြောင်းမယ်။ Patterns တွေနဲ့ Visuals တွေ သုံးပြီး လေ့လာကြမယ်။",
    difficulty: "intermediate",
    category: "Computer Science",
    icon: "trending",
    dir: "dsa",
    tags: ["Algorithms", "Optimization", "Problem Solving"],
    estimatedTime: "8 weeks",
  },
  {
    id: "python",
    title: "Python Programming",
    description:
      "Python ကို အခြေခံကနေ စပြီး လွယ်ကူရှင်းလင်းစွာ လေ့လာမယ်။ Variables, Loops, Functions ကနေ OOP အထိ ပါဝင်ပါတယ်။",
    difficulty: "beginner",
    category: "Programming",
    icon: "code",
    dir: "python",
    tags: ["Python", "Basics", "OOP"],
    estimatedTime: "4 weeks",
  },
  {
    id: "java",
    title: "Java Programming",
    description:
      "Java ကို အခြေခံကနေ စပြီး လွယ်ကူရှင်းလင်းစွာ လေ့လာမယ်။ Syntax, OOP, Collections နဲ့ Exception Handling တွေ ပါဝင်ပါတယ်။",
    difficulty: "beginner",
    category: "Programming",
    icon: "code",
    dir: "java",
    tags: ["Java", "Basics", "OOP"],
    estimatedTime: "5 weeks",
  },
  {
    id: "nodejs",
    title: "Node.js & Express",
    description:
      "JavaScript ကို သုံးပြီး Backend Server တွေ တည်ဆောက်မယ်။ File System, REST API နဲ့ Express.js အကြောင်းတွေ ပါဝင်ပါတယ်။",
    difficulty: "intermediate",
    category: "Web Development",
    icon: "database",
    dir: "nodejs",
    tags: ["Node.js", "Backend", "Express"],
    estimatedTime: "5 weeks",
  },
  {
    id: "typescript",
    title: "TypeScript Programming",
    description:
      "JavaScript ကို Type System နဲ့ ပိုမိုခိုင်မာအောင် တည်ဆောက်မယ်။ Interfaces, Generics နဲ့ Advanced Types တွေ ပါဝင်ပါတယ်။",
    difficulty: "intermediate",
    category: "Programming",
    icon: "code",
    dir: "typescript",
    tags: ["TypeScript", "JavaScript", "Types"],
    estimatedTime: "5 weeks",
  },
  {
    id: "golang",
    title: "Golang Programming",
    description:
      "Google က ဖန်တီးထားတဲ့ Go Language ကို အခြေခံကနေ Concurrency နဲ့ REST API တည်ဆောက်နည်းအထိ လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "Programming",
    icon: "code",
    dir: "golang",
    tags: ["Go", "Backend", "Concurrency"],
    estimatedTime: "6 weeks",
  },
  {
    id: "advanced-css",
    title: "Advanced CSS",
    description:
      "Modern CSS Features, Logic, Layouts နဲ့ Architecture တွေကို နက်နက်နဲနဲ လေ့လာမယ်။",
    difficulty: "advanced",
    category: "Web Development",
    icon: "palette",
    dir: "advanced-css",
    tags: ["CSS", "Advanced", "Architecture"],
    estimatedTime: "5 weeks",
  },
  {
    id: "sql-course",
    title: "SQL အခြေခံ (SQL Masterclass)",
    description:
      "Database တွေနဲ့ ချိတ်ဆက်မေးမြန်းဖို့၊ Data တွေ စီမံခန့်ခွဲဖို့ မရှိမဖြစ် လိုအပ်တဲ့ SQL ကို အလွယ်ကူဆုံး လေ့လာမယ်။",
    difficulty: "beginner",
    category: "Database",
    icon: "database",
    dir: "sql-course",
    tags: ["SQL", "Database", "Queries", "MySQL", "PostgreSQL"],
    estimatedTime: "2 weeks",
  },
  {
    id: "websocket",
    title: "WebSocket နည်းပညာ",
    description:
      "Real-time communication အတွက် WebSocket နည်းပညာကို အခြေခံကနေ အဆင့်မြင့်သဘောတရားတွေအထိ လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "Web Development",
    icon: "rocket",
    dir: "websocket",
    tags: ["Real-time", "WebSocket", "Communication"],
    estimatedTime: "6 weeks",
  },
  {
    id: "advanced-typescript",
    title: "Advanced TypeScript",
    description: "TypeScript ရဲ့ အဆင့်မြင့်သဘောတရားတွေကို နက်နက်နဲနဲ လေ့လာမယ်။",
    difficulty: "advanced",
    category: "Programming",
    icon: "code",
    dir: "advanced-typescript",
    tags: ["TypeScript", "Generics", "Utility Types"],
    estimatedTime: "10 weeks",
  },
  {
    id: "git-course",
    title: "Git Version Control",
    description:
      "Code အပြောင်းအလဲတွေကို စနစ်တကျ မှတ်တမ်းတင်ထိန်းချုပ်နည်းနဲ့ Teamwork အတွက် မရှိမဖြစ် Git ကို လေ့လာမယ်။",
    difficulty: "beginner",
    category: "Development Tools",
    icon: "git",
    dir: "git-course",
    tags: ["Git", "Version Control", "Collaboration"],
    estimatedTime: "4 weeks",
  },
  {
    id: "web-performance",
    title: "Web Performance",
    description:
      "Website တစ်ခုရဲ့ စွမ်းဆောင်ရည် မြှင့်တင်နည်းနဲ့ မြန်နှုန်းတိုးမြှင့်ခြင်းဆိုင်ရာ နည်းပညာတွေကို လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "Web Development",
    icon: "zap",
    dir: "web-performance",
    tags: ["Performance", "Optimization", "Core Web Vitals"],
    estimatedTime: "8 weeks",
  },
  {
    id: "software-architecture",
    title: "Software Architecture",
    description:
      "Software system တစ်ခုကို စနစ်တကျ ခွဲခြားတည်ဆောက်နည်း၊ maintainable, scalable, reliable ဖြစ်အောင် ဒီဇိုင်းဆွဲနည်းကို လေ့လာမယ်။",
    difficulty: "advanced",
    category: "System Design",
    icon: "users",
    dir: "software-architecture",
    tags: ["Architecture", "Microservices", "Design Patterns"],
    estimatedTime: "12 weeks",
  },
  {
    id: "relational-database",
    title: "Relational Database",
    description:
      "Database design principles ကနေ SQL queries တွေအထိ၊ Data ကို စနစ်တကျ သိမ်းဆည်းစီမံနည်းတွေကို လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "Database",
    icon: "database",
    dir: "relational-database",
    tags: ["SQL", "Database Design", "Normalization"],
    estimatedTime: "6 weeks",
  },
  {
    id: "frontend-architecture",
    title: "Frontend Architecture Patterns",
    description:
      "Frontend application တွေကို စနစ်တကျ ဒီဇိုင်းဆွဲပြီး scalable နဲ့ maintainable ဖြစ်အောင် တည်ဆောက်နည်းတွေကို လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "Web Development",
    icon: "code",
    dir: "fe-architecture",
    tags: ["Frontend", "Architecture", "Patterns"],
    estimatedTime: "8 weeks",
  },
  {
    id: "ai-proficiency",
    title: "AI Proficiency for Developers",
    description:
      "Developer တွေအတွက် AI နည်းပညာတွေကို အခြေခံကနေ လက်တွေ့လုပ်ငန်းခွင်မှာ ထိထိရောက်ရောက် အသုံးချနိုင်တဲ့အထိ လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "Artificial Intelligence",
    icon: "sparkles",
    dir: "ai-proficiency",
    tags: ["AI", "Machine Learning", "LLM", "RAG"],
    estimatedTime: "12 weeks",
  },
  {
    id: "n8n-course",
    title: "n8n Workflow Automation",
    description:
      "Code အများကြီး မရေးဘဲ Apps, APIs, Services တွေကို ချိတ်ဆက်ပြီး အလုပ်တွေကို အလိုအလျောက် လုပ်ပေးနိုင်တဲ့ n8n Automation Tool ကို အခြေခံကနေ လေ့လာမယ်။",
    difficulty: "beginner",
    category: "Automation",
    icon: "zap",
    dir: "n8n-course",
    tags: ["n8n", "Automation", "No-Code", "Workflow", "AI"],
    estimatedTime: "6 weeks",
  },
  {
    id: "docker",
    title: "Docker & Containerization",
    description:
      "Containers vs VMs၊ Dockerfile ရေးနည်း၊ Docker Compose နဲ့ Multi-container စနစ်တွေနဲ့ Production Best Practices တွေကို လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "DevOps",
    icon: "rocket",
    dir: "docker",
    tags: ["Docker", "Containers", "DevOps", "Compose"],
    estimatedTime: "3 weeks",
  },
  {
    id: "react-typescript",
    title: "React + TypeScript Foundations",
    description: "React components, state, forms နဲ့ API data တွေကို TypeScript နဲ့ တွဲသုံးပြီး အသုံးစရိတ်မှတ်တမ်း web app တစ်ခု တည်ဆောက်မယ်။",
    difficulty: "intermediate",
    category: "Web Development",
    icon: "code",
    dir: "react-typescript",
    tags: ["React", "TypeScript", "Vite", "Frontend"],
    estimatedTime: "2–3 weeks",
  },
  {
    id: "nextjs",
    title: "Next.js Full-Stack App Router",
    description:
      "React Server Components (RSC)၊ Server Actions၊ App Router File-system Routing နဲ့ Vercel Deployment အပြည့်အစုံကို လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "Web Development",
    icon: "code",
    dir: "nextjs",
    tags: ["Next.js", "React", "Full-Stack", "SSR", "App Router"],
    estimatedTime: "4 weeks",
  },
  {
    id: "mongodb-course",
    title: "MongoDB NoSQL အခြေခံ",
    description:
      "Document-based NoSQL database တစ်ခုဖြစ်တဲ့ MongoDB ရဲ့ အခြေခံသဘောတရားတွေ၊ CRUD လုပ်ဆောင်ချက်တွေနဲ့ Atlas Cloud ချိတ်ဆက်နည်းကို လေ့လာမယ်။",
    difficulty: "beginner",
    category: "Database",
    icon: "database",
    dir: "mongodb-course",
    tags: ["MongoDB", "NoSQL", "Database", "Atlas"],
    estimatedTime: "2 weeks",
  },
  {
    id: "linux-devops",
    title: "Linux, Cloud VPS & DevOps",
    description:
      "Ubuntu Server စီမံနည်း၊ SSH Security၊ Systemd Services၊ Nginx Reverse Proxy၊ SSL နဲ့ GitHub Actions CI/CD Auto-deployment တွေကို လေ့လာမယ်။",
    difficulty: "intermediate",
    category: "DevOps",
    icon: "zap",
    dir: "linux-devops",
    tags: ["Linux", "Ubuntu", "DevOps", "Nginx", "VPS", "CI/CD", "SSH", "Security"],
    estimatedTime: "4 weeks",
  },
  {
    id: "python-datascience",
    title: "Python Data Science & Web Scraping",
    description:
      "NumPy, Pandas Data Cleaning, Matplotlib Visualization, BeautifulSoup, Playwright Browser Automation နဲ့ Telegram Price Tracker Bot တည်ဆောက်နည်း။",
    difficulty: "intermediate",
    category: "Data Science & Automation",
    icon: "trending",
    dir: "python-datascience",
    tags: ["Python", "Pandas", "NumPy", "Scraping", "Playwright", "Automation"],
    estimatedTime: "5 weeks",
  },
  {
    id: "ai-agents",
    title: "Modern AI Agents & LLM Engineering",
    description:
      "LLM APIs, Structured Outputs, Function Calling, Embeddings, ChromaDB Vector Search, RAG Memory နဲ့ Multi-Agent Production Systems တည်ဆောက်နည်း။",
    difficulty: "intermediate",
    category: "Artificial Intelligence",
    icon: "sparkles",
    dir: "ai-agents",
    tags: ["AI Agents", "LLM", "RAG", "Function Calling", "Vector DB", "Python"],
    estimatedTime: "5 weeks",
  },
];


const difficultyConfig: Record<
  Course["difficulty"],
  { color: string; icon: React.ReactNode; label: string }
> = {
  beginner: {
    color:
      "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
    icon: <Target className="w-3 h-3" />,
    label: "Beginner",
  },
  intermediate: {
    color:
      "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
    icon: <TrendingUp className="w-3 h-3" />,
    label: "Intermediate",
  },
  advanced: {
    color:
      "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
    icon: <Sparkles className="w-3 h-3" />,
    label: "Advanced",
  },
};

const icons = {
  rocket: Rocket,
  code: Code,
  git: GitBranch,
  zap: Zap,
  users: Users,
  database: Database,
  globe: Globe,
  palette: Palette,
  sparkles: Sparkles,
  trending: TrendingUp,
};

type CourseIconProps = {
  icon: keyof typeof icons;
  className?: string;
};

const CourseIcon: React.FC<CourseIconProps> = ({
  icon,
  className = "w-6 h-6",
}) => {
  const IconComponent = icons[icon] || BookOpen;
  return <IconComponent className={className} />;
};

const DifficultyBadge: React.FC<{ difficulty: Course["difficulty"] }> = ({
  difficulty,
}) => {
  const config = difficultyConfig[difficulty];
  return (
    <Badge variant="outline" className={`${config.color} font-medium border`}>
      {config.icon}
      {config.label}
    </Badge>
  );
};

const CourseStats: React.FC<{
  lessonCount: number;
  completedCount?: number;
  estimatedTime?: string;
}> = ({ lessonCount, completedCount = 0, estimatedTime }) => {
  const safeCompleted = Math.min(completedCount, lessonCount);
  const progressPct =
    lessonCount > 0 ? Math.round((safeCompleted / lessonCount) * 100) : 0;

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center flex-wrap gap-3 text-xs">
        <span className="flex items-center gap-1">
          <BookOpen className="w-3 h-3" aria-hidden="true" />
          {lessonCount} သင်ခန်းစာ
        </span>
        {estimatedTime && (
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {estimatedTime}
          </span>
        )}
        {safeCompleted > 0 && (
          <span className="ml-auto font-semibold text-green-700 dark:text-green-400">
            ✓ {safeCompleted}/{lessonCount} ပြီး ({progressPct}%)
          </span>
        )}
      </div>
      {safeCompleted > 0 && (
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-stone-800"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${safeCompleted} of ${lessonCount} lessons completed`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-600 to-green-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </div>
  );
};

const categories: string[] = [
  ...new Set(coursesData.map((course) => course.category)),
];

/*
 * Every course renders on the server. There used to be a simulated 300ms
 * "Loading courses" state and a scroll-triggered pager over static data that
 * is already in memory; that made the built /courses page ship zero course
 * cards (search engines saw only a spinner) and blanked the grid on every
 * keystroke.
 */
export function CoursesListing({ facts }: { facts: CourseFacts }): JSX.Element {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [progressByDir, setProgressByDir] = useState<Record<string, number>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setSearchTerm(q);

    try {
      const counts: Record<string, number> = {};
      for (const path of completedLessonPaths(localStorage)) {
        const dir = path.split("/")[1];
        counts[dir] = (counts[dir] ?? 0) + 1;
      }

      setProgressByDir(counts);
    } catch {
      // Ignore storage read errors in restricted environments.
    }
  }, []);

  const query = normalizeCourseQuery(searchTerm);

  // Load the lesson index only for learners using the topic search.
  const [index, setIndex] = useState<typeof import("@/lib/course-index.mjs").courses>();
  const needsIndex = !!query && !index;
  useEffect(() => {
    if (needsIndex) {
      import("@/lib/course-index.mjs").then(({ courses }) => setIndex(courses))
        .catch(() => setIndex([])); // Course filters still work offline.
    }
  }, [needsIndex]);

  const filteredCourses = useMemo(
    () =>
      coursesData
        .filter((course) =>
          (selectedDifficulty === "all" || course.difficulty === selectedDifficulty) &&
          (selectedCategory === "all" || course.category === selectedCategory),
        )
        .map((course) => {
          const lessons = index?.find(({ dir }) => dir === course.dir)?.lessons ?? [];
          const matches = matchingLessons(course, lessons, query);
          return { course, matches, rank: Math.max(rankCourse(course, query), matches.length ? 1 : 0) };
        })
        .filter(({ rank }) => rank > 0)
        .sort((first, second) => second.rank - first.rank),
    [query, index, selectedDifficulty, selectedCategory],
  );

  const isFiltered =
    query !== "" || selectedDifficulty !== "all" || selectedCategory !== "all";

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDifficulty("all");
    setSelectedCategory("all");
  };

  return (
    <div className="w-full not-content">
      <div className="max-w-7xl mx-auto px-0 md:px-4 md:py-8 ">
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-3 md:gap-4 items-start lg:items-center">
          {/* Search Bar */}
          <div className="courses-search relative flex-1 min-w-0 w-full lg:w-auto text-sm">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
              aria-hidden="true"
            />
            <Input
              type="text"
              inputMode="search"
              autoComplete="off"
              aria-label="Course များ ရှာရန်"
              placeholder="Course၊ Topic သို့မဟုတ် နည်းပညာနာမည် ရိုက်ရှာပါ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 py-2 text-base md:text-sm min-h-11 md:min-h-8"
            />
          </div>

          {/* Filters */}
          <div className="w-full lg:w-auto grid grid-cols-1 min-[350px]:grid-cols-2 gap-2 sm:gap-3 text-sm">
            {/* Difficulty Filter */}
            <Select
              value={selectedDifficulty}
              onValueChange={setSelectedDifficulty}
            >
              <SelectTrigger
                className="min-w-0 w-full px-2 sm:px-3 sm:min-w-[150px] data-[size=default]:h-11 md:data-[size=default]:h-9"
                aria-label="Level အလိုက် စစ်ထုတ်ရန်"
              >
                <SelectValue placeholder="Level အားလုံး" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Level အားလုံး</SelectItem>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>

            {/* Category Filter */}
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger
                className="min-w-0 w-full px-2 sm:px-3 sm:min-w-[200px] data-[size=default]:h-11 md:data-[size=default]:h-9"
                aria-label="Category အလိုက် စစ်ထုတ်ရန်"
              >
                <SelectValue placeholder="Category အားလုံး" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Category အားလုံး</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Summary & Active Filters */}
        <div className="flex mt-3 md:mt-6 flex-col sm:flex-row items-start sm:items-center justify-between gap-1 sm:gap-4">
          <div className="flex items-center gap-2 text-sm" aria-live="polite">
            <Filter className="w-4 h-4" aria-hidden="true" />
            <span>
              {query ? (
                <>
                  <strong>"{searchTerm.trim()}"</strong> အတွက် Course {filteredCourses.length} ခု တွေ့ပါတယ်
                </>
              ) : (
                <>Course {filteredCourses.length} ခု တွေ့ပါတယ်</>
              )}
            </span>
          </div>

          {isFiltered && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="flex justify-center items-center h-11 md:h-8"
            >
              <X className="w-4 h-4 mr-2" aria-hidden="true" />
              <span className="pt-1">Filter အားလုံး ရှင်းမယ်</span>
            </Button>
          )}
        </div>

        {filteredCourses.length > 0 ? (
          <div className="courses-grid mt-3 grid grid-cols-1 md:mt-2 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
            {filteredCourses.map(({ course, matches }) => {
              const fact = facts[course.dir];
              return (
                <Card
                  key={course.id}
                  className="group transition-all duration-300 h-full flex flex-col overflow-hidden pt-2"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between mb-1 md:mb-3">
                      <div className="flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-xl group-hover:scale-105 transition-transform duration-300">
                        <CourseIcon
                          icon={course.icon}
                          className="w-7 block h-7 text-accent"
                        />
                      </div>
                      <DifficultyBadge difficulty={course.difficulty} />
                    </div>

                    <CardTitle className="text-xl font-semibold transition-colors duration-300 line-clamp-2">
                      {/* A real heading so screen readers can jump between
                          courses. Inherits the card title styling because
                          this project does not load Tailwind's preflight. */}
                      <h2 className="m-0 [font-size:inherit] [font-weight:inherit] [line-height:inherit]">
                        {course.title}
                      </h2>
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <CardDescription className="text-sm leading-[1.9] line-clamp-3">
                      {course.description}
                    </CardDescription>

                    {matches.length > 0 && (
                      <ul className="my-3 grid list-none gap-1 p-0">
                        {matches.slice(0, 3).map(({ title, path }) => (
                          <li key={path}>
                            <a className="inline-flex items-center gap-2 text-sm font-semibold leading-7 text-orange-800 hover:underline dark:text-orange-300" href={path}>
                              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />{title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    <CourseStats
                      lessonCount={fact?.lessonCount ?? 0}
                      completedCount={progressByDir[course.dir] ?? 0}
                      estimatedTime={course.estimatedTime}
                    />

                    <div className="mt-3 md:mt-4 flex flex-wrap gap-2">
                      {course.tags.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs px-2 py-1 transition-colors border-0"
                        >
                          {tag}
                        </Badge>
                      ))}
                      {course.tags.length > 3 && (
                        <Badge
                          variant="secondary"
                          className="text-xs px-2 py-1 transition-colors border-0"
                        >
                          +{course.tags.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="pt-3 md:pt-4">
                    {/* One link styled as a button: a <button> nested in an
                        <a> is invalid HTML and is announced twice. */}
                    <Button
                      asChild
                      className="w-full h-11 md:h-9 cursor-pointer group/btn border-1 shadow-md transition-all duration-300"
                    >
                      <a href={fact?.href ?? `/${course.dir}`}>
                        စတင်လေ့လာမယ်
                        <span className="sr-only">: {course.title}</span>
                        <ArrowRight
                          className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-200"
                          aria-hidden="true"
                        />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="text-center py-20 border-2 border-dashed">
            <CardContent className="space-y-8">
              <div className="w-28 h-28 mx-auto rounded-full flex items-center justify-center">
                <Search className="w-14 h-14" aria-hidden="true" />
              </div>

              <div className="space-y-3">
                <CardTitle className="text-2xl font-semibold">
                  Course မတွေ့ပါ
                </CardTitle>
                <CardDescription className="text-lg max-w-lg mx-auto leading-relaxed">
                  ရှာဖွေမှုနဲ့ ကိုက်ညီတဲ့ Course မတွေ့ပါဘူး။ Python၊ React၊ Git ဒါမှမဟုတ် SQL လို နည်းပညာနာမည်တွေနဲ့ စမ်းရှာကြည့်ပါ။ Filter တွေကို ရှင်းပြီး Course {coursesData.length} ခုလုံးကိုလည်း ပြန်ကြည့်နိုင်ပါတယ်။
                </CardDescription>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {query && (
                  <Button onClick={() => {
                    const search = document.querySelector(".standalone-header-search");
                    search?.querySelector<HTMLButtonElement>("[data-open-modal]")?.click();
                    const input = search?.querySelector<HTMLInputElement>("dialog input");
                    if (input) {
                      input.value = searchTerm;
                      input.dispatchEvent(new Event("input", { bubbles: true }));
                    }
                  }}>
                    <Search className="w-4 h-4 mr-2" aria-hidden="true" />
                    သင်ခန်းစာအားလုံးမှာ ရှာမယ်
                  </Button>
                )}
                <Button variant="secondary" onClick={clearFilters}>
                  <GraduationCap className="w-4 h-4 mr-2" aria-hidden="true" />
                  Course အားလုံး ပြန်ကြည့်မယ်
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
