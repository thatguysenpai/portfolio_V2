export const personal = {
  name: "Abdulsalam Umar",
  alias: "Logic",
  title: "Fullstack Developer",
  subtitle: "AI Systems · Backend Engineering · Applied ML",
  tagline:
    "I build systems that think — from clinical AI pipelines to production backends, shipping end-to-end with precision.",
  email: "abdussalam1umar@gmail.com",
  github: "https://github.com/thatguysenpai",
  linkedin: "https://www.linkedin.com/in/abdulsalam-umar-17a601241",
  location: "Nigeria",
  bio: "Builder-minded engineer with end-to-end experience across AI system design, LLM integration, backend API development, and production deployment. Final-year Computer Engineering student at Ahmadu Bello University, Zaria. Comfortable moving fast from prototype to production — translating real business problems into working systems.",
};

export const skills = {
  "AI / LLMs": [
    "Google Gemini API",
    "Hugging Face Transformers",
    "LLM Prompt Engineering",
    "RAG Concepts",
    "Multi-turn Context Management",
  ],
  "ML / Python": [
    "PyTorch",
    "Scikit-learn",
    "TFLite",
    "Pandas",
    "NumPy",
    "Model Evaluation",
    "Inference Optimization",
  ],
  Backend: [
    "Node.js / Express",
    "FastAPI",
    "Django",
    "RESTful API Design",
    "Async Orchestration",
    "JWT Auth",
  ],
  Frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "HTML/CSS",
    "Responsive Design",
  ],
  Databases: [
    "PostgreSQL (Supabase)",
    "MongoDB",
    "Redis",
    "SQL",
    "Schema Design",
    "RLS Policies",
  ],
  Infrastructure: [
    "Docker",
    "Git",
    "Linux (Ubuntu)",
    "AWS / GCP",
    "Vercel",
    "Virtual Environments",
  ],
  Other: [
    "Jest (E2E & Integration)",
    "Swagger / OpenAPI",
    "Modular Architecture",
    "JavaScript",
  ],
};

export const projects = [
  {
    id: "lifegate",
    title: "LifeGate",
    subtitle: "AI-Powered Medical Triage Platform",
    description:
      "A production-grade healthcare triage platform for Nigeria and West Africa. Architected the full AI consultation pipeline integrating Google Gemini across 3 prompt modes — clinical intake interview, structured report generation, and open consultation.",
    longDescription:
      "Built on Node.js/Express with a strict 4-layer architecture (Routes → Controllers → Services → Repositories). Designed session-based architecture separating AI interview threads from physician chat, with clean MongoDB collection boundaries and reliable state handoff. Repaired a fully broken Jest test suite from 0 → 69/69 passing tests, resolving ESM/CommonJS conflicts.",
    tech: [
      "Node.js",
      "Express",
      "MongoDB",
      "Supabase",
      "Google Gemini",
      "JWT",
      "Jest",
      "Swagger",
    ],
    tags: ["AI/ML", "Backend", "Healthcare"],
    status: "In Progress",
    period: "2024 – Present",
    highlights: [
      "3 Gemini prompt modes (intake, report, open consultation)",
      "Session-based AI ↔ physician handoff architecture",
      "69/69 Jest tests passing after full ESM repair",
      "Supabase RLS hardening + OTP auth flow",
    ],
    color: "#e8a020",
  },
  {
    id: "gemmacare",
    title: "GemmaCare",
    subtitle: "AI Mental Health Chatbot System",
    description:
      "End-to-end ML inference pipeline with summarization + response generation models, optimized for CPU-only deployment with no GPU dependency.",
    longDescription:
      "Built with FastAPI, integrating multi-turn context management, input preprocessing, and output validation for consistent, relevant responses in a production-style ML service. Structured for cross-platform scalability with clean separation of inference logic, API layer, and data handling.",
    tech: ["Python", "FastAPI", "Hugging Face", "PyTorch", "TFLite"],
    tags: ["AI/ML", "Backend", "Mental Health"],
    status: "Completed",
    period: "2024",
    highlights: [
      "CPU-only inference (8GB RAM, no GPU)",
      "Multi-turn context management",
      "Modular inference + API layer separation",
      "Production-style ML service architecture",
    ],
    color: "#20b8e8",
  },
  {
    id: "educore",
    title: "EduCore",
    subtitle: "LMS MVP for ABU Computer Engineering",
    description:
      "A mobile-first Learning Management System MVP designed for Ahmadu Bello University's 500L Computer Engineering students, with both lecturer and student views.",
    longDescription:
      "Full interactive prototype built with a focus on accessibility and local context. Features course management, student tracking, assignment submission, and lecturer dashboards — designed specifically for the Nigerian university environment.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    tags: ["Fullstack", "EdTech", "Frontend"],
    status: "Completed",
    period: "2024",
    highlights: [
      "Mobile-first responsive design",
      "Dual view: lecturer + student portals",
      "Course management & assignment flow",
      "Designed for Nigerian university context",
    ],
    color: "#20e8a0",
  },
  {
    id: "ml-benchmarking",
    title: "ML Pipeline Benchmarking Suite",
    subtitle: "Reproducible Training & Evaluation Pipelines",
    description:
      "Reproducible training, evaluation, and inference pipelines with structured tracking of accuracy, F1, and loss trends across hyperparameter configurations.",
    longDescription:
      "Conducted failure mode analysis across dataset variations, identifying distribution-shift weaknesses and producing benchmarking reports to guide model selection. Built with PyTorch and Scikit-learn.",
    tech: ["Python", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
    tags: ["AI/ML", "Research"],
    status: "Completed",
    period: "2024",
    highlights: [
      "Cross-config accuracy / F1 / loss tracking",
      "Distribution-shift failure mode analysis",
      "Structured benchmarking reports",
      "Hyperparameter sweep automation",
    ],
    color: "#e820b8",
  },
  {
    id: "dshubs",
    title: "DSHubs AI/ML Mentorship",
    subtitle: "AI/ML Track Intern Mentor — 2026 Cohort A",
    description:
      "Mentoring the AI/ML track interns at DSHubs 2026 Cohort A program, guiding hands-on projects, curriculum structure, and orientation.",
    longDescription:
      "Designed and delivered an interactive in-browser orientation presentation for incoming AI/ML interns. Structured the learning path from ML fundamentals through applied projects, emphasizing production mindset from day one.",
    tech: ["Python", "Scikit-learn", "PyTorch", "Next.js", "HTML/CSS"],
    tags: ["AI/ML", "Mentorship", "Education"],
    status: "In Progress",
    period: "2026",
    highlights: [
      "AI/ML intern cohort mentorship",
      "Interactive orientation slide system",
      "Curriculum: fundamentals → production",
      "Random Forest + deep learning track",
    ],
    color: "#a020e8",
  },
];

export const experience = [
  {
    role: "Backend Developer (AI Pipeline Lead)",
    org: "LifeGate — Team Project",
    period: "2024 – Present",
    type: "Project",
    bullets: [
      "Led design and implementation of the entire AI consultation pipeline using Google Gemini",
      "Built 4-layer Express architecture and session-based AI/physician handoff system",
      "Authored Swagger/API docs and SRS document; onboarded teammates with developer briefing",
    ],
  },
  {
    role: "AI/ML Track Mentor",
    org: "DSHubs — 2026 Cohort A",
    period: "2026",
    type: "Mentorship",
    bullets: [
      "Mentoring cohort of AI/ML track interns through hands-on projects and curriculum",
      "Designed interactive orientation system and structured learning pathway",
    ],
  },
  {
    role: "SIWES Industrial Trainee",
    org: "Industrial Training",
    period: "2023 – 2024",
    type: "Training",
    bullets: [
      "Backend web development with Django, REST API design, ML/DL, computer vision",
      "Geospatial analysis, external service integrations, document digitization",
    ],
  },
];

export const education = {
  degree: "B.Eng, Computer Engineering",
  school: "Ahmadu Bello University, Zaria",
  period: "2019 – 2025",
  relevant: [
    "Deep Learning",
    "Cloud Computing",
    "Software Quality",
    "Reliability Engineering",
    "Circuit Analysis",
    "Digital Systems",
  ],
};
