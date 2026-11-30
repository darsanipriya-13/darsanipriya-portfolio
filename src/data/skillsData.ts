export interface SkillItem {
  name: string;
  category: 'Programming' | 'Web Development' | 'AI / ML / Generative AI' | 'Database' | 'Frameworks & Tools';
  icon: string;
  focus: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  badge: string;
  description: string;
  skills: SkillItem[];
}

export const skillsCategories: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming Languages",
    badge: "Core Fundamentals",
    description: "Robust foundation in object-oriented architecture, algorithms, and computational problem solving.",
    skills: [
      {
        name: "Java",
        category: "Programming",
        icon: "Coffee",
        focus: "Object-Oriented Programming & Data Structures",
        description: "Core OOP principles, algorithms, clean code structure, and enterprise logic."
      },
      {
        name: "Python",
        category: "Programming",
        icon: "FileCode2",
        focus: "AI, ML, Deep Learning & Backend Scripting",
        description: "Primary language for neural networks, NLP pipelines, data processing, and scripting."
      },
      {
        name: "C",
        category: "Programming",
        icon: "Terminal",
        focus: "Structured Programming & Computational Logic",
        description: "Foundational structured programming, memory fundamentals, pointers, and computational logic."
      }
    ]
  },
  {
    id: "web-development",
    name: "Web Development",
    badge: "Frontend & Architecture",
    description: "Building responsive, accessible, and high-performance user interfaces with modern web standards.",
    skills: [
      {
        name: "HTML",
        category: "Web Development",
        icon: "Code",
        focus: "Semantic Markup & Accessibility",
        description: "SEO-friendly semantic document structures and standards-compliant elements."
      },
      {
        name: "CSS",
        category: "Web Development",
        icon: "Palette",
        focus: "Responsive Layouts & Modern Styling",
        description: "Tailwind CSS, Flexbox, CSS Grid, custom animations, and responsive media queries."
      },
      {
        name: "JavaScript",
        category: "Web Development",
        icon: "Zap",
        focus: "ES6+, Async Programming & DOM",
        description: "Modern asynchronous workflows, Promises, event-driven scripting, and API integration."
      },
      {
        name: "React",
        category: "Web Development",
        icon: "Atom",
        focus: "Component Architecture & Hooks",
        description: "State management, functional components, custom hooks, and dynamic SPAs."
      },
      {
        name: "TypeScript",
        category: "Web Development",
        icon: "ShieldCheck",
        focus: "Static Typing & Scalable Code",
        description: "Strict type safety, interfaces, generic types, and enhanced maintainability."
      }
    ]
  },
  {
    id: "ai-ml-genai",
    name: "AI / ML / Generative AI",
    badge: "Specialized Domain",
    description: "Designing neural network architectures, predictive modeling, NLP pipelines, and Retrieval-Augmented Generation.",
    skills: [
      {
        name: "Machine Learning",
        category: "AI / ML / Generative AI",
        icon: "Brain",
        focus: "Supervised & Unsupervised Modeling",
        description: "Feature extraction, data preprocessing, classification, regression, and model evaluation."
      },
      {
        name: "Deep Learning",
        category: "AI / ML / Generative AI",
        icon: "Network",
        focus: "Neural Networks & Backpropagation",
        description: "TensorFlow & Keras architectures, gradient descent optimization, and loss tuning."
      },
      {
        name: "NLP",
        category: "AI / ML / Generative AI",
        icon: "MessageSquareCode",
        focus: "Natural Language Processing",
        description: "Text tokenization, sequence embeddings, stopword filtering, and sentiment/spam analysis."
      },
      {
        name: "LSTM",
        category: "AI / ML / Generative AI",
        icon: "Activity",
        focus: "Recurrent Time-Series Forecasting",
        description: "Long Short-Term Memory networks for multi-step energy forecasting and sequential data."
      },
      {
        name: "RAG",
        category: "AI / ML / Generative AI",
        icon: "SearchCode",
        focus: "Retrieval-Augmented Generation",
        description: "Combining vector similarity search with language models to produce grounded institutional answers."
      },
      {
        name: "LangChain",
        category: "AI / ML / Generative AI",
        icon: "Layers",
        focus: "LLM Orchestration & Chains",
        description: "Document loaders, prompt templates, recursive text splitters, and conversational chains."
      },
      {
        name: "Generative AI",
        category: "AI / ML / Generative AI",
        icon: "Sparkles",
        focus: "Prompt Engineering & Local LLMs",
        description: "Harnessing foundation models for contextual generation, semantic summarization, and query reasoning."
      }
    ]
  },
  {
    id: "database",
    name: "Database Systems",
    badge: "Relational & Vector Stores",
    description: "Organizing persistent data structures, schema migrations, and high-dimensional vector embeddings.",
    skills: [
      {
        name: "SQL",
        category: "Database",
        icon: "Database",
        focus: "Relational Queries & Schema Design",
        description: "Relational modeling, complex joins, indexing, normalization, and integrity constraints."
      },
      {
        name: "ChromaDB",
        category: "Database",
        icon: "Cpu",
        focus: "Vector Database & Embeddings",
        description: "Dense vector indexing, cosine similarity lookups, and persistent collection storage for RAG."
      },
      {
        name: "Supabase",
        category: "Database",
        icon: "Server",
        focus: "PostgreSQL & Realtime Backend",
        description: "Cloud PostgreSQL, Row Level Security, relational queries, and authentication."
      }
    ]
  },
  {
    id: "frameworks-tools",
    name: "Frameworks & Developer Tools",
    badge: "Productivity & Deployment",
    description: "High-performance backend runtimes, ML interface frameworks, version control, and cloud development environments.",
    skills: [
      {
        name: "Node.js",
        category: "Frameworks & Tools",
        icon: "Cpu",
        focus: "JavaScript Runtime",
        description: "Event-driven, asynchronous backend execution and scalable network services."
      },
      {
        name: "Express.js",
        category: "Frameworks & Tools",
        icon: "Workflow",
        focus: "RESTful API Engineering",
        description: "Modular routing, middleware pipelines, error handlers, and JSON endpoints."
      },
      {
        name: "Streamlit",
        category: "Frameworks & Tools",
        icon: "Terminal",
        focus: "Interactive Python Web Apps",
        description: "Rapid deployment of interactive AI assistants, dashboard interfaces, and RAG chat widgets."
      },
      {
        name: "Gradio",
        category: "Frameworks & Tools",
        icon: "LayoutDashboard",
        focus: "Machine Learning UI Demos",
        description: "Interactive browser interfaces for live ML model inference and prediction testing."
      },
      {
        name: "Ollama",
        category: "Frameworks & Tools",
        icon: "Bot",
        focus: "Local LLM Inference",
        description: "On-premise execution of open-source language models with low latency and complete privacy."
      },
      {
        name: "Prisma",
        category: "Frameworks & Tools",
        icon: "Boxes",
        focus: "Next-Gen TypeScript ORM",
        description: "Type-safe database querying, automated migrations, and declarative schema models."
      },
      {
        name: "Git",
        category: "Frameworks & Tools",
        icon: "GitBranch",
        focus: "Distributed Version Control",
        description: "Branching strategies, commit hygiene, merge resolution, and collaborative workflows."
      },
      {
        name: "GitHub",
        category: "Frameworks & Tools",
        icon: "Github",
        focus: "Repository & Collaboration Hub",
        description: "Open-source collaboration, issue tracking, GitHub Pages, and CI/CD pipelines."
      },
      {
        name: "VS Code",
        category: "Frameworks & Tools",
        icon: "Laptop",
        focus: "Primary Development IDE",
        description: "Configured with TypeScript, ESLint, Python virtualenvs, and modern debugging extensions."
      },
      {
        name: "Google Colab",
        category: "Frameworks & Tools",
        icon: "CloudRain",
        focus: "Cloud GPU Acceleration",
        description: "Training neural networks, running compute-intensive experiments, and Jupyter notebooks."
      }
    ]
  }
];
