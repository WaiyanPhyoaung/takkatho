export const roadmaps = [
  {
    id: "fullstack",
    title: "Full-Stack Web Developer Path",
    titleBurmese: "Full-Stack Web Developer လမ်းကြောင်း",
    shortTitle: "Website တည်ဆောက်မယ်",
    project: "ဒေတာသိမ်းလို့ရတဲ့ စာရင်းမှတ်တမ်း web app တစ်ခု",
    hours: "တစ်ပတ် ၄–၆ နာရီ",
    description: "HTML အခြေခံကနေ Modern Full-Stack (Next.js, Node.js) Application တွေ တည်ဆောက်နိုင်တဲ့အထိ အဆင့်ဆင့် လေ့လာရမယ့် လမ်းကြောင်း။",
    steps: [
      { step: "01", title: "HTML Fundamentals", slug: "/html/introduction/welcome-to-html", desc: "Web ရဲ့ အခြေခံ အရိုးတည်ဆောက်ပုံ", checkpoint: "Browser မှာ ဖွင့်ကြည့်လို့ရတဲ့ HTML page တစ်ခု ဖန်တီးကြည့်ပါ။" },
      { step: "02", title: "CSS & Modern Styling", slug: "/css/introduction/welcome", desc: "Flexbox, Grid နဲ့ Responsive Web Design", checkpoint: "ဖုန်းနဲ့ Computer နှစ်မျိုးလုံးမှာ ကြည့်ရအဆင်ပြေတဲ့ layout တစ်ခု ဆွဲကြည့်ပါ။" },
      { step: "03", title: "JavaScript Essentials", slug: "/javascript/introduction/intro", desc: "DOM Manipulation, Events & Async JS", checkpoint: "စာရင်းထဲကို item ထည့်လို့ရတဲ့ interactive form တစ်ခု ရေးကြည့်ပါ။" },
      { step: "04", title: "TypeScript Mastery", slug: "/typescript/module-1", desc: "Type Safety, Interfaces & Generics", checkpoint: "စာရင်းထဲက item နဲ့ update function တွေအတွက် TypeScript types တွေ သတ်မှတ်ကြည့်ပါ။" },
      { step: "05", title: "React + TypeScript Foundations", slug: "/react-typescript", desc: "Components၊ Forms နဲ့ API Data", checkpoint: "အသုံးစရိတ်မှတ်တမ်း mini project ကို အစအဆုံး ပြီးအောင်ရေးပါ။" },
      { step: "06", title: "Node.js & Backend APIs", slug: "/nodejs/module-1", desc: "REST APIs, Express & Server-side Logic", checkpoint: "Data ဖတ်နိုင်၊ သိမ်းနိုင်တဲ့ API endpoint နှစ်ခု ရေးကြည့်ပါ။" },
      { step: "07", title: "Next.js Full-Stack", slug: "/nextjs/introduction/what-is-nextjs", desc: "App Router, RSC, Server Actions & Vercel Deploy", checkpoint: "Web app ကို deploy တင်ပြီး စာရင်းတစ်ကြောင်း ထည့်စမ်းကြည့်ပါ။" },
    ]
  },
  {
    id: "ai-automation",
    title: "AI & Business Automation Path",
    titleBurmese: "AI & Business Automation လမ်းကြောင်း",
    shortTitle: "အလုပ်တွေ အလိုအလျောက် လုပ်မယ်",
    project: "နမူနာ တောင်းဆိုချက်ကို စာရင်းသွင်းပြီး notification ပို့ပေးတဲ့ workflow တစ်ခု",
    hours: "တစ်ပတ် ၄–၆ နာရီ",
    description: "AI Tools, n8n Automation Workflows, Python Scripting နဲ့ Docker Containerization တို့ကို သုံးပြီး Business လုပ်ငန်းစဉ်တွေကို အလိုအလျောက် လုပ်ဆောင်နည်း။",
    steps: [
      { step: "01", title: "AI Proficiency & Prompting", slug: "/ai-proficiency/foundations/introduction", desc: "ChatGPT, Claude & AI Workflows မိတ်ဆက်", checkpoint: "ကောင်းမွန်တဲ့ prompt တစ်ခု ရေးပြီး ထွက်လာတဲ့ အဖြေ မှန်မမှန် စစ်ဆေးကြည့်ပါ။" },
      { step: "02", title: "n8n Workflow Automation", slug: "/n8n-course/introduction/workflow-vs-agent", desc: "Telegram Bots, API Integrations & AI Agents", checkpoint: "နမူနာ form တစ်ခုကနေ ဝင်လာတဲ့ data ကို spreadsheet ထဲ ထည့်ကြည့်ပါ။" },
      { step: "03", title: "Python Programming", slug: "/python/module-0", desc: "Automation Scripting & Data Handling", checkpoint: "Python သုံးပြီး နမူနာ CSV File ထဲက အသုံးစရိတ် စုစုပေါင်းကို တွက်ထုတ်ကြည့်ပါ။" },
      { step: "04", title: "Python Data Science & Web Scraping", slug: "/python-datascience/01-foundations/01-environment-and-numpy", desc: "Pandas, Matplotlib, BeautifulSoup, Playwright & Alert Bots", checkpoint: "CSV File တစ်ခုကို သန့်စင် (clean) ပြီး အကျဉ်းချုပ် report ထုတ်ကြည့်ပါ။" },
      { step: "05", title: "Modern AI Agents & LLM Engineering", slug: "/ai-agents/01-llm-foundations/01-llm-apis-and-tokens", desc: "Structured Outputs, Function Calling, ChromaDB RAG & Multi-Agent Evals", checkpoint: "နမူနာ စာရွက်စာတမ်းထဲကနေ source ကိုးကားချက်ပါတဲ့ အဖြေတစ်ခု ထုတ်ကြည့်ပါ။" },
      { step: "06", title: "Docker & Containerization", slug: "/docker/introduction/what-is-docker", desc: "VPS Self-hosting & Multi-container Deployments", checkpoint: "Workflow ကို local Docker container ထဲမှာ Run စမ်းကြည့်ပါ။" },
      { step: "07", title: "Linux & Cloud DevOps", slug: "/linux-devops/01-cli-basics/01-navigation-and-files", desc: "Ubuntu Server, Nginx Reverse Proxy, SSL & GitHub Actions CI/CD", checkpoint: "စမ်းသပ် environment တစ်ခုမှာ deployment ကို အစအဆုံး လက်တွေ့ စမ်းကြည့်ပါ။" },
    ]
  },
  {
    id: "architecture",
    title: "Backend & Systems Architect Path",
    titleBurmese: "Backend & Software Architect လမ်းကြောင်း",
    shortTitle: "Backend နဲ့ Server လေ့လာမယ်",
    project: "Database၊ deployment နဲ့ monitoring ပါဝင်တဲ့ API တစ်ခု",
    hours: "တစ်ပတ် ၅–၇ နာရီ",
    description: "Database Design, System Scaling, Web Performance နဲ့ Distributed Architecture တွေကို စနစ်တကျ ရေးဆွဲနိုင်မယ့် Senior-level လမ်းကြောင်း။",
    steps: [
      { step: "01", title: "SQL Fundamentals", slug: "/sql-course/introduction/what-is-sql", desc: "Queries, Joins, Aggregations & Database CRUD", checkpoint: "Table နှစ်ခုကို JOIN နဲ့ ချိတ်ပြီး report တစ်ခု ထုတ်ကြည့်ပါ။" },
      { step: "02", title: "Relational Database Design", slug: "/relational-database/introduction/welcome-to-database", desc: "Normalization (1NF-5NF) & Primary/Foreign Keys", checkpoint: "စာရင်းသွင်းစနစ် အသေးစားတစ်ခုအတွက် database schema နဲ့ constraints တွေ ရေးဆွဲကြည့်ပါ။" },
      { step: "03", title: "MongoDB (NoSQL)", slug: "/mongodb-course/introduction/what-is-mongodb", desc: "Document Stores, Aggregations & Atlas Cloud", checkpoint: "နမူနာ document တွေ သိမ်းပြီး aggregation query တစ်ခု စမ်းကြည့်ပါ။" },
      { step: "04", title: "Linux & Server Hardening", slug: "/linux-devops/03-server-security/01-ssh-keys-and-access", desc: "SSH Keys, UFW Firewall & Nginx Reverse Proxy", checkpoint: "စမ်းသပ် server တစ်ခုအတွက် SSH access နဲ့ firewall စည်းမျဉ်းတွေ ချမှတ်ကြည့်ပါ။" },
      { step: "05", title: "Web Performance Optimization", slug: "/web-performance/introduction/why-web-performance", desc: "Core Web Vitals, Caching, Bundle Optimization", checkpoint: "နမူနာ web page ရဲ့ performance ကို မပြင်ခင်နဲ့ ပြင်ပြီးနောက် နှိုင်းယှဉ် တိုင်းတာကြည့်ပါ။" },
      { step: "06", title: "Software Architecture & Systems", slug: "/software-architecture/foundations/foundations", desc: "Monolith vs Microservices, C4 Model & ADRs", checkpoint: "API architecture diagram တစ်ခုနဲ့ ADR (ဆုံးဖြတ်ချက်မှတ်တမ်း) တစ်ခု ရေးကြည့်ပါ။" },
    ]
  }
];
