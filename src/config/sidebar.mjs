/**
 * Docs sidebar, one top-level group per course.
 *
 * Lives in its own module so the site can read it at build time: course lesson
 * counts and the redirects for bare course URLs (e.g. /git-course) are derived
 * from this list in src/lib/course-stats.mjs, so they cannot drift from what
 * learners can actually navigate. Add new lessons here, not in astro.config.mjs.
 */
export const sidebar = [
  {
    label: "SQL အခြေခံ",
    items: [
      {
        label: "1. မိတ်ဆက်",
        items: [
          {
            label: "SQL ဆိုတာ ဘာလဲ?",
            slug: "sql-course/introduction/what-is-sql",
          },
        ],
      },
      {
        label: "2. အခြေခံ Queries",
        items: [
          {
            label: "SELECT နဲ့ FROM",
            slug: "sql-course/basic-queries/select-from",
          },
          {
            label: "WHERE (စည်းကမ်းချက်)",
            slug: "sql-course/basic-queries/where-clause",
          },
          {
            label: "ORDER BY နဲ့ LIMIT",
            slug: "sql-course/basic-queries/order-limit",
          },
        ],
      },
      {
        label: "3. ဒေတာပြင်ဆင်ခြင်း (CRUD)",
        items: [
          {
            label: "INSERT, UPDATE, DELETE",
            slug: "sql-course/crud/insert-update-delete",
          },
        ],
      },
      {
        label: "4. တွက်ချက်ခြင်းများ",
        items: [
          {
            label: "Aggregations & GROUP BY",
            slug: "sql-course/aggregations/group-by",
          },
        ],
      },
      {
        label: "5. ဇယားများ ချိတ်ဆက်ခြင်း",
        items: [
          {
            label: "Understanding JOINs",
            slug: "sql-course/joins/understanding-joins",
          },
        ],
      },
      {
        label: "6. ဇယားများ ဖန်တီးခြင်း",
        items: [
          {
            label: "CREATE, ALTER, DROP",
            slug: "sql-course/table-operations/create-alter-drop",
          },
        ],
      },
    ],
  },
  {
    label: "MongoDB အခြေခံ",
    items: [
      {
        label: "1. မိတ်ဆက်",
        items: [
          {
            label: "MongoDB ဆိုတာ ဘာလဲ?",
            slug: "mongodb-course/introduction/what-is-mongodb",
          },
        ],
      },
      {
        label: "2. အခြေခံသဘောတရားများ",
        items: [
          {
            label: "Collections နဲ့ Documents",
            slug: "mongodb-course/basics/collections-documents",
          },
        ],
      },
      {
        label: "3. ဒေတာစီမံခန့်ခွဲခြင်း (CRUD)",
        items: [
          {
            label: "Insert, Find, Update, Delete",
            slug: "mongodb-course/crud/insert-find-update-delete",
          },
        ],
      },
      {
        label: "4. အဆင့်မြင့် လုပ်ဆောင်ချက်များ",
        items: [
          {
            label: "Indexing နဲ့ Aggregation",
            slug: "mongodb-course/advanced/indexing-aggregation",
          },
          {
            label: "Pagination, Transactions & Security",
            slug: "mongodb-course/advanced/transactions-security",
          },
        ],
      },
      {
        label: "5. Data Modeling & Mongoose",
        items: [
          {
            label: "Schema Design (Embed vs Reference)",
            slug: "mongodb-course/modeling/schema-design-relationships",
          },
          {
            label: "Mongoose Schemas, Validation & Hooks",
            slug: "mongodb-course/mongoose/mongoose-odm",
          },
        ],
      },
      {
        label: "6. Cloud နှင့် လက်တွေ့အသုံးချခြင်း",
        items: [
          {
            label: "MongoDB Atlas",
            slug: "mongodb-course/cloud/mongodb-atlas",
          },
        ],
      },
    ],
  },
  {
    label: "AI Proficiency",
    items: [
      {
        label: "Introduction & Tools",
        items: [
          {
            label: "AI for Developers",
            slug: "ai-proficiency/foundations/introduction",
          },
          {
            label: "The AI Toolkit",
            slug: "ai-proficiency/tools/introduction",
          },
        ],
      },
      {
        label: "Core Skills",
        items: [
          {
            label: "Prompt Engineering for Code",
            slug: "ai-proficiency/core-skills/prompt-engineering",
          },
          {
            label: "Debugging & Refactoring",
            slug: "ai-proficiency/core-skills/debugging",
          },
          {
            label: "Generating Code",
            slug: "ai-proficiency/core-skills/generating-code",
          },
          {
            label: "Docs & Explanation",
            slug: "ai-proficiency/core-skills/documentation",
          },
        ],
      },

      {
        label: "Best Practices",
        items: [
          {
            label: "AI-Assisted Testing",
            slug: "ai-proficiency/testing/introduction",
          },
          {
            label: "Security & Privacy",
            slug: "ai-proficiency/responsible-ai/introduction",
          },
          {
            label: "Productivity Hacks",
            slug: "ai-proficiency/productivity/introduction",
          },
          {
            label: "Learning with AI",
            slug: "ai-proficiency/learning/introduction",
          },
        ],
      },
      {
        label: "Conclusion",
        items: [
          {
            label: "Real World Use Cases",
            slug: "ai-proficiency/capstone/introduction",
          },
          {
            label: "The Future Developer",
            slug: "ai-proficiency/future/introduction",
          },
        ],
      },
    ],
  },
  {
    label: "Python",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome",
            slug: "python",
          },
        ],
      },
      {
        label: "Module 0: Setup & Installation",
        items: [
          {
            label: "Python တပ်ဆင်ပြီး စတင်ခြင်း",
            slug: "python/module-0",
          },
        ],
      },
      {
        label: "Module 1: Variables & Data Types",
        items: [
          {
            label: "Variables, Types, Operators",
            slug: "python/module-1",
          },
        ],
      },
      {
        label: "Module 1.5: String Methods",
        items: [
          {
            label: "String Methods & f-strings",
            slug: "python/module-1-5",
          },
        ],
      },
      {
        label: "Module 2: Control Flow",
        items: [
          {
            label: "If/Else, Loops & in Operator",
            slug: "python/module-2",
          },
        ],
      },
      {
        label: "Module 3: Functions",
        items: [
          {
            label: "Functions, Lambda & Scope",
            slug: "python/module-3",
          },
          {
            label: "Project · အသုံးစရိတ်မှတ်တမ်း",
            slug: "python/expense-project",
          },
        ],
      },
      {
        label: "Module 4: Data Structures",
        items: [
          {
            label: "Lists, Dicts, Tuples, Sets",
            slug: "python/module-4",
          },
        ],
      },
      {
        label: "Module 4.5: Comprehensions",
        items: [
          {
            label: "Comprehensions & Built-ins",
            slug: "python/module-4-5",
          },
        ],
      },
      {
        label: "Module 5: OOP",
        items: [
          {
            label: "Classes, Objects & Inheritance",
            slug: "python/module-5",
          },
        ],
      },
      {
        label: "Module 6: File & Error Handling",
        items: [
          {
            label: "Files, JSON & Error Handling",
            slug: "python/module-6",
          },
        ],
      },
      {
        label: "Module 6.5: Virtual Environments",
        items: [
          {
            label: "venv & pip",
            slug: "python/module-6-5",
          },
        ],
      },
      {
        label: "Module 7: Modules & Packages",
        items: [
          {
            label: "Modules, Packages & ကိုယ်ပိုင် Module",
            slug: "python/module-7",
          },
        ],
      },
      {
        label: "Module 8: Mini Project",
        items: [
          {
            label: "Number Guessing Game",
            slug: "python/module-8",
          },
        ],
      },
      {
        label: "Module 9: Debugging",
        items: [
          {
            label: "Error ဖတ်နည်း & Debugging",
            slug: "python/module-9",
          },
        ],
      },
      {
        label: "Module 10: More Projects",
        items: [
          {
            label: "To-do List, Calculator & Word Counter",
            slug: "python/module-10",
          },
        ],
      },
    ],
  },
  {
    label: "Java",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome",
            slug: "java",
          },
        ],
      },
      {
        label: "Module 1: Syntax & Data Types",
        items: [
          {
            label: "Syntax & Data Types",
            slug: "java/module-1",
          },
        ],
      },
      {
        label: "Module 2: Control Flow",
        items: [
          {
            label: "If/Else & Loops",
            slug: "java/module-2",
          },
        ],
      },
      {
        label: "Module 3: Methods",
        items: [
          {
            label: "Methods",
            slug: "java/module-3",
          },
        ],
      },
      {
        label: "Module 4: OOP",
        items: [
          {
            label: "Object-Oriented Programming",
            slug: "java/module-4",
          },
        ],
      },
      {
        label: "Module 5: Collections",
        items: [
          {
            label: "Collections Framework",
            slug: "java/module-5",
          },
        ],
      },
      {
        label: "Module 6: Exceptions & Files",
        items: [
          {
            label: "Exceptions & File Handling",
            slug: "java/module-6",
          },
        ],
      },
      {
        label: "Module 7: Mini Project",
        items: [
          {
            label: "Student Management System",
            slug: "java/module-7",
          },
        ],
      },
    ],
  },
  {
    label: "Node.js",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome",
            slug: "nodejs",
          },
        ],
      },
      {
        label: "Module 1: Basics & Modules",
        items: [
          {
            label: "Node.js Basics & Modules",
            slug: "nodejs/module-1",
          },
        ],
      },
      {
        label: "Module 2: File System",
        items: [
          {
            label: "File System & Path",
            slug: "nodejs/module-2",
          },
        ],
      },
      {
        label: "Module 3: Async Programming",
        items: [
          {
            label: "Asynchronous Programming",
            slug: "nodejs/module-3",
          },
        ],
      },
      {
        label: "Module 4: NPM",
        items: [
          {
            label: "NPM & Package Management",
            slug: "nodejs/module-4",
          },
        ],
      },
      {
        label: "Module 5: Web Server",
        items: [
          {
            label: "Building a Web Server",
            slug: "nodejs/module-5",
          },
        ],
      },
      {
        label: "Module 6: Express.js",
        items: [
          {
            label: "Express.js Basics",
            slug: "nodejs/module-6",
          },
        ],
      },
      {
        label: "Module 7: Mini Project",
        items: [
          {
            label: "Simple REST API",
            slug: "nodejs/module-7",
          },
        ],
      },
      {
        label: "Module 8: Middleware & Validation",
        items: [
          {
            label: "Express Middleware, Error Handling & Zod",
            slug: "nodejs/module-8",
          },
        ],
      },
      {
        label: "Module 9: Auth & Security",
        items: [
          {
            label: "JWT, bcrypt Hashing & Secrets",
            slug: "nodejs/module-9",
          },
        ],
      },
      {
        label: "Module 10: Production Backend",
        items: [
          {
            label: "DB Pooling, node:test & Graceful Shutdown",
            slug: "nodejs/module-10",
          },
        ],
      },
    ],
  },
  {
    label: "TypeScript",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome",
            slug: "typescript",
          },
        ],
      },
      {
        label: "Module 1: Basic Types",
        items: [
          {
            label: "Basic Types",
            slug: "typescript/module-1",
          },
        ],
      },
      {
        label: "Module 2: Functions",
        items: [
          {
            label: "Functions",
            slug: "typescript/module-2",
          },
        ],
      },
      {
        label: "Module 3: Objects & Interfaces",
        items: [
          {
            label: "Objects & Interfaces",
            slug: "typescript/module-3",
          },
        ],
      },
      {
        label: "Module 4: Union & Intersection",
        items: [
          {
            label: "Union & Intersection Types",
            slug: "typescript/module-4",
          },
        ],
      },
      {
        label: "Module 5: Enums & Tuples",
        items: [
          {
            label: "Enums & Tuples",
            slug: "typescript/module-5",
          },
        ],
      },
      {
        label: "Module 6: Classes & OOP",
        items: [
          {
            label: "Classes & OOP",
            slug: "typescript/module-6",
          },
        ],
      },
      {
        label: "Module 7: Mini Project",
        items: [
          {
            label: "Todo List Logic",
            slug: "typescript/module-7",
          },
        ],
      },
    ],
  },
  {
    label: "Golang",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome",
            slug: "golang",
          },
        ],
      },
      {
        label: "Module 1: Setup",
        items: [
          {
            label: "Introduction & Setup",
            slug: "golang/module-1",
          },
        ],
      },
      {
        label: "Module 2: Basics",
        items: [
          {
            label: "Variables, Types & Functions",
            slug: "golang/module-2",
          },
        ],
      },
      {
        label: "Module 3: Control Structures",
        items: [
          {
            label: "If, For & Switch",
            slug: "golang/module-3",
          },
        ],
      },
      {
        label: "Module 4: Data Structures",
        items: [
          {
            label: "Arrays, Slices & Maps",
            slug: "golang/module-4",
          },
        ],
      },
      {
        label: "Module 5: Pointers & Structs",
        items: [
          {
            label: "Pointers & Structs",
            slug: "golang/module-5",
          },
        ],
      },
      {
        label: "Module 6: Interfaces & Errors",
        items: [
          {
            label: "Interfaces & Error Handling",
            slug: "golang/module-6",
          },
        ],
      },
      {
        label: "Module 7: Concurrency",
        items: [
          {
            label: "Goroutines & Channels",
            slug: "golang/module-7",
          },
        ],
      },
      {
        label: "Module 8: Standard Library",
        items: [
          {
            label: "Packages & HTTP",
            slug: "golang/module-8",
          },
        ],
      },
      {
        label: "Module 9: Mini Project",
        items: [
          {
            label: "Bookstore REST API",
            slug: "golang/module-9",
          },
        ],
      },
    ],
  },
  {
    label: "Data Structures & Algorithms",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome",
            slug: "dsa",
          },
        ],
      },
      {
        label: "Module 1: Foundations",
        items: [
          {
            label: "The Big O & Memory",
            slug: "dsa/module-1/foundations",
          },
        ],
      },
      {
        label: "Module 2: Linear Data Structures",
        items: [
          {
            label: "Arrays",
            slug: "dsa/module-2/arrays",
          },
          {
            label: "Strings",
            slug: "dsa/module-2/strings",
          },
          {
            label: "Linked Lists",
            slug: "dsa/module-2/linked-lists",
          },
        ],
      },
      {
        label: "Module 3: LIFO & FIFO",
        items: [
          {
            label: "Stacks",
            slug: "dsa/module-3/stacks",
          },
          {
            label: "Queues",
            slug: "dsa/module-3/queues",
          },
          {
            label: "Hash Maps",
            slug: "dsa/module-3/hash-maps",
          },
        ],
      },
      {
        label: "Module 4: Recursion & Sorting",
        items: [
          {
            label: "Recursion",
            slug: "dsa/module-4/recursion",
          },
          {
            label: "Sorting Algorithms",
            slug: "dsa/module-4/sorting",
          },
        ],
      },
      {
        label: "Module 5: Trees & Graphs",
        items: [
          {
            label: "Trees & BST",
            slug: "dsa/module-5/trees",
          },
          {
            label: "Heaps",
            slug: "dsa/module-5/heaps",
          },
          {
            label: "Graphs",
            slug: "dsa/module-5/graphs",
          },
        ],
      },
      {
        label: "Module 6: Advanced Problem Solving",
        items: [
          {
            label: "Dynamic Programming",
            slug: "dsa/module-6/dynamic-programming",
          },
          {
            label: "Greedy Algorithms",
            slug: "dsa/module-6/greedy",
          },
          {
            label: "Backtracking",
            slug: "dsa/module-6/backtracking",
          },
        ],
      },
    ],
  },
  {
    label: "WebSocket",
    // autogenerate: { directory: "websocket" },
    items: [
      // Each item here is one entry in the navigation menu.
      {
        label: "Websocket Introduction",
        items: [
          {
            label: "What is WebSocket?",
            slug: "websocket/introduction/what-is-websocket",
          },
          {
            label: "TCP connection",
            slug: "websocket/introduction/tcp-connection",
          },
          {
            label: "TCP Three-Way Handshake",
            slug: "websocket/introduction/tcp-handshake",
          },
        ],
      },
      {
        label: "About HTTP",
        items: [
          {
            label: "HTTP history and limitations",
            slug: "websocket/http/http-history-and-limitations",
          },
          {
            label: "HTTP version history",
            slug: "websocket/http/http-versions",
          },
          {
            label: "HTTP Real-Time",
            slug: "websocket/http/http-realtime",
          },
        ],
      },
      {
        label: "About WebSocket",
        items: [
          {
            label: "Birth of WebSocket",
            slug: "websocket/about-websocket/birth-websocket",
          },
          {
            label: "Http upgrade handshake",
            slug: "websocket/about-websocket/http-upgrade-handshake",
          },
          {
            label: "WebSocket Messaging",
            slug: "websocket/about-websocket/websocket-messaging",
          },
          {
            label: "Two sides of WebSocket",
            slug: "websocket/about-websocket/two-sides-websocket",
          },
        ],
      },
      {
        label: "Real World Example",
        items: [
          {
            label: "Simple Chat App - Client",
            slug: "websocket/real-world-application/chat-app-client",
          },
          {
            label: "Simple Chat App - Server",
            slug: "websocket/real-world-application/chat-app-server",
          },
        ],
      },
      {
        label: "Latest Updates & Alternatives",
        slug: "websocket/latest-and-alternatives",
      },
    ],
  },
  {
    label: "Advanced-Typescript",
    items: [
      {
        label: "Why is needed?",
        items: [
          {
            label: "why advanced typescript?",
            slug: "advanced-typescript/why-is-advanced-ts-needed/why-advanced-typescript",
          },
          {
            label: "Basic Typescript's Help",
            slug: "advanced-typescript/why-is-advanced-ts-needed/basic-typescript",
          },
          {
            label: "New Challenges: Getting More Complex",
            slug: "advanced-typescript/why-is-advanced-ts-needed/getting-complex",
          },
          {
            label: "More powerful Ways",
            slug: "advanced-typescript/why-is-advanced-ts-needed/more-powerful-ways",
          },
        ],
      },
      {
        label: "Generics",
        items: [
          {
            label: "Generics Introduction",
            slug: "advanced-typescript/generics/introduction",
          },
          {
            label: "Explicitly and Inference",
            slug: "advanced-typescript/generics/explicitly-and-inference",
          },
          {
            label: "Usages of Generics",
            slug: "advanced-typescript/generics/usage-of-generics",
          },
          {
            label: "Generics Constraints",
            slug: "advanced-typescript/generics/generics-constraints",
          },
          {
            label: "Common Patterns",
            slug: "advanced-typescript/generics/common-patterns",
          },
        ],
      },
      {
        label: "Utility Types",
        items: [
          {
            label: "Utility Introduction",
            slug: "advanced-typescript/utility/introduction",
          },
          {
            label: "Partial",
            slug: "advanced-typescript/utility/modifying-properties-partial",
          },
          {
            label: "Required",
            slug: "advanced-typescript/utility/modifying-properties-required",
          },
          {
            label: "Readonly",
            slug: "advanced-typescript/utility/modifying-properties-readonly",
          },
          {
            label: "Pick & Omit",
            slug: "advanced-typescript/utility/pick-omit",
          },
          {
            label: "Record",
            slug: "advanced-typescript/utility/record",
          },
          {
            label: "Exclude, Extract & NonNullable",
            slug: "advanced-typescript/utility/exclude-extract-nonnullable",
          },
          {
            label: "Parameters, ReturnType & Awaited",
            slug: "advanced-typescript/utility/parameters-returntype-awaited",
          },
          {
            label: "Summary (Cheat Sheet)",
            slug: "advanced-typescript/utility/utility-cheat-sheet",
          },
        ],
      },
      {
        label: "Satisfies Keyword",
        items: [
          {
            label: "Before Satisfies",
            slug: "advanced-typescript/satisfies/before-satisfies",
          },
          {
            label: "Problem with Type annotation and 'as' keyword",
            slug: "advanced-typescript/satisfies/solving-types",
          },
          {
            label: "Satisfies Introduction",
            slug: "advanced-typescript/satisfies/satisfies-introduction",
          },
          {
            label: "Satisfies Comparison",
            slug: "advanced-typescript/satisfies/satisfies-comparison",
          },
          {
            label: "Practical Use Cases",
            slug: "advanced-typescript/satisfies/satisfies-practical-use-cases",
          },
        ],
      },
      {
        label: "Bringing it all together",
        items: [
          {
            label: "Generics + Utility Types",
            slug: "advanced-typescript/all-together/generics-utility",
          },
          {
            label: "Mini Project",
            slug: "advanced-typescript/all-together/mini-project",
          },
          {
            label: "Common Pitfalls & Best Practices",
            slug: "advanced-typescript/all-together/advanced-tips-pitfalls",
          },
        ],
      },
    ],
  },
  {
    label: "Git Version Control",
    // autogenerate: { directory: "websocket" },
    items: [
      {
        label: "Git Introduction",
        items: [
          {
            label: "Why Git?",
            slug: "git-course/introduction/why-git",
          },
          {
            label: "Installation & Identity",
            slug: "git-course/introduction/installation-identity",
          },
          {
            label: "The Three Arenas",
            slug: "git-course/introduction/three-arena",
          },
          {
            label: "Commit Messages & Git History",
            slug: "git-course/introduction/commit-messages",
          },
        ],
      },
      {
        label: "Branches",
        items: [
          {
            label: "Branches Introduction",
            slug: "git-course/branches/branches-introduction",
          },
          {
            label: "Merging Branches",
            slug: "git-course/branches/merge",
          },
          {
            label: "Solving Merge Conficts",
            slug: "git-course/branches/solving-conflicts",
          },
          {
            label: "Deleting Branches",
            slug: "git-course/branches/deleting-branches",
          },
        ],
      },
      {
        label: "Remote Repository",
        items: [
          {
            label: "Remote Repository Introduction",
            slug: "git-course/remote-repository/remote-intro",
          },
          {
            label: "Linking Local and Remote",
            slug: "git-course/remote-repository/connect-remote",
          },
          {
            label: "Pushing",
            slug: "git-course/remote-repository/pushing",
          },
          {
            label: "Pulling",
            slug: "git-course/remote-repository/pulling",
          },
          {
            label: "Cloning",
            slug: "git-course/remote-repository/cloning",
          },
        ],
      },
      {
        label: "Git Workflow",
        items: [
          {
            label: "Git Workflow Introduction",
            slug: "git-course/collaboration/workflow",
          },
          {
            label: "Pull Requests (PRs)",
            slug: "git-course/collaboration/pull-requests",
          },
          {
            label: "Discussion & Improvment",
            slug: "git-course/collaboration/discussion",
          },
          {
            label: "Merging a Pull Request",
            slug: "git-course/collaboration/merging",
          },
        ],
      },
      {
        label: "Advanced Techniques",
        items: [
          {
            label: "Quick Fixes",
            slug: "git-course/advanced-techniques/quick-fixes",
          },
          {
            label: "Resetting(Soft, Mixed & Hard)",
            slug: "git-course/advanced-techniques/resetting",
          },
          {
            label: "Reverting Published Commits",
            slug: "git-course/advanced-techniques/reverting",
          },
          {
            label: "Stashing",
            slug: "git-course/advanced-techniques/stashing",
          },
          {
            label: "Rebasing",
            slug: "git-course/advanced-techniques/rebasing",
          },
          {
            label: "Rebase Vs Merge",
            slug: "git-course/advanced-techniques/rebase-vs-merge",
          },
          {
            label: "Tagging",
            slug: "git-course/advanced-techniques/tagging",
          },
          {
            label: "Reflog",
            slug: "git-course/advanced-techniques/reflog",
          },
        ],
      },
    ],
  },
  {
    label: "Web Performance: Web Vitals and More",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Why Web Performance",
            slug: "web-performance/introduction/why-web-performance",
          },
          {
            label: "The Business Case for Performance",
            slug: "web-performance/introduction/business-cases",
          },
        ],
      },
      {
        label: "Measuring Web Performance",
        items: [
          {
            label: "Key Performance Metrics",
            slug: "web-performance/measuring-performance/metrics",
          },
          {
            label: "Essential Tools",
            slug: "web-performance/measuring-performance/essential-tools",
          },
        ],
      },
      {
        label: "Mastering Core Web Vitals",
        items: [
          {
            label: "LCP",
            slug: "web-performance/core-vitals/lcp",
          },
          {
            label: "FID & INP",
            slug: "web-performance/core-vitals/fid-and-inp",
          },
          {
            label: "CLS",
            slug: "web-performance/core-vitals/cls",
          },
          {
            label: "Optimizing",
            slug: "web-performance/core-vitals/optimizing",
          },
        ],
      },
      {
        label: "Image & Asset Optimization",
        items: [
          {
            label: "Image Optimization",
            slug: "web-performance/image-and-asset/image-optimization",
          },
          {
            label: "Video Optimization",
            slug: "web-performance/image-and-asset/video-optimization",
          },
          {
            label: "Font Optimization",
            slug: "web-performance/image-and-asset/font-optimization",
          },
        ],
      },
      {
        label: "Javascript & CSS Optimization",
        items: [
          {
            label: "Javascript Optimization",
            slug: "web-performance/js-and-css/js-optimization",
          },
          {
            label: "CSS Optimization",
            slug: "web-performance/js-and-css/css-optimization",
          },
          {
            label: "How Browsers Show Pages",
            slug: "web-performance/js-and-css/how-browsers-show-pages",
          },
        ],
      },
      {
        label: "Server-Side & Delivery - Caching, CDNS",
        items: [
          {
            label: "Browser Caching",
            slug: "web-performance/server-side/browser-caching",
          },
          {
            label: "Content Delivery Network",
            slug: "web-performance/server-side/cdn",
          },
          {
            label: "Server-Side Optimizations",
            slug: "web-performance/server-side/server-side",
          },
        ],
      },
      {
        label: "Advanced Performance Techniques & Future Trends",
        items: [
          {
            label: "Rendering Architectures",
            slug: "web-performance/advanced-techniques/rendering-architectures",
          },
          {
            label: "Predictive Loading",
            slug: "web-performance/advanced-techniques/predictive-loading",
          },
          {
            label: "Future of Web Performance",
            slug: "web-performance/advanced-techniques/future",
          },
        ],
      },
      {
        label: "Course Summary",
        slug: "web-performance/summary",
      },
    ],
  },
  {
    label: "Software Architecture",
    items: [
      {
        label: "Foundations",
        items: [
          {
            label: "Foundations of Software Architecture",
            slug: "software-architecture/foundations/foundations",
          },
          {
            label: "The Goals of Architecture",
            slug: "software-architecture/foundations/goals",
          },
        ],
      },
      {
        label: "Monolithic Architecture",
        items: [
          {
            label: "Monolithic Architecture",
            slug: "software-architecture/monolith/monolithic",
          },
          {
            label: "Layered Architecture",
            slug: "software-architecture/monolith/layered",
          },
          {
            label: "Monolith Pain Point",
            slug: "software-architecture/monolith/pain-points",
          },
        ],
      },
      {
        label: "SOA & Microservices",
        items: [
          {
            label: "Distributed Systems & SOA",
            slug: "software-architecture/microservices/soa",
          },
          {
            label: "Microservices Architecture",
            slug: "software-architecture/microservices/microservices",
          },
          {
            label: "Challenges of Microservices",
            slug: "software-architecture/microservices/challenges",
          },
        ],
      },
      {
        label: "Designing Communication",
        items: [
          {
            label: "Synchronous Communication",
            slug: "software-architecture/communications/synchronous",
          },
          {
            label: "Data Architecture in Distributed Systems",
            slug: "software-architecture/communications/data-distributed",
          },
          {
            label: "Choosing the Right Database",
            slug: "software-architecture/communications/database",
          },
        ],
      },
      {
        label: "Asynchronous Architectures",
        items: [
          {
            label: "Asynchronous Communication",
            slug: "software-architecture/async/asynchronous",
          },
          {
            label: "Architectural Patterns",
            slug: "software-architecture/async/patterns",
          },
          {
            label: "Advanced Patterns",
            slug: "software-architecture/async/advanced",
          },
        ],
      },
      {
        label: "The Architect's Craft",
        items: [
          {
            label: "Trade-Off & Making Decisions",
            slug: "software-architecture/craft/decisions",
          },
          {
            label: "C4 Model",
            slug: "software-architecture/craft/c4",
          },
          {
            label: "Architectural Decision Records (ADRs)",
            slug: "software-architecture/craft/adr",
          },
          {
            label:
              "Evaluating Architecture & Architectural Fitness Functions",
            slug: "software-architecture/craft/evaluation",
          },
        ],
      },
      {
        label: "Practical Architecture",
        items: [
          {
            label: 'Designing a "Ride-Sharing App"',
            slug: "software-architecture/practical/design",
          },
          {
            label: "High-Level Design & Pattern Selection",
            slug: "software-architecture/practical/pattern",
          },
          {
            label: "Detailed Design & Key Decisions",
            slug: "software-architecture/practical/decisions",
          },
        ],
      },
      {
        label: "The Future of Architecture",
        items: [
          {
            label: "Current & Future Trends",
            slug: "software-architecture/future/current",
          },
          {
            label: "Software Architect's Role",
            slug: "software-architecture/future/role",
          },
          {
            label: "Course Recap",
            slug: "software-architecture/future/recap",
          },
        ],
      },
    ],
  },
  {
    label: "Relational Database",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome to Database",
            slug: "relational-database/introduction/welcome-to-database",
          },
          {
            label: "Types of Databases",
            slug: "relational-database/introduction/types-of-databases",
          },
          {
            label: "Relational Database",
            slug: "relational-database/introduction/relational-database",
          },
        ],
      },
      {
        label: "Terminology",
        items: [
          {
            label: "Terminology",
            slug: "relational-database/terminology/terminology",
          },
          {
            label: "Data Values and Null",
            slug: "relational-database/terminology/value-related-terms",
          },
          {
            label: "Table",
            slug: "relational-database/terminology/structure-related-terms/table",
          },
          {
            label: "Field",
            slug: "relational-database/terminology/structure-related-terms/field",
          },
          {
            label: "Record",
            slug: "relational-database/terminology/structure-related-terms/record",
          },
          {
            label: "Candidate Key",
            slug: "relational-database/terminology/structure-related-terms/candidate-key",
          },

          {
            label: "Primary Key",
            slug: "relational-database/terminology/structure-related-terms/primary-key",
          },
          {
            label: "Foreign Key",
            slug: "relational-database/terminology/structure-related-terms/foreign-key",
          },
          {
            label: "Alternate Key and Non-Keys",
            slug: "relational-database/terminology/structure-related-terms/alternate-key",
          },
          {
            label: "Relationships",
            slug: "relational-database/terminology/structure-related-terms/relationships",
          },
        ],
      },
      {
        label: "Normalization",
        items: [
          {
            label: "Normalization",
            slug: "relational-database/normalization/normalization",
          },
          {
            label: "First Normal Form",
            slug: "relational-database/normalization/first-normal-form",
          },
          {
            label: "Second Normal Form",
            slug: "relational-database/normalization/second-normal-form",
          },
          {
            label: "Third Normal Form",
            slug: "relational-database/normalization/third-normal-form",
          },
          {
            label: "Boyce-Codd Normal Form",
            slug: "relational-database/normalization/bcnf",
          },

          {
            label: "Fourth Normal Form",
            slug: "relational-database/normalization/fourth-normal-form",
          },
          {
            label: "Fifth Normal Form",
            slug: "relational-database/normalization/fifth-normal-form",
          },
        ],
      },
      {
        label: "SQL",
        items: [
          {
            label: "SQL",
            slug: "relational-database/sql/what-is-sql",
          },
          {
            label: "SQL Basic Types",
            slug: "relational-database/sql/sql-types",
          },
          {
            label: "Querying Data",
            slug: "relational-database/sql/querying-data",
          },
          {
            label: "Filtering and Sorting Data",
            slug: "relational-database/sql/filter-and-sort-data",
          },
          {
            label: "Joining Tables",
            slug: "relational-database/sql/join-tables",
          },
          {
            label: "Data Aggregation and Grouping",
            slug: "relational-database/sql/aggregate-and-group",
          },
          {
            label: "Subqueries and CTEs",
            slug: "relational-database/sql/subqueries-cte",
          },
          {
            label: "Data Manipulation Language (DML)",
            slug: "relational-database/sql/modifying-data",
          },
          {
            label: "Data Definition Language (DDL)",
            slug: "relational-database/sql/ddl",
          },
          {
            label: "Advanced Topics",
            slug: "relational-database/sql/advanced-topic",
          },
        ],
      },
    ],
  },
  {
    label: "Frontend Architecture Patterns",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "What is Frontend Architecture?",
            slug: "fe-architecture/introduction/welcome",
          },
        ],
      },
      {
        label: "Monolithic Architecture",
        items: [
          {
            label: "What is Monolithic Architecture?",
            slug: "fe-architecture/monolithic/monolithic",
          },
          {
            label: "Advantages & Disadvantages",
            slug: "fe-architecture/monolithic/advantages",
          },
          {
            label: "Monolithic in Modern Frameworks",
            slug: "fe-architecture/monolithic/modern",
          },
        ],
      },

      {
        label: "Component-Based Architecture",
        items: [
          {
            label: "Component-Based Architecture",
            slug: "fe-architecture/component/component-based",
          },
          {
            label: "Advantages & Disadvantages",
            slug: "fe-architecture/component/advantages",
          },
        ],
      },
      {
        label: "MV* Architecture (MVC, MVVM, MVP)",
        items: [
          {
            label: "Introduction to MV*",
            slug: "fe-architecture/mv-star/intro",
          },
          {
            label: "Comparison",
            slug: "fe-architecture/mv-star/patterns-comparison",
          },
        ],
      },
      {
        label: "Flux/Redux Architecture",
        items: [
          {
            label: "Flux Architecture",
            slug: "fe-architecture/redux/flux",
          },
          {
            label: "Benefits",
            slug: "fe-architecture/redux/benefits",
          },
        ],
      },
      {
        label: "Micro-Frontend Architecture",
        items: [
          {
            label: "Micro-Frontend Architecture",
            slug: "fe-architecture/micro-frontend/intro",
          },
          {
            label: "Benefits",
            slug: "fe-architecture/micro-frontend/benefits",
          },
        ],
      },
      {
        label: "Modular Architecture",
        items: [
          {
            label: "Modular Architecture",
            slug: "fe-architecture/modular/intro",
          },
          {
            label: "Benefits",
            slug: "fe-architecture/modular/benefits",
          },
        ],
      },
      {
        label: "Rendering Strategies (CSR, SSR, SSG, ISR)",
        items: [
          {
            label: "CSR, SSR, SSG, ISR",
            slug: "fe-architecture/rendering/intro",
          },
          {
            label: "Comparison",
            slug: "fe-architecture/rendering/comparison",
          },
        ],
      },
      {
        label: "Conclusion & Future Trends",
        items: [
          {
            label: "Conclusion",
            slug: "fe-architecture/conclusion/conclusion",
          },
        ],
      },
    ],
  },

  {
    label: "HTML",
    items: [
      {
        label: "HTML Introduction",
        items: [
          {
            label: "What is HTML?",
            slug: "html/introduction/welcome-to-html",
          },
          {
            label: "Setting up Your Editor",
            slug: "html/introduction/editor",
          },
        ],
      },
      {
        label: "Basic HTML Structure",
        items: [
          {
            label: "Simple HTML Document",
            slug: "html/structure/simple",
          },
          {
            label: "The <head> Section",
            slug: "html/structure/head",
          },
          {
            label: "The <body> Section",
            slug: "html/structure/body",
          },
        ],
      },
      {
        label: "Text & Formatting",
        items: [
          {
            label: "Headings & Paragraphs",
            slug: "html/texts/headings",
          },
          {
            label: "Line Breaks, Horizontal Rules & Text Formatting",
            slug: "html/texts/line",
          },
          {
            label: "Lists",
            slug: "html/texts/lists",
          },
        ],
      },

      {
        label: "Links & Navigation",
        items: [
          {
            label: "Links",
            slug: "html/links/links",
          },
          {
            label: "Images as Links",
            slug: "html/links/images",
          },
        ],
      },
      {
        label: "Images & Media",
        items: [
          {
            label: "Images",
            slug: "html/media/images",
          },
          {
            label: "Videos & Audios",
            slug: "html/media/videos",
          },
        ],
      },
      {
        label: "Table",
        items: [
          {
            label: "Table Introduction",
            slug: "html/table/table-intro",
          },
          {
            label: "Merging Cells",
            slug: "html/table/merging-cells",
          },
        ],
      },
      {
        label: "Forms & Input",
        items: [
          {
            label: "Form Introduction",
            slug: "html/form/form-intro",
          },
          {
            label: "Dropdowns & Options",
            slug: "html/form/dropdown",
          },
        ],
      },
      {
        label: "Semantic HTML",
        items: [
          {
            label: "Semantic HTML Introduction",
            slug: "html/semantic/intro",
          },
          {
            label: "Benefits of Semantic HTML",
            slug: "html/semantic/benefits",
          },
        ],
      },
      {
        label: "HTML Attributes & Best Practices",
        items: [
          {
            label: "Attributes",
            slug: "html/attributes/intro",
          },
          {
            label: "HTML Best Practices",
            slug: "html/attributes/best-practices",
          },
        ],
      },
      {
        label: "HTML 5 Features",
        items: [
          {
            label: "New Input Types",
            slug: "html/html5/input",
          },
          {
            label: "Other Elements",
            slug: "html/html5/other",
          },
        ],
      },
      {
        label: "Putting It All Together",
        items: [
          {
            label: "Structure of a Webpage",
            slug: "html/together/structure",
          },
        ],
      },
      {
        label: "Next Steps",
        items: [
          {
            label: "Next Steps",
            slug: "html/next/steps",
          },
        ],
      },
    ],
  },
  {
    label: "CSS",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "What is CSS?",
            slug: "css/introduction/welcome",
          },
          {
            label: "Selectors",
            slug: "css/introduction/selectors",
          },
          {
            label: "Combinators",
            slug: "css/introduction/combinators",
          },
          {
            label: "Specificity & Cascade",
            slug: "css/introduction/specificity",
          },
        ],
      },

      {
        label: "Visuals",
        items: [
          {
            label: "Colors & Backgrounds",
            slug: "css/visuals/colors",
          },
          {
            label: "Fonts & Text",
            slug: "css/visuals/fonts",
          },
        ],
      },
      {
        label: "Box Model",
        items: [
          {
            label: "The Box Model",
            slug: "css/box-model/box-model",
          },
          {
            label: "Margin & Padding",
            slug: "css/box-model/spacing",
          },
          {
            label: "Borders",
            slug: "css/box-model/borders",
          },
        ],
      },
      {
        label: "Layout",
        items: [
          {
            label: "Display Property",
            slug: "css/layout/display",
          },
          {
            label: "Flexbox",
            slug: "css/layout/flexbox",
          },
          {
            label: "CSS Grid",
            slug: "css/layout/grid",
          },
        ],
      },
      {
        label: "Responsive Design",
        items: [
          {
            label: "Media Queries",
            slug: "css/responsive/media-queries",
          },
        ],
      },
      {
        label: "Positioning",
        items: [
          {
            label: "Position Property",
            slug: "css/positioning/position",
          },
          {
            label: "Z-Index",
            slug: "css/positioning/z-index",
          },
        ],
      },
      {
        label: "Effects",
        items: [
          {
            label: "Shadows",
            slug: "css/effects/shadows",
          },
          {
            label: "Gradients",
            slug: "css/effects/gradients",
          },
        ],
      },
      {
        label: "Interactivity",
        items: [
          {
            label: "Transitions",
            slug: "css/interactivity/transitions",
          },
          {
            label: "Transforms",
            slug: "css/interactivity/transforms",
          },
          {
            label: "Animations",
            slug: "css/interactivity/animations",
          },
        ],
      },
      {
        label: "Advanced Selectors",
        items: [
          {
            label: "Pseudo-classes",
            slug: "css/advanced-selectors/pseudo-classes",
          },
          {
            label: "Pseudo-elements",
            slug: "css/advanced-selectors/pseudo-elements",
          },
        ],
      },
      {
        label: "Modern Practices",
        items: [
          {
            label: "CSS Variables",
            slug: "css/modern-practices/variables",
          },
          {
            label: "CSS Units",
            slug: "css/modern-practices/units",
          },
        ],
      },
      {
        label: "Next Steps",
        items: [
          {
            label: "What is Next?",
            slug: "css/next/steps",
          },
        ],
      },
    ],
  },
  {
    label: "Advanced CSS",
    items: [
      {
        label: "Introduction",
        items: [
          {
            label: "Welcome",
            slug: "advanced-css/introduction/welcome",
          },
        ],
      },
      {
        label: "Core Logic & Functions",
        items: [
          {
            label: "Logic & Functions",
            slug: "advanced-css/core-logic/functions",
          },
        ],
      },
      {
        label: "Layout & Sizing",
        items: [
          {
            label: "Field Sizing",
            slug: "advanced-css/layout-sizing/field-sizing",
          },
          {
            label: "Interpolate Size",
            slug: "advanced-css/layout-sizing/interpolate-size",
          },
          {
            label: "Container Queries",
            slug: "advanced-css/layout-sizing/container-queries",
          },
          {
            label: "Anchor Positioning",
            slug: "advanced-css/layout-sizing/anchor-positioning",
          },
        ],
      },
      {
        label: "Visuals & UI Components",
        items: [
          {
            label: "Custom Select",
            slug: "advanced-css/visuals-ui/custom-select",
          },
          {
            label: "Corner Shape",
            slug: "advanced-css/visuals-ui/corner-shape",
          },
          {
            label: "Scroll Markers",
            slug: "advanced-css/visuals-ui/scroll-markers",
          },
          {
            label: "View Transitions",
            slug: "advanced-css/visuals-ui/view-transitions",
          },
        ],
      },

      {
        label: "Developer Ergonomics",
        items: [
          {
            label: "@property",
            slug: "advanced-css/ergonomics/at-property",
          },
          {
            label: "Cascade Layers",
            slug: "advanced-css/ergonomics/cascade-layers",
          },
          {
            label: "Enhanced attr()",
            slug: "advanced-css/ergonomics/attr-function",
          },
        ],
      },
    ],
  },
  {
    label: "JavaScript",
    items: [
      {
        label: "Introduction & Setup",
        items: [
          {
            label: "What This Course Covers",
            slug: "javascript/introduction/intro",
          },
          {
            label: "Tools & Environment Setup",
            slug: "javascript/introduction/setup",
          },
        ],
      },
      {
        label: "Fundamentals",
        items: [
          {
            label: "What Is JavaScript?",
            slug: "javascript/fundamentals/what-is-js",
          },
          {
            label: "Variables & Data Types",
            slug: "javascript/fundamentals/variables",
          },
          {
            label: "Operators",
            slug: "javascript/fundamentals/operators",
          },
          {
            label: "Strings & Numbers",
            slug: "javascript/fundamentals/strings-numbers",
          },
          {
            label: "Interactive Section",
            slug: "javascript/fundamentals/interactive",
          },
        ],
      },
      {
        label: "Control Flow",
        items: [
          {
            label: "Conditional Statements",
            slug: "javascript/control-flow/conditionals",
          },
          {
            label: "Switch Statements",
            slug: "javascript/control-flow/switch",
          },
          {
            label: "Loops",
            slug: "javascript/control-flow/loops",
          },
          {
            label: "Interactive Section",
            slug: "javascript/control-flow/interactive",
          },
        ],
      },
      {
        label: "Arrays & Objects",
        items: [
          {
            label: "Arrays",
            slug: "javascript/arrays-objects/arrays",
          },
          {
            label: "Objects",
            slug: "javascript/arrays-objects/objects",
          },
          {
            label: "Arrays of Objects",
            slug: "javascript/arrays-objects/arrays-of-objects",
          },
          {
            label: "Interactive Section",
            slug: "javascript/arrays-objects/interactive",
          },
        ],
      },
      {
        label: "Functions",
        items: [
          {
            label: "What Are Functions?",
            slug: "javascript/functions/intro",
          },
          {
            label: "Parameters & Return Values",
            slug: "javascript/functions/parameters",
          },
          {
            label: "Arrow Functions",
            slug: "javascript/functions/arrow-functions",
          },
          {
            label: "Interactive Section",
            slug: "javascript/functions/interactive",
          },
        ],
      },
      {
        label: "Introduction to the DOM",
        items: [
          {
            label: "What Is the DOM?",
            slug: "javascript/dom-intro/what-is-dom",
          },
          {
            label: "Selecting Elements",
            slug: "javascript/dom-intro/selecting",
          },
          {
            label: "Interactive Section",
            slug: "javascript/dom-intro/interactive",
          },
        ],
      },
      {
        label: "DOM Manipulation Basics",
        items: [
          {
            label: "Changing Content",
            slug: "javascript/dom-manipulation/content",
          },
          {
            label: "Changing Styles",
            slug: "javascript/dom-manipulation/styles",
          },
          {
            label: "Working with Attributes",
            slug: "javascript/dom-manipulation/attributes",
          },
          {
            label: "Interactive Section",
            slug: "javascript/dom-manipulation/interactive",
          },
        ],
      },
      {
        label: "Events & Event Handling",
        items: [
          {
            label: "What Are Events?",
            slug: "javascript/events/intro",
          },
          {
            label: "Event Listeners",
            slug: "javascript/events/listeners",
          },
          {
            label: "Event Flow",
            slug: "javascript/events/flow",
          },
          {
            label: "Interactive Section",
            slug: "javascript/events/interactive",
          },
        ],
      },
      {
        label: "DOM Projects (Hands-On)",
        items: [
          {
            label: "Project 1: Interactive Counter",
            slug: "javascript/projects/counter",
          },
          {
            label: "Project 2: To-Do List",
            slug: "javascript/projects/todo-list",
          },
          {
            label: "Project 3: Theme Switcher",
            slug: "javascript/projects/theme-switcher",
          },
        ],
      },
      {
        label: "Best Practices & Next Steps",
        items: [
          {
            label: "Writing Clean JavaScript",
            slug: "javascript/best-practices/clean-code",
          },
          {
            label: "Debugging Basics",
            slug: "javascript/best-practices/debugging",
          },
          {
            label: "What to Learn Next",
            slug: "javascript/best-practices/next-steps",
          },
        ],
      },
    ],
  },
  {
    label: "n8n Workflow Automation",
    items: [
      {
        label: "EP0. Workflow vs AI Agent",
        slug: "n8n-course/introduction/workflow-vs-agent",
      },
      {
        label: "EP1. n8n မိတ်ဆက်နှင့် Setup",
        slug: "n8n-course/introduction/what-is-n8n",
      },
      {
        label: "EP2. Nodes, Triggers & Credentials",
        slug: "n8n-course/core-concepts/understanding-nodes",
      },
      {
        label: "EP3. ပထမဆုံး AI Chatbot Workflow",
        slug: "n8n-course/first-workflow/hello-world-workflow",
      },
      {
        label: "EP4. Data Transformation",
        slug: "n8n-course/first-workflow/data-transformation",
      },
      {
        label: "EP5. Telegram & API Automation",
        slug: "n8n-course/real-world/email-notifications",
      },
      {
        label: "EP6. Error Handling & Sub-Workflows",
        items: [
          {
            label: "Error Handling",
            slug: "n8n-course/advanced/error-handling",
          },
          {
            label: "Sub-Workflows နှင့် Reusability",
            slug: "n8n-course/advanced/sub-workflows",
          },
        ],
      },
      {
        label: "EP7. Loop နှင့် Batch Processing",
        slug: "n8n-course/loop-batch/loop-over-items",
      },
      {
        label: "EP8. AI Nodes & AI Agent (Hybrid)",
        items: [
          {
            label: "AI Nodes မိတ်ဆက်",
            slug: "n8n-course/ai-workflow/ai-nodes-intro",
          },
          {
            label: "AI Agent & Hybrid Workflow",
            slug: "n8n-course/ai-workflow/ai-agent-workflow",
          },
        ],
      },
      {
        label: "EP9. Database Operations",
        slug: "n8n-course/database/database-operations",
      },
      {
        label: "EP10. Production Self-Hosting",
        slug: "n8n-course/production/self-hosting",
      },
      {
        label: "EP11. Capstone E-Commerce System",
        slug: "n8n-course/final-project/ecommerce-automation",
      },
      {
        label: "EP12. Messenger Auto-Reply AI Bot",
        slug: "n8n-course/special/facebook-messenger-bot",
      },
      {
        label: "Deep Dives (နောက်ထပ် လေ့လာရန်)",
        items: [
          {
            label: "n8n ထည့်သွင်းခြင်းနှင့် Setup",
            slug: "n8n-course/introduction/installation-setup",
          },
          {
            label: "Triggers နဲ့ Events",
            slug: "n8n-course/core-concepts/triggers-and-events",
          },
          {
            label: "Credentials နဲ့ Security",
            slug: "n8n-course/core-concepts/credentials-security",
          },
          {
            label: "HTTP Request နဲ့ Webhook",
            slug: "n8n-course/first-workflow/http-request-webhook",
          },
          {
            label: "API Integration လက်တွေ့",
            slug: "n8n-course/real-world/connecting-apis",
          },
        ],
      },
    ],
  },
  {
    label: "Docker & Containerization",
    items: [
      {
        label: "1. မိတ်ဆက်နှင့် Concept",
        slug: "docker/introduction/what-is-docker",
      },
      {
        label: "2. Containers & Images CLI",
        slug: "docker/core-concepts/containers-images",
      },
      {
        label: "3. Dockerfile တည်ဆောက်ခြင်း",
        slug: "docker/dockerfile/building-images",
      },
      {
        label: "4. Docker Compose Multi-Container",
        slug: "docker/docker-compose/multi-container",
      },
      {
        label: "5. Production Best Practices & Security",
        slug: "docker/production/best-practices",
      },
      {
        label: "6. Docker Networking & Isolation",
        slug: "docker/networking/docker-networking",
      },
      {
        label: "7. Multi-stage Builds & Image Optimization",
        slug: "docker/dockerfile/multi-stage-builds",
      },
      {
        label: "8. Container Debugging, Logs & Healthchecks",
        slug: "docker/debugging/logs-exec-healthchecks",
      },
    ],
  },
  {
    label: "Next.js Full-Stack Framework",
    items: [
      {
        label: "1. Next.js မိတ်ဆက်",
        slug: "nextjs/introduction/what-is-nextjs",
      },
      {
        label: "2. App Router & File-System Routing",
        slug: "nextjs/routing/app-router",
      },
      {
        label: "3. React Server Components & Data Fetching",
        slug: "nextjs/data-fetching/server-components",
      },
      {
        label: "4. Server Actions & Form Mutations",
        slug: "nextjs/server-actions/mutations",
      },
      {
        label: "5. Vercel Deployment, Env & SEO",
        slug: "nextjs/deployment/vercel-deployment",
      },
      {
        label: "6. Route Handlers (API) & Middleware",
        slug: "nextjs/api/route-handlers-middleware",
      },
      {
        label: "7. Caching & On-Demand Revalidation",
        slug: "nextjs/caching/caching-revalidation",
      },
      {
        label: "8. Auth Patterns, Loading & Error UI",
        slug: "nextjs/security/auth-error-handling",
      },
    ],
  },
  {
    label: "Linux & Cloud DevOps",
    items: [
      {
        label: "မိတ်ဆက် (Course Overview)",
        slug: "linux-devops",
      },
      {
        label: "1. Linux CLI အခြေခံ",
        items: [
          {
            label: "1. Navigation & File System",
            slug: "linux-devops/01-cli-basics/01-navigation-and-files",
          },
          {
            label: "2. Permissions & Users Management",
            slug: "linux-devops/01-cli-basics/02-permissions-and-users",
          },
        ],
      },
      {
        label: "2. System Management",
        items: [
          {
            label: "1. APT Package Manager",
            slug: "linux-devops/02-system-management/01-package-management",
          },
          {
            label: "2. Processes & Systemd Services",
            slug: "linux-devops/02-system-management/02-processes-and-services",
          },
        ],
      },
      {
        label: "3. Server Security & Hardening",
        items: [
          {
            label: "1. SSH Keys & Access Hardening",
            slug: "linux-devops/03-server-security/01-ssh-keys-and-access",
          },
          {
            label: "2. UFW Firewall & Fail2ban",
            slug: "linux-devops/03-server-security/02-firewall-and-hardening",
          },
        ],
      },
      {
        label: "4. Nginx Web Server & SSL",
        items: [
          {
            label: "1. Nginx Fundamentals & Static Hosting",
            slug: "linux-devops/04-nginx-reverse-proxy/01-nginx-fundamentals",
          },
          {
            label: "2. Reverse Proxy & Let's Encrypt SSL",
            slug: "linux-devops/04-nginx-reverse-proxy/02-reverse-proxy-and-ssl",
          },
        ],
      },
      {
        label: "5. CI/CD Pipeline Automation",
        items: [
          {
            label: "1. GitHub Actions CI Basics",
            slug: "linux-devops/05-cicd-automation/01-github-actions-basics",
          },
          {
            label: "2. Automated VPS Deployment",
            slug: "linux-devops/05-cicd-automation/02-automated-vps-deployment",
          },
        ],
      },
    ],
  },
  {
    label: "Python Data Science & Scraping",
    items: [
      {
        label: "မိတ်ဆက် (Course Overview)",
        slug: "python-datascience",
      },
      {
        label: "1. Data Foundations (NumPy & Pandas)",
        items: [
          {
            label: "1. Environment & NumPy Arrays",
            slug: "python-datascience/01-foundations/01-environment-and-numpy",
          },
          {
            label: "2. Pandas DataFrames & GroupBy",
            slug: "python-datascience/01-foundations/02-pandas-dataframes",
          },
          {
            label: "3. Data Cleaning & Type Prep",
            slug: "python-datascience/01-foundations/03-data-cleaning",
          },
        ],
      },
      {
        label: "2. Data Visualization",
        items: [
          {
            label: "1. Matplotlib & Seaborn Charts",
            slug: "python-datascience/02-visualization/01-matplotlib-seaborn",
          },
        ],
      },
      {
        label: "3. Web Scraping Mastery",
        items: [
          {
            label: "1. Requests, Headers & Ethics",
            slug: "python-datascience/03-web-scraping/01-requests-and-ethics",
          },
          {
            label: "2. BeautifulSoup Parsing & CSV",
            slug: "python-datascience/03-web-scraping/02-beautifulsoup-parsing",
          },
          {
            label: "3. Pagination & Hidden JSON APIs",
            slug: "python-datascience/03-web-scraping/03-pagination-and-apis",
          },
        ],
      },
      {
        label: "4. Headless Browser Automation",
        items: [
          {
            label: "1. Playwright Basics & SPAs",
            slug: "python-datascience/04-browser-automation/01-playwright-basics",
          },
          {
            label: "2. Forms, Auth State & Cron Jobs",
            slug: "python-datascience/04-browser-automation/02-forms-auth-automation",
          },
        ],
      },
      {
        label: "5. Capstone Project",
        items: [
          {
            label: "1. Price Tracker & Telegram Bot",
            slug: "python-datascience/05-capstone/01-price-tracker-telegram-bot",
          },
        ],
      },
    ],
  },
  {
    label: "Modern AI Agents & LLM Engineering",
    items: [
      {
        label: "မိတ်ဆက် (Course Overview)",
        slug: "ai-agents",
      },
      {
        label: "1. LLM API Foundations",
        items: [
          {
            label: "1. LLM APIs, Tokens & System Prompts",
            slug: "ai-agents/01-llm-foundations/01-llm-apis-and-tokens",
          },
          {
            label: "2. Structured Outputs & Pydantic",
            slug: "ai-agents/01-llm-foundations/02-structured-outputs",
          },
        ],
      },
      {
        label: "2. Function Calling & Tool Use",
        items: [
          {
            label: "1. Function Calling & DB Tools",
            slug: "ai-agents/02-tool-use/01-function-calling-basics",
          },
          {
            label: "2. Safe ReAct Agent Loop",
            slug: "ai-agents/02-tool-use/02-agent-loop-react",
          },
        ],
      },
      {
        label: "3. Embeddings & Vector Databases",
        items: [
          {
            label: "1. Embeddings & Overlap Chunking",
            slug: "ai-agents/03-embeddings-vector-db/01-embeddings-and-chunking",
          },
          {
            label: "2. ChromaDB, pgvector & Hybrid Search",
            slug: "ai-agents/03-embeddings-vector-db/02-vector-databases",
          },
        ],
      },
      {
        label: "4. Retrieval-Augmented Generation (RAG)",
        items: [
          {
            label: "1. RAG Pipeline & Source Citations",
            slug: "ai-agents/04-rag/01-rag-pipeline-and-citations",
          },
          {
            label: "2. Memory & Standalone Query Rewriting",
            slug: "ai-agents/04-rag/02-rag-memory-and-query-rewriting",
          },
        ],
      },
      {
        label: "5. Multi-Agent & Production Evals",
        items: [
          {
            label: "1. Multi-Agent Orchestration Patterns",
            slug: "ai-agents/05-multi-agent-production/01-multi-agent-orchestration",
          },
          {
            label: "2. Guardrails, Evals & Support Capstone",
            slug: "ai-agents/05-multi-agent-production/02-guardrails-evals-and-capstone",
          },
        ],
      },
    ],
  },
  {
    label: "React + TypeScript Foundations",
    items: [
      {
        label: "မိတ်ဆက် (Course Overview)",
        slug: "react-typescript",
      },
      {
        label: "Vite နှင့် React စတင်ခြင်း",
        slug: "react-typescript/setup",
      },
      {
        label: "Components၊ Props နှင့် Lists",
        slug: "react-typescript/components",
      },
      {
        label: "State နှင့် Events",
        slug: "react-typescript/state",
      },
      {
        label: "Forms၊ Validation နှင့် Accessibility",
        slug: "react-typescript/forms",
      },
      {
        label: "Data Loading နှင့် Browser Storage",
        slug: "react-typescript/data",
      },
      {
        label: "Capstone · အသုံးစရိတ်မှတ်တမ်း app",
        slug: "react-typescript/expense-tracker",
      },
    ],
  },
];
