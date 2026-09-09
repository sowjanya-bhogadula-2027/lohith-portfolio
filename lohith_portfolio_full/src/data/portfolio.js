// Central content for Lohith's portfolio
export const PROFILE = {
  name: "Lohith Sai Vishnu Bhogadula",
  shortName: "Lohith Bhogadula",
  title: "GenAI & Machine Learning Engineer",
  roles: [
    "Applied AI Engineer",
    "GenAI & ML Engineer",
    "Agentic AI Specialist",
  ],
  tagline:
    "GenAI & Machine Learning Engineer | Applied AI Engineer | Agentic AI Specialist",
  intro:
    "Experienced AI & Machine Learning Engineer with 5+ years of experience, including 3+ years in Generative AI and LLM-powered solutions for chatbots, summarization, and document intelligence. Strong hands-on experience building agentic AI systems using multi-agent workflows, LangChain, LangGraph, and RAG pipelines leveraging semantic search and vector databases including OpenSearch, Pinecone, and Azure AI Search. Proficient in LLM fine-tuning using LoRA and PEFT, and advanced prompt engineering techniques. Delivered scalable ML pipelines and AI microservices for risk scoring, churn prediction, fraud detection, OCR, and sentiment analysis using Python, PySpark, XGBoost, TensorFlow, and PyTorch, deployed across Azure ML, AWS SageMaker, and GCP Vertex AI. Experienced in MLOps, CI/CD, and monitoring with Azure DevOps, MLflow, Prometheus, and Grafana for production-ready enterprise AI systems.",
  email: "lohithsaivishnu4566@gmail.com",
  phone: "+1 (520) 273-0592",
  location: "Plano, TX, USA",
  linkedin:
    "https://www.linkedin.com/in/lohith-sai-vishnu-bhogadula-4b082a245/",
  github: "#",
  heroImage:
    "/images/profile.jpeg",
  resumeUrl:
    "/resume/LOHITH_SAI_VISHNU_BHOGADULA.docx",
  neuralBg:
    "https://images.unsplash.com/photo-1750969185331-e03829f72c7d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3R8ZW58MHx8fHwxNzgxNzE2MzY0fDA&ixlib=rb-4.1.0&q=85",
};

export const HERO_BADGES = [
  "GPT-4o",
  "Gemini",
  "Claude",
  "Mistral",
  "LangChain",
  "LangGraph",
  "LlamaIndex",
  "CrewAI",
  "RAG",
  "LoRA",
  "PEFT",
  "MCP",
  "AWS",
  "Azure ML",
  "Kubernetes",
];

export const STATS = [
  { value: "5+", label: "Years in AI / ML" },
  { value: "3+", label: "Years in Generative AI" },
  { value: "90%+", label: "Retrieval Relevance" },
  { value: "500+", label: "Covenant Test Cases" },
];

export const ABOUT_HIGHLIGHTS = [
  "5+ years in AI/ML",
  "3+ years in Generative AI",
  "Agentic AI workflows",
  "RAG with OpenSearch and Pinecone",
  "LLM benchmark and evaluation pipelines",
  "MLOps, CI/CD, and production AI delivery",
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
    degree: "Master of Science in Technology (Computer Technology)",
    school: "St. Francis College",
    period: "Aug 2024 – May 2026",
    detail:
      "Advanced study in technology, computer systems, and enterprise application strategy.",
    tags: ["Computer Technology", "Data Systems", "Enterprise IT"],
  },
  {
    degree: "Bachelor of Technology",
    school: "Velagapudi Ramakrishna Siddhartha Engineering College",
    period: "Graduated 2020",
    detail:
      "Foundation in engineering fundamentals, applied electronics, and technology systems.",
    tags: ["Engineering", "Technology", "Applied Systems"],
  },
];

export const EXPERIENCE = [
  {
    role: "Applied AI Engineer",
    company: "US Bank",
    period: "August 2025 – Present",
    points: [
      "Designed and deployed agentic AI systems on AWS using LangChain and LangGraph for autonomous, tool-using LLM workflows with dynamic function calling and stateful memory from POC to production.",
      "Architected a LangGraph-based multi-agent system with 5 specialized agents and typed shared state, conditional edges, and supervisor-driven routing, automating 70%+ of quarterly covenant-review activities across commercial lending workflows.",
      "Implemented LangGraph checkpointing and persistent workflow state to resume multi-step agent executions after LLM, retrieval, or tool failures, reducing full-workflow reprocessing by ~60% and improving recovery for long-running tasks.",
      "Engineered fault-tolerant workflows with validation gates, retries, backoff, timeouts, fallback models, and tool-error recovery, reducing unhandled failures by ~40% across covenant-analysis workflows.",
      "Enforced Pydantic and JSON Schema structured outputs for covenant terms, financial metrics, tool arguments, citations, and compliance findings with validation and repair/retry mechanisms, achieving 98%+ valid schema responses.",
      "Built human-in-the-loop workflows with LangGraph interrupts that pause high-risk or low-confidence covenant findings for analyst review, reducing analyst review time from 2–3 hours to under 30 minutes per loan package.",
      "Engineered a production RAG pipeline on Amazon OpenSearch using OpenAI embeddings, hybrid BM25/vector retrieval, metadata filtering, reranking, and Top-K optimization, achieving 90%+ retrieval relevance on covenant and policy datasets.",
      "Instrumented LangChain and LangGraph workflows with LangSmith tracing and built automated LangSmith + RAGAS evaluation pipelines across 500+ curated covenant test cases to improve compliance accuracy from ~82% to 94%+ before roll-out.",
      "Implemented Model Context Protocol (MCP) orchestration to invoke security automation tools such as SAST, dependency scanning, and secret detection within policy-aware workflows.",
    ],
    stack: ["Python", "LangChain", "LangGraph", "LangSmith", "RAGAS", "GPT-4o", "Claude", "LLaMA", "OpenAI Embeddings", "Pydantic", "MCP", "FastAPI", "Amazon S3", "AWS Lambda", "Amazon Textract", "Amazon OpenSearch", "Aurora PostgreSQL", "ECS", "Docker", "GitHub Actions", "CloudWatch", "Prometheus", "Grafana"],
  },
  {
    role: "Data Scientist",
    company: "TCS",
    period: "January 2020 – August 2024",
    points: [
      "Developed an AI-powered Visual Quality Inspection system for a manufacturing client to automatically identify defective components from production-line images, reducing manual inspection dependency and improving defect-detection accuracy.",
      "Built computer vision pipelines using Python, OpenCV, TensorFlow, and CNN-based architectures to normalize images, augment data, balance classes, and transfer-learn defect classification across surface damage, cracks, dimensional anomalies, and missing components.",
      "Trained and optimized image classification and object-detection models using transfer learning and hyperparameter tuning, achieving 92%+ precision and ~90% recall on critical defect categories while reducing false-positive inspections by ~20%.",
      "Engineered Python and Spark ETL pipelines to ingest production metadata and inspection results, streamline data quality validation, remove corrupted samples, and generate training datasets, reducing preparation time by ~35%.",
      "Implemented confidence-based routing for high-confidence predictions and low-confidence or critical-defect cases, reducing routine manual inspection workload by ~25% while preserving human oversight.",
      "Productionized computer vision inference services as FastAPI and Flask APIs, containerized with Docker, and integrated them through REST services with validation, exception handling, health checks, and prediction logging.",
      "Built Kafka-based asynchronous processing pipelines for inspection events and prediction results with consumer groups, retry handling, dead-letter processing, and idempotent event handling.",
      "Implemented model evaluation and explainability using precision, recall, F1-score, confusion matrices, threshold analysis, and SHAP/LIME to monitor degradation and support quality engineering decisions.",
    ],
    stack: ["Python", "SQL", "OpenCV", "TensorFlow", "Keras", "scikit-learn", "CNNs", "Transfer Learning", "Object Detection", "Grad-CAM", "PySpark", "Apache Spark", "Kafka", "FastAPI", "Flask", "Docker", "SHAP", "LIME", "Git", "REST APIs"],
  },
];

export const SKILLS = [
  {
    category: "Languages",
    icon: "Code2",
    items: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 88 },
      { name: "Bash", level: 78 },
      { name: "JavaScript", level: 70 },
    ],
  },
  {
    category: "Machine Learning / AI",
    icon: "BrainCircuit",
    items: [
      { name: "scikit-learn", level: 90 },
      { name: "XGBoost", level: 88 },
      { name: "LightGBM", level: 88 },
      { name: "TensorFlow", level: 90 },
      { name: "PyTorch", level: 90 },
      { name: "Hugging Face Transformers", level: 89 },
    ],
  },
  {
    category: "Generative AI",
    icon: "Sparkles",
    items: [
      { name: "GPT-4o", level: 95 },
      { name: "Gemini", level: 88 },
      { name: "Claude", level: 86 },
      { name: "Mistral", level: 84 },
      { name: "LangChain", level: 94 },
      { name: "LangGraph", level: 92 },
      { name: "LlamaIndex", level: 85 },
      { name: "CrewAI", level: 83 },
      { name: "RAG", level: 94 },
      { name: "LoRA", level: 84 },
      { name: "PEFT", level: 84 },
    ],
  },
  {
    category: "Data / NLP",
    icon: "Database",
    items: [
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 90 },
      { name: "spaCy", level: 86 },
      { name: "BERT", level: 88 },
      { name: "RoBERTa", level: 86 },
      { name: "NER", level: 85 },
      { name: "Text Classification", level: 86 },
    ],
  },
  {
    category: "Deployment",
    icon: "Cloud",
    items: [
      { name: "FastAPI", level: 90 },
      { name: "Flask", level: 84 },
      { name: "Docker", level: 90 },
      { name: "Kubernetes", level: 89 },
      { name: "AWS", level: 87 },
      { name: "Azure ML", level: 88 },
      { name: "GCP", level: 82 },
    ],
  },
  {
    category: "Data Stores",
    icon: "Boxes",
    items: [
      { name: "FAISS", level: 86 },
      { name: "Pinecone", level: 86 },
      { name: "Amazon OpenSearch", level: 87 },
      { name: "Azure AI Search", level: 85 },
      { name: "PostgreSQL", level: 84 },
      { name: "MongoDB", level: 82 },
      { name: "Redis", level: 82 },
    ],
  },
  {
    category: "MLOps / Platform",
    icon: "GitBranch",
    items: [
      { name: "Git", level: 90 },
      { name: "GitHub Actions", level: 84 },
      { name: "Azure DevOps", level: 86 },
      { name: "Terraform", level: 84 },
      { name: "MLflow", level: 88 },
      { name: "LangSmith", level: 84 },
      { name: "RAGAS", level: 84 },
      { name: "Prometheus", level: 83 },
      { name: "Grafana", level: 83 },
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
    title: "Agentic Covenant Review Automation",
    icon: "Bot",
    description:
      "LangGraph and LangChain-based multi-agent system for commercial lending covenant review, policy retrieval, and human-in-the-loop compliance workflows.",
    tech: ["Python", "LangChain", "LangGraph", "LangSmith", "RAGAS", "GPT-4o", "Claude", "LLaMA", "OpenAI Embeddings", "Pydantic", "MCP", "FastAPI", "Amazon OpenSearch", "AWS Lambda"],
    role: "Applied AI Engineer",
    impact: [
      { value: "70%+", label: "Workflow automation" },
      { value: "94%+", label: "Compliance accuracy" },
    ],
  },
  {
    title: "Visual Quality Inspection System",
    icon: "Image",
    description:
      "Computer vision and AI-driven inspection platform that detects manufacturing defects from production-line images and routes critical cases to engineers.",
    tech: ["Python", "OpenCV", "TensorFlow", "Keras", "CNNs", "Transfer Learning", "Object Detection", "PySpark", "Kafka", "FastAPI", "Flask", "Docker"],
    role: "Data Scientist",
    impact: [
      { value: "92%+", label: "Precision" },
      { value: "~35%", label: "Prep time reduction" },
    ],
  },
  {
    title: "Enterprise RAG & Document Intelligence",
    icon: "MessagesSquare",
    description:
      "RAG pipeline and semantic search architecture for document understanding, contextual retrieval, and enterprise knowledge automation.",
    tech: ["GPT-4o", "Gemini", "Claude", "Azure AI Search", "Amazon OpenSearch", "Pinecone", "FAISS", "RAG", "PEFT", "LoRA"],
    role: "AI Engineer",
    impact: [
      { value: "90%+", label: "Retrieval relevance" },
      { value: "~60%", label: "Recovery improvement" },
    ],
  },
  {
    title: "AI Security Automation",
    icon: "ShieldCheck",
    description:
      "Policy-aware security automation using MCP and agent workflows for SAST, dependency scanning, and secret detection.",
    tech: ["LangChain", "LangGraph", "MCP", "GPT-4o", "Docker", "Kubernetes", "GitHub Actions"],
    role: "Applied AI Engineer",
    impact: [
      { value: "MCP", label: "Tool orchestration" },
      { value: "SAST", label: "Security scanning" },
    ],
  },
  {
    title: "Predictive Analytics & ML Pipelines",
    icon: "LineChart",
    description:
      "Scalable end-to-end ML pipelines for risk scoring, churn prediction, fraud detection, sentiment analysis, and forecasting.",
    tech: ["Python", "PySpark", "TensorFlow", "XGBoost", "MLflow", "Azure ML", "AWS SageMaker", "GCP Vertex AI"],
    role: "ML / AI Engineer",
    impact: [
      { value: "E2E", label: "Production pipelines" },
      { value: "3", label: "Cloud platforms" },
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
