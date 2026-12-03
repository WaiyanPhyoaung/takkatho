export const roadmaps = [
  {
    id: "fullstack",
    title: "Full-Stack Web Developer Path",
    titleBurmese: "Full-Stack Web Developer လမ်းကြောင်း",
    shortTitle: "ဝက်ဘ်ဆိုက် တည်ဆောက်မယ်",
    project: "ဒေတာသိမ်းနိုင်သော စာရင်းမှတ်တမ်းဝက်ဘ်အက်ပ်တစ်ခု",
    hours: "တစ်ပတ် ၄–၆ နာရီ",
    description: "HTML အခြေခံမှ Modern Full-Stack (Next.js, Node.js) Application များ တည်ဆောက်နိုင်သည်အထိ အဆင့်ဆင့် လေ့လာရန် လမ်းကြောင်း။",
    steps: [
      { step: "01", title: "HTML Fundamentals", slug: "/html/introduction/welcome-to-html", desc: "Web ၏ အခြေခံ အရိုးဆောက်တည်ပုံ", checkpoint: "ဝင်ကြည့်နိုင်သော HTML စာမျက်နှာတစ်ခု ဖန်တီးပါ။" },
      { step: "02", title: "CSS & Modern Styling", slug: "/css/introduction/welcome", desc: "Flexbox, Grid နှင့် Responsive Web Design", checkpoint: "ဖုန်းနှင့် ကွန်ပျူတာ နှစ်မျိုးလုံးတွင် အဆင်ပြေသည့် layout တစ်ခု ပြုလုပ်ပါ။" },
      { step: "03", title: "JavaScript Essentials", slug: "/javascript/introduction/intro", desc: "DOM Manipulation, Events & Async JS", checkpoint: "စာရင်းထဲသို့ item ထည့်နိုင်သော form တစ်ခု တည်ဆောက်ပါ။" },
      { step: "04", title: "TypeScript Mastery", slug: "/typescript/module-1", desc: "Type Safety, Interfaces & Generics", checkpoint: "စာရင်းထဲရှိ item နှင့် update function များအတွက် type များ သတ်မှတ်ပါ။" },
      { step: "05", title: "React + TypeScript Foundations", slug: "/react-typescript", desc: "Components၊ forms နှင့် API data", checkpoint: "အသုံးစရိတ်မှတ်တမ်း mini project ကို ပြီးအောင်ရေးပါ။" },
      { step: "06", title: "Node.js & Backend APIs", slug: "/nodejs/module-1", desc: "REST APIs, Express & Server-side Logic", checkpoint: "ဒေတာဖတ်နိုင်၊ သိမ်းနိုင်သော API endpoint နှစ်ခု ရေးပါ။" },
      { step: "07", title: "Next.js Full-Stack", slug: "/nextjs/introduction/what-is-nextjs", desc: "App Router, RSC, Server Actions & Vercel Deploy", checkpoint: "ဝက်ဘ်အက်ပ်ကို တင်ပြီး စာရင်းတစ်ကြောင်း ထည့်သွင်းစမ်းပါ။" },
    ]
  },
  {
    id: "ai-automation",
    title: "AI & Business Automation Path",
    titleBurmese: "AI & Business Automation လမ်းကြောင်း",
    shortTitle: "အလုပ်တွေ အလိုအလျောက် လုပ်မယ်",
    project: "နမူနာတောင်းဆိုချက်ကို စာရင်းသွင်းပြီး အသိပေးချက်ပို့သော workflow တစ်ခု",
    hours: "တစ်ပတ် ၄–၆ နာရီ",
    description: "AI Tools, n8n Automation Workflows, Python Scripting နှင့် Docker Containerization တို့ဖြင့် Business Ops များကို အလိုအလျောက် ပြုလုပ်ခြင်း။",
    steps: [
      { step: "01", title: "AI Proficiency & Prompting", slug: "/ai-proficiency/foundations/introduction", desc: "ChatGPT, Claude & AI Workflows မိတ်ဆက်", checkpoint: "ကောင်းမွန်သော prompt တစ်ခု ရေးပြီး အဖြေမှန်ကန်မှုကို စစ်ပါ။" },
      { step: "02", title: "n8n Workflow Automation", slug: "/n8n-course/introduction/workflow-vs-agent", desc: "Telegram Bots, API Integrations & AI Agents", checkpoint: "နမူနာ form တစ်ခုမှ အချက်အလက်ကို spreadsheet ထဲ ထည့်ပါ။" },
      { step: "03", title: "Python Programming", slug: "/python/module-0", desc: "Automation Scripting & Data Handling", checkpoint: "Python ဖြင့် နမူနာ CSV မှ အသုံးစရိတ်စုစုပေါင်း တွက်ပါ။" },
      { step: "04", title: "Python Data Science & Web Scraping", slug: "/python-datascience/01-foundations/01-environment-and-numpy", desc: "Pandas, Matplotlib, BeautifulSoup, Playwright & Alert Bots", checkpoint: "CSV ဖိုင်တစ်ခုကို သန့်စင်ပြီး အကျဉ်းချုပ်တစ်ခု ထုတ်ပါ။" },
      { step: "05", title: "Modern AI Agents & LLM Engineering", slug: "/ai-agents/01-llm-foundations/01-llm-apis-and-tokens", desc: "Structured Outputs, Function Calling, ChromaDB RAG & Multi-Agent Evals", checkpoint: "နမူနာစာရွက်စာတမ်းမှ ကိုးကားချက်ပါသော အဖြေတစ်ခု ထုတ်ပါ။" },
      { step: "06", title: "Docker & Containerization", slug: "/docker/introduction/what-is-docker", desc: "VPS Self-hosting & Multi-container Deployments", checkpoint: "Workflow ကို local Docker container ထဲတွင် လည်ပတ်စမ်းပါ။" },
      { step: "07", title: "Linux & Cloud DevOps", slug: "/linux-devops/01-cli-basics/01-navigation-and-files", desc: "Ubuntu Server, Nginx Reverse Proxy, SSL & GitHub Actions CI/CD", checkpoint: "နမူနာ environment တစ်ခုတွင် deployment ကို အစမှ အဆုံး စမ်းပါ။" },
    ]
  },
  {
    id: "architecture",
    title: "Backend & Systems Architect Path",
    titleBurmese: "Backend & Software Architect လမ်းကြောင်း",
    shortTitle: "Backend နဲ့ Server လေ့လာမယ်",
    project: "Database၊ deployment နှင့် စောင့်ကြည့်မှု ပါဝင်သော API တစ်ခု",
    hours: "တစ်ပတ် ၅–၇ နာရီ",
    description: "Database Design, System Scaling, Web Performance နှင့် Distributed Architecture ရေးဆွဲနိုင်မည့် Senior-level လမ်းကြောင်း။",
    steps: [
      { step: "01", title: "SQL Fundamentals", slug: "/sql-course/introduction/what-is-sql", desc: "Queries, Joins, Aggregations & Database CRUD", checkpoint: "ဇယားနှစ်ခုကို JOIN ဖြင့် ချိတ်ပြီး အစီရင်ခံစာတစ်ခု ထုတ်ပါ။" },
      { step: "02", title: "Relational Database Design", slug: "/relational-database/introduction/welcome-to-database", desc: "Normalization (1NF-5NF) & Primary/Foreign Keys", checkpoint: "စာရင်းသွင်းစနစ်ငယ်တစ်ခုအတွက် schema နှင့် constraints ရေးပါ။" },
      { step: "03", title: "MongoDB (NoSQL)", slug: "/mongodb-course/introduction/what-is-mongodb", desc: "Document Stores, Aggregations & Atlas Cloud", checkpoint: "နမူနာ document များကို သိမ်းပြီး aggregation တစ်ခု စမ်းပါ။" },
      { step: "04", title: "Linux & Server Hardening", slug: "/linux-devops/03-server-security/01-ssh-keys-and-access", desc: "SSH Keys, UFW Firewall & Nginx Reverse Proxy", checkpoint: "စမ်းသပ် server တစ်ခုအတွက် access နှင့် firewall စည်းမျဉ်းများ ဆွဲပါ။" },
      { step: "05", title: "Web Performance Optimization", slug: "/web-performance/introduction/why-web-performance", desc: "Core Web Vitals, Caching, Bundle Optimization", checkpoint: "နမူနာစာမျက်နှာ၏ performance ကို ပြင်ဆင်မှုမတိုင်မီနှင့် ပြီးနောက် တိုင်းပါ။" },
      { step: "06", title: "Software Architecture & Systems", slug: "/software-architecture/foundations/foundations", desc: "Monolith vs Microservices, C4 Model & ADRs", checkpoint: "API architecture diagram တစ်ခုနှင့် ဆုံးဖြတ်ချက်မှတ်တမ်း တစ်ခုရေးပါ။" },
    ]
  }
];
