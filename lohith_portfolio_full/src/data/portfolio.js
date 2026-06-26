// Central content for Lohith's portfolio
export const PROFILE = {
  name: "Lohith Sai Vishnu Bhogadula",
  shortName: "Lohith Bhogadula",
  title: "AI & Machine Learning Engineer",
  roles: [
    "Generative AI Developer",
    "Agentic AI Specialist",
    "LLM & RAG Engineer",
  ],
  tagline:
    "AI & Machine Learning Engineer | Generative AI Developer | Agentic AI Specialist",
  intro:
    "AI and Machine Learning Engineer with 5+ years of experience building intelligent, scalable solutions using Generative AI, Large Language Models, Machine Learning, and Cloud AI technologies. Specialized in designing Agentic AI systems, Retrieval-Augmented Generation pipelines, enterprise AI assistants, and production-ready AI applications.",
  email: "lohitsaisvishnu@gmail.com",
  phone: "+1 (520) 273-0592",
  location: "Liberty Hill, TX, USA",
  linkedin:
    "https://www.linkedin.com/in/lohith-sai-vishnu-bhogadula-4b082a245/",
  github: "#",
  heroImage:
    "https://customer-assets.emergentagent.com/job_agentic-ai-portfolio-1/artifacts/z8blkr1i_WhatsApp%20Image%202026-05-20%20at%205.15.32%20PM.jpeg",
  resumeUrl:
    "https://customer-assets.emergentagent.com/job_agentic-ai-portfolio-1/artifacts/3sb4lj7o_Lohith_Resume.docx",
  neuralBg:
    "https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MHx8fHwxNzgxNzE2MzY0fDA&ixlib=rb-4.1.0&q=85",
};

export const HERO_BADGES = [
  "GPT-4o",
  "LangChain",
  "LangGraph",
  "RAG",
  "MCP",
  "AWS",
  "Azure",
  "Kubernetes",
];

export const STATS = [
  { value: "5+", label: "Years in AI / ML" },
  { value: "3+", label: "Years in Generative AI" },
  { value: "~92%", label: "RAG Response Accuracy" },
  { value: "15+", label: "Production AI Systems" },
];

export const ABOUT_HIGHLIGHTS = [
  "5+ years AI/ML experience",
  "Enterprise AI solution development",
  "Production-grade AI systems",
  "Cloud-native AI architecture",
  "LLM application engineering",
  "AI automation workflows",
];

export const JOURNEY = [
  { label: "Machine Learning", icon: "BrainCircuit" },
  { label: "Deep Learning", icon: "Network" },
  { label: "NLP", icon: "MessagesSquare" },
  { label: "Generative AI", icon: "Sparkles" },
  { label: "Agentic AI", icon: "Bot" },
  { label: "Enterprise AI Systems", icon: "Building2" },
];

export const EDUCATION = [
  {
    degree: "M.S. Information Technology Management",
    school: "St. Francis College",
    period: "Aug 2024 – Expected May 2026",
    detail:
      "Advanced studies in IT strategy, data systems, and enterprise technology management.",
    tags: ["IT Strategy", "Data Systems", "AI Management"],
  },
  {
    degree: "B.Tech, Electronics & Instrumentation Engineering",
    school: "Engineering College",
    period: "Graduated 2022",
    detail:
      "Foundation in control systems, instrumentation, automation, and applied electronics.",
    tags: ["Control Systems", "Automation", "Instrumentation"],
  },
];

export const EXPERIENCE = [
  {
    role: "Gen AI Developer / AI & ML Engineer",
    company: "US Bank",
    period: "July 2024 – Present",
    points: [
      "Designed Agentic AI systems using LangChain and LangGraph with dynamic tool calling and stateful memory.",
      "Built autonomous workflows taking LLM agents from POC to production.",
      "Developed AI assistants using GPT-4o, Gemini 2.5 Flash, and Claude with FastAPI + structured prompts.",
      "Created RAG systems using OpenSearch and Azure Cognitive Search, improving response accuracy by 35%.",
      "Built multimodal AI pipelines processing documents, PDFs, and images with OCR + metadata extraction.",
      "Implemented MCP-based workflows orchestrating automated security scanning (SAST, dependency, secrets).",
      "Developed MLOps pipelines using Azure DevOps, MLflow, Prometheus, and Grafana.",
    ],
    stack: ["GPT-4o", "LangChain", "LangGraph", "RAG", "MCP", "OpenSearch", "Azure", "Kubernetes"],
  },
  {
    role: "Research Engineer",
    company: "St. Francis College",
    period: "August 2022 – May 2024",
    points: [
      "Built ML pipelines using Python, PySpark, TensorFlow, and XGBoost for predictive modeling and forecasting.",
      "Developed NLP applications using BERT, RoBERTa, and spaCy for entity extraction and classification.",
      "Implemented predictive analytics and forecasting solutions in production.",
      "Built AI microservices using FastAPI, Docker, and Kubernetes (AKS/EKS).",
      "Applied MLOps practices for model lifecycle management and governance.",
    ],
    stack: ["Python", "PySpark", "TensorFlow", "XGBoost", "BERT", "FastAPI", "Docker", "MLflow"],
  },
  {
    role: "Graduate Engineer Trainee",
    company: "MEIL",
    period: "November 2021 – June 2022",
    points: [
      "Worked with industrial automation systems across land and workover rigs.",
      "Supported PLC, SCADA, Siemens, and ABB control systems.",
      "Performed testing, validation, and engineering documentation.",
      "Supported large-scale automation projects from assembly to dispatch.",
    ],
    stack: ["PLC", "SCADA", "Siemens", "ABB", "QA/QC"],
  },
];

export const SKILLS = [
  {
    category: "Programming",
    icon: "Code2",
    items: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 88 },
      { name: "Bash", level: 78 },
      { name: "JavaScript", level: 70 },
    ],
  },
  {
    category: "Generative AI & LLMs",
    icon: "Sparkles",
    items: [
      { name: "GPT-4o / GPT-3.5", level: 95 },
      { name: "Gemini 2.5 Flash", level: 88 },
      { name: "Claude", level: 86 },
      { name: "LLaMA-2 / Mistral / Falcon", level: 84 },
    ],
  },
  {
    category: "AI Frameworks",
    icon: "Boxes",
    items: [
      { name: "LangChain", level: 94 },
      { name: "LangGraph", level: 92 },
      { name: "LlamaIndex", level: 85 },
      { name: "CrewAI / OpenAI Agents SDK", level: 83 },
    ],
  },
  {
    category: "AI Specializations",
    icon: "Bot",
    items: [
      { name: "Agentic & Multi-Agent Systems", level: 93 },
      { name: "RAG Architecture", level: 94 },
      { name: "Prompt Engineering / MCP", level: 92 },
      { name: "NLP / CV / OCR / Doc Intelligence", level: 88 },
    ],
  },
  {
    category: "Machine Learning",
    icon: "BrainCircuit",
    items: [
      { name: "TensorFlow / PyTorch", level: 90 },
      { name: "Scikit-learn", level: 90 },
      { name: "XGBoost / LightGBM", level: 88 },
      { name: "Hugging Face Transformers", level: 89 },
    ],
  },
  {
    category: "Cloud Platforms",
    icon: "Cloud",
    items: [
      { name: "AWS / SageMaker", level: 87 },
      { name: "Azure / Azure ML", level: 90 },
      { name: "GCP / Vertex AI", level: 82 },
    ],
  },
  {
    category: "DevOps / MLOps",
    icon: "GitBranch",
    items: [
      { name: "Docker / Kubernetes", level: 89 },
      { name: "Terraform / GitHub Actions", level: 84 },
      { name: "MLflow / Azure DevOps", level: 88 },
      { name: "Prometheus / Grafana", level: 83 },
    ],
  },
];

export const SERVICES = [
  {
    title: "Generative AI & LLM Solutions",
    icon: "Sparkles",
    points: [
      "LLM application development",
      "AI assistants & chatbots",
      "Prompt engineering & LLM optimization",
      "LoRA / PEFT fine-tuning",
    ],
  },
  {
    title: "Agentic AI Development",
    icon: "Bot",
    points: [
      "AI agent architecture",
      "Multi-agent workflows",
      "Tool calling systems",
      "MCP-based automation",
    ],
  },
  {
    title: "RAG & Knowledge Automation",
    icon: "Database",
    points: [
      "Enterprise knowledge assistants",
      "Document Q&A systems",
      "Semantic search",
      "Vector database integration",
    ],
  },
  {
    title: "AI / ML Development",
    icon: "BrainCircuit",
    points: [
      "Predictive analytics",
      "Machine learning models",
      "NLP solutions",
      "Computer vision applications",
    ],
  },
  {
    title: "MLOps & Cloud AI Deployment",
    icon: "Cloud",
    points: [
      "Model deployment & AI APIs",
      "Cloud architecture",
      "CI/CD pipelines",
      "Model monitoring",
    ],
  },
];

export const PROJECTS = [
  {
    title: "Agentic Knowledge Automation Platform",
    icon: "Bot",
    description:
      "Production-grade AI knowledge assistant using multi-agent reasoning, RAG, and MCP for autonomous enterprise knowledge retrieval.",
    tech: ["Python", "LangChain", "LangGraph", "GPT-4o", "LLaMA-2", "MCP", "Pinecone", "OpenSearch", "FastAPI", "Kubernetes"],
    role: "Lead Gen AI Developer",
    impact: [
      { value: "~92%", label: "Response accuracy" },
      { value: "~60%", label: "Lower retrieval latency" },
    ],
  },
  {
    title: "Enterprise AI Chatbot & Document Intelligence",
    icon: "MessagesSquare",
    description:
      "LLM-powered assistants for document understanding, semantic search, and contextual question answering across enterprise data.",
    tech: ["GPT-4o", "Gemini", "Claude", "Azure AI Search", "OpenSearch", "Pinecone", "OCR"],
    role: "AI Engineer",
    impact: [
      { value: "+35%", label: "Retrieval accuracy" },
      { value: "↓", label: "Manual search effort" },
    ],
  },
  {
    title: "Agentic AI Security Automation System",
    icon: "ShieldCheck",
    description:
      "AI agents automating security analysis workflows and vulnerability detection with policy-aware code scanning.",
    tech: ["LangChain", "LangGraph", "MCP", "GPT-4o", "Docker", "Kubernetes"],
    role: "Agentic AI Engineer",
    impact: [
      { value: "Auto", label: "Security validation" },
      { value: "SAST", label: "Tool orchestration" },
    ],
  },
  {
    title: "Predictive Analytics & ML Pipeline Platform",
    icon: "LineChart",
    description:
      "Scalable end-to-end ML pipelines for risk scoring, churn prediction, fraud detection, and forecasting.",
    tech: ["Python", "PySpark", "TensorFlow", "XGBoost", "MLflow", "AWS SageMaker", "Azure ML"],
    role: "ML Engineer",
    impact: [
      { value: "E2E", label: "Production pipelines" },
      { value: "Multi", label: "Cloud deployment" },
    ],
  },
  {
    title: "NLP & Conversational Analytics Platform",
    icon: "MessageSquareText",
    description:
      "NLP and conversational analytics for entity extraction, classification, summarization, and multilingual processing.",
    tech: ["BERT", "RoBERTa", "spaCy", "TensorFlow", "PyTorch"],
    role: "Research Engineer",
    impact: [
      { value: "~40%", label: "Automation efficiency" },
      { value: "Multi", label: "Lingual support" },
    ],
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
