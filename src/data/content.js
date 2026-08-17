export const profile = {
  name: "Alina Irfan",
  title: "AI Software Engineer & Full-Stack Developer",
  location: "Lahore, Pakistan",
  pitch:
    "I build AI systems that ship: fine-tuned LLMs and RAG pipelines wired into FastAPI backends and React frontends people can actually use.",
  email: "alinairfan962@gmail.com",
  linkedin: "https://linkedin.com/in/alinairfan1",
  github: "https://github.com/alinairfan1",
  resumes: [
    { label: "AI Engineer résumé", href: "https://alinairfan.vercel.app/Alina-Irfan-Resume-AI-Engineer.pdf" },
    { label: "Full-Stack résumé", href: "https://alinairfan.vercel.app/Alina-Irfan-Resume-FullStack.pdf" },
  ],
};

export const navSections = [
  { id: "hero", label: "Home", num: "00" },
  { id: "projects", label: "Projects", num: "01" },
  { id: "experience", label: "Experience", num: "02" },
  { id: "about", label: "About", num: "03" },
  { id: "skills", label: "Skills", num: "04" },
  { id: "education", label: "Education", num: "05" },
  { id: "contact", label: "Contact", num: "06" },
];

export const focusAreas = [
  {
    tag: "AI & LLM",
    title: "AI & LLM engineering",
    detail: "Fine-tuning, retrieval, and prompting: turning a base model into a product feature.",
    stack: ["QLoRA / LoRA", "RAG", "LangChain", "Hugging Face", "Prompt engineering", "NLP"],
  },
  {
    tag: "ML",
    title: "Machine learning",
    detail: "Classical ML where it's the right tool: classification, clustering, and explainability.",
    stack: ["Scikit-Learn", "PyTorch", "Clustering (K-Means)", "Feature engineering", "SHAP", "Pandas / NumPy"],
  },
  {
    tag: "Backend",
    title: "Backend & MLOps",
    detail: "Services that keep models and pipelines running in production, not just in a notebook.",
    stack: ["FastAPI", "Flask", "Celery / Redis", "Docker", "CI/CD", "RunPod", "Render", "Vercel"],
  },
  {
    tag: "Frontend",
    title: "Frontend & product",
    detail: "The interface layer: dashboards, editors, and chat UIs wired to the backend above.",
    stack: ["React.js", "Tailwind CSS", "Vite", "Node.js / Express"],
  },
];

export const projects = [
  {
    tag: "PROJ-01",
    year: "FYP 2026",
    title: "Shopispy",
    subtitle: "AI-powered Shopify competitor intelligence platform",
    problem:
      "Shopify merchants have no visibility into what competitor stores are doing until it's already cost them sales.",
    approach: [
      "Fine-tuned Llama 3.1 8B with QLoRA on a custom dataset and deployed it on RunPod behind a FastAPI + PostgreSQL backend, powering store-specific recommendations in a React dashboard.",
      "Trained Scikit-Learn classifiers for trend-surge detection and competitor “DNA” classification, wrapped in Celery/Redis pipelines that monitor stores and alert merchants on catalog changes.",
    ],
    result: "Turns raw competitor activity into ranked, explainable alerts in near real time.",
    stack: ["Python", "FastAPI", "Scikit-Learn", "QLoRA", "Hugging Face", "PostgreSQL", "Supabase", "Celery/Redis", "React"],
  },
  {
    tag: "PROJ-02",
    year: "2026",
    title: "Redlinr",
    subtitle: "AI-powered document review platform",
    problem:
      "Reviewing a resume, SRS, or business proposal against the right checklist by hand is slow and inconsistent.",
    approach: [
      "Built a document review platform that classifies each upload and checks it against a type-specific checklist, retrieving from the document itself via LangChain + ChromaDB.",
      "Layered on follow-up chat, redline diffs, and server-side .docx export, with generation routed to either Mistral or Claude.",
    ],
    result: "One pipeline that reviews, explains, and rewrites a document, not just scores it.",
    stack: ["React (Vite)", "Tailwind CSS", "FastAPI", "LangChain", "ChromaDB", "Mistral / Claude", "python-docx"],
    images: [
      { src: "/redlinr/01-landing.jpg", alt: "Redlinr marketing landing page" },
      { src: "/redlinr/02-upload.jpg", alt: "Redlinr document upload screen" },
      { src: "/redlinr/03-uploaded.jpg", alt: "Redlinr file uploaded and classified" },
      { src: "/redlinr/04-review.jpg", alt: "Redlinr review findings checklist" },
      { src: "/redlinr/05-chat.jpg", alt: "Redlinr follow-up chat about the document" },
      { src: "/redlinr/06-proof.jpg", alt: "Redlinr final redlined document ready for download" },
    ],
  },
  {
    tag: "PROJ-03",
    year: "2026",
    title: "directLLM",
    subtitle: "Cost-aware LLM routing gateway",
    problem:
      "Teams shipping LLM features default to routing every request to their best, most expensive model, even though most real-world queries are simple enough for a much cheaper one to answer just as well.",
    approach: [
      "Built an OpenAI-compatible routing gateway on FastAPI that scores query difficulty via a heuristic classifier, a scikit-learn model trained on real per-query outcomes, or live LLM scoring, then routes to a cheap or expensive tier and escalates automatically when a cheap response hedges or looks incomplete.",
      "Logged every routing decision (model, reason, cost, latency) to PostgreSQL and validated the approach with a router-benchmark CLI across 30- and 270-query sets sourced from GSM8K, HumanEval, MBPP, RouterBench, and RouteLLM, visualized in a React + Recharts dashboard.",
    ],
    result: "Trained classifier hit 93.3% routing accuracy with 58.7% cost savings on a 270-query Groq benchmark, out-recalling the heuristic 80% to 25% on real cheap-tier errors.",
    stack: ["Python", "FastAPI", "scikit-learn", "PostgreSQL", "SQLAlchemy", "OpenAI/Anthropic/Groq/Mistral SDKs", "React", "Recharts", "Docker"],
  },
  {
    tag: "PROJ-04",
    year: "2025",
    title: "Parallax",
    subtitle: "AI image editor & background remover",
    problem:
      "Fast, layered image editing usually means paying for, and waiting on, a hosted API.",
    approach: [
      "Integrated rembg / U2-Net background removal through a Flask API running on ONNX Runtime for CPU-only inference.",
      "Built a React-Konva canvas frontend for layered, non-destructive editing on top of it.",
    ],
    result: "Background removal and layered editing that runs entirely on CPU, no GPU or paid API.",
    stack: ["React", "Vite", "Tailwind CSS", "React-Konva", "Python", "Flask", "ONNX Runtime", "rembg"],
  },
];

export const experience = {
  role: "Freelance Full-Stack Developer",
  company: "RevoScripts",
  companyUrl: "https://www.revoscripts.com",
  period: "Nov 2025 - Mar 2026",
  summary:
    "Built and shipped two Discord bots and two FiveM scripts for RevoScripts' 200+ member game-scripting community. React and Lua on the product side, Node.js on the community-ops side.",
  impact: [
    { value: 300, decimals: 0, suffix: "+", label: "Tickets resolved" },
    { value: 40, decimals: 0, suffix: "+", label: "UI Kit sales" },
    { value: 200, decimals: 0, suffix: "+", label: "Live servers" },
  ],
  work: [
    {
      tag: "01",
      type: "Discord Bot",
      title: "Ticket Support Bot",
      bullets: [
        "Built a category-routed support desk in Discord.js with staff-side lifecycle controls: claim, escalate, close.",
        "Resolved 300+ tickets for the community since launch.",
      ],
      stack: ["Node.js", "Discord.js"],
    },
    {
      tag: "02",
      type: "Discord Bot",
      title: "Review Bot",
      bullets: [
        "Built a slash-command flow that posts verified product reviews straight to a public storefront channel.",
        "Replaced manual copy-paste posting with a self-serve flow the team runs without dev involvement.",
      ],
      stack: ["Node.js", "Discord.js"],
    },
    {
      tag: "03",
      type: "FiveM Script",
      title: "Revo UI Kit",
      bullets: [
        "Designed and built a React-based UI reskin for FiveM's NUI layer, shipped as a live storefront product.",
        "Sold 40+ licenses since launch.",
      ],
      stack: ["React", "Lua"],
    },
    {
      tag: "04",
      type: "FiveM Script",
      title: "Revo Backup",
      bullets: [
        "Built scheduled database backups with configurable retention limits and one-command restore points.",
        "Runs unattended, so servers recover their own data without a developer stepping in.",
      ],
      stack: ["Lua"],
    },
  ],
};

export const skillGroups = [
  {
    label: "AI & LLM engineering",
    items: ["LLM fine-tuning (QLoRA, LoRA)", "RAG", "LangChain", "Hugging Face Transformers", "Prompt engineering", "NLP"],
  },
  {
    label: "Machine learning",
    items: ["Scikit-Learn", "PyTorch", "Supervised learning", "Classification", "Clustering (K-Means)", "KNN", "Feature engineering", "SHAP", "Pandas", "NumPy"],
  },
  {
    label: "Backend & MLOps",
    items: ["FastAPI", "Flask", "REST APIs", "Celery", "Redis", "Docker", "CI/CD", "RunPod (GPU training)", "Render", "Vercel", "Git / GitHub"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "Supabase", "ChromaDB (vector store)"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Vite"],
  },
  {
    label: "Languages",
    items: ["Python", "JavaScript", "SQL"],
  },
];

export const education = [
  {
    period: "2022-2026",
    title: "BS Computer Science",
    org: "University of Central Punjab (UCP), Lahore",
    detail: "CGPA 3.77 / 4.00",
  },
  {
    period: "2021-2022",
    title: "FSc Pre-Engineering",
    org: "Punjab Group of Colleges, Lahore",
    detail: "993 / 1100.",
  },
  {
    period: "2019-2020",
    title: "Matriculation",
    org: "",
    detail: "Grade A+ (1030 / 1100).",
  },
];
