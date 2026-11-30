export interface ProjectGalleryItem {
  url: string;
  title: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  filterCategories: string[];
  description: string;
  problemStatement: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  isLiveDemoAvailable: boolean;
  accentColor: string;
  badge: string;
  metrics?: { label: string; value: string }[];
  image?: string;
  gallery?: ProjectGalleryItem[];
}

export const projectsData: ProjectItem[] = [
  {
    id: "energycast-ai",
    title: "EnergyCast AI",
    subtitle: "Deep Learning Electricity Consumption Forecasting System",
    category: "AI / Deep Learning",
    filterCategories: ["AI / ML"],
    description:
      "Built an LSTM-based deep learning application to forecast a country's next-year energy consumption from historical data, featuring a country-based prediction interface.",
    problemStatement:
      "Power grids and energy-intensive enterprises face critical challenges balancing demand with generation. Unanticipated consumption spikes cause grid stress, expensive peak-rate tariffs, and unnecessary carbon footprints without predictive intelligence.",
    technologies: ["Python", "TensorFlow", "Keras", "LSTM", "Pandas", "NumPy", "Gradio", "Google Colab"],
    keyFeatures: [
      "Historical energy consumption data processing and normalization",
      "Country-based multi-region load forecasting modules",
      "LSTM-based time-series deep learning neural architecture",
      "Interactive energy trend analysis and data visualizations",
      "User-friendly Gradio web-based forecasting interface deployed on Render",
      "Multi-step forward prediction results with evaluation metrics"
    ],
    githubUrl: "https://github.com/darsanipriya-13/energycast-ai.git",
    liveDemoUrl: "https://energycast-ai.onrender.com/",
    isLiveDemoAvailable: true,
    accentColor: "from-cyan-500 to-blue-600",
    badge: "Deep Learning",
    image: "/images/projects/energycast-ai.png",
    gallery: [
      {
        url: "/images/projects/energycast-ai-home.png",
        title: "EnergyCast AI — Homepage & Country Selection",
        caption: "Clean Gradio application interface featuring country dropdown (India) and forecast trigger button."
      },
      {
        url: "/images/projects/energycast-ai-forecast.png",
        title: "EnergyCast AI — Forecasting Results & Accuracy Metrics",
        caption: "Next-year energy consumption prediction (39.4966) alongside rigorous evaluation metrics (MAE: 0.9186, RMSE: 1.2419)."
      },
      {
        url: "/images/projects/energycast-ai-chart.png",
        title: "EnergyCast AI — Historical Data vs. LSTM Forecast Chart",
        caption: "Interactive time-series visualization tracking historical data from 1965 to 2023 with the projected 2024 LSTM forecast point."
      }
    ],
    metrics: [
      { label: "Model Architecture", value: "LSTM Recurrent NN" },
      { label: "Live Deployment", value: "Render Web Service" },
      { label: "Data Pipeline", value: "Pandas & NumPy" }
    ]
  },
  {
    id: "sms-spam-detection",
    title: "SMS Spam Detection System",
    subtitle: "Intelligent Text Classification with NLP & LSTM",
    category: "Machine Learning / NLP",
    filterCategories: ["AI / ML"],
    description:
      "Developed an NLP-based deep-learning application to classify SMS messages as spam or legitimate using text preprocessing, tokenization, sequence padding and LSTM; evaluated using accuracy, precision, recall, F1-score and a confusion matrix.",
    problemStatement:
      "Mobile messaging remains plagued by spam messages, phishing attacks, and fraudulent scams. Traditional keyword rules fail against evolving adversarial language patterns, requiring robust natural language semantics.",
    technologies: ["Python", "NLP", "TensorFlow", "Keras", "LSTM", "Gradio"],
    keyFeatures: [
      "Text preprocessing: lowercase normalization, punctuation removal, and stopword filtering",
      "Tokenization, vocabulary index mapping, and sequence padding",
      "Deep neural network featuring Embedding and LSTM layers",
      "Real-time Spam vs. Ham binary probabilistic classification",
      "Evaluation metrics: Accuracy, Precision, Recall, F1-score, and Confusion Matrix",
      "Interactive Gradio testing interface live on Render"
    ],
    githubUrl: "https://github.com/darsanipriya-13/sms_shield_ai.git",
    liveDemoUrl: "https://sms-shield-ai.onrender.com",
    isLiveDemoAvailable: true,
    accentColor: "from-blue-500 to-indigo-600",
    badge: "NLP & Classification",
    image: "/images/projects/sms-spam-detection.png",
    gallery: [
      {
        url: "/images/projects/sms-shield-home.png",
        title: "SMS Shield AI — Smart Message Security Assistant",
        caption: "Main application header and responsive UI overview built with deep learning for fast, privacy-first spam detection."
      },
      {
        url: "/images/projects/sms-shield-input.png",
        title: "SMS Shield AI — Message Analysis Interface",
        caption: "Interactive input panel supporting custom SMS messages and quick one-click test message examples."
      },
      {
        url: "/images/projects/sms-shield-result.png",
        title: "SMS Shield AI — Real-Time Spam Detection Result",
        caption: "LSTM neural network classification output detecting spam with high prediction confidence (90.8%)."
      },
      {
        url: "/images/projects/sms-shield-features.png",
        title: "SMS Shield AI — Deep Learning Workflow & Architecture",
        caption: "End-to-end technical pipeline overview: text cleaning, tokenization, sequence padding, and LSTM model prediction."
      },
      {
        url: "/images/projects/sms-shield-confusion-matrix.png",
        title: "SMS Shield AI — Google Colab Confusion Matrix Evaluation",
        caption: "Comprehensive performance evaluation showing true vs. predicted classifications across Ham and Spam test distributions."
      }
    ],
    metrics: [
      { label: "Domain", value: "Natural Language Processing" },
      { label: "Technique", value: "Word Embeddings + LSTM" },
      { label: "Live App", value: "Render Web Service" }
    ]
  },
  {
    id: "college-ai-assistant",
    title: "College AI Assistant",
    subtitle: "RAG-Powered Conversational Campus Intelligence",
    category: "Generative AI / RAG",
    filterCategories: ["Generative AI", "AI / ML"],
    description:
      "Developed a college-information chatbot covering admissions, departments, faculty, courses, fees and placements using document ingestion, chunking, embeddings and vector retrieval for context-aware responses.",
    problemStatement:
      "Educational institutions produce hundreds of pages of complex syllabi, circulars, fee schedules, and placement guidelines. Students and parents spend hours searching or contacting administrative offices for basic inquiries.",
    technologies: ["Python", "RAG", "LangChain", "ChromaDB", "Ollama", "Streamlit"],
    keyFeatures: [
      "PDF and academic document ingestion and extraction pipeline",
      "Semantic text chunking with recursive overlap management",
      "High-dimensional vector embeddings generated for institutional knowledge",
      "Persistent vector database storage and similarity search with ChromaDB",
      "Context-based Retrieval-Augmented Generation (RAG) pipeline",
      "Grounded AI question answering using local open-source Ollama models",
      "Clean, modern conversational interface built in Streamlit"
    ],
    githubUrl: "https://github.com/darsanipriya-13",
    liveDemoUrl: "https://github.com/darsanipriya-13",
    isLiveDemoAvailable: false,
    accentColor: "from-teal-400 to-cyan-600",
    badge: "Generative AI",
    metrics: [
      { label: "Vector DB", value: "ChromaDB" },
      { label: "LLM Runner", value: "Ollama Local Inference" },
      { label: "Framework", value: "LangChain Orchestration" }
    ]
  },
  {
    id: "researchlens",
    title: "ResearchLens",
    subtitle: "AI-Powered Research & Project Discovery Platform",
    category: "AI / Full Stack Development",
    filterCategories: ["AI / ML", "Full Stack", "Web Development"],
    description:
      "Developed a platform to discover research papers and explore related projects, connecting academic resources with practical implementations.",
    problemStatement:
      "Scholars and computer science students frequently struggle to bridge the gap between theoretical academic publications and working code implementations, hindering research velocity.",
    technologies: ["React", "TypeScript", "Python", "Tailwind CSS", "AI Integration"],
    keyFeatures: [
      "Intelligent research paper exploration and semantic keyword search",
      "Mapping academic papers to related open-source GitHub repositories",
      "Synthesized solution breakdowns and architectural overviews",
      "Comprehensive project metadata and tech-stack categorization",
      "Direct navigational links to papers, PDFs, and repository source code",
      "User-friendly bookmarking and curated topic tags"
    ],
    githubUrl: "https://github.com/darsanipriya-13/ResearchLens.git",
    liveDemoUrl: "https://github.com/darsanipriya-13/ResearchLens.git",
    isLiveDemoAvailable: false,
    accentColor: "from-sky-500 to-emerald-500",
    badge: "AI + Full Stack",
    image: "/images/projects/researchlens.png",
    gallery: [
      {
        url: "/images/projects/researchlens-home.png",
        title: "ResearchLens — Research Discovery Workspace",
        caption: "Main problem-formulation interface to turn academic inquiries into a comprehensive map of existing research and code implementations."
      },
      {
        url: "/images/projects/researchlens-login.png",
        title: "ResearchLens — Secure Authentication & Demo Access",
        caption: "Dedicated sign-in and developer demo-mode authentication gateway for researcher workspaces."
      },
      {
        url: "/images/projects/researchlens-discover.png",
        title: "ResearchLens — AI Research Discovery & Multi-Vector Analytics",
        caption: "Aggregated results synthesizing 45 research papers, 23 GitHub repositories, 17 code implementations, and major methodologies."
      },
      {
        url: "/images/projects/researchlens-paper-review.png",
        title: "ResearchLens — Academic Paper Deep Dive & DOI Integration",
        caption: "Synthesized review card with author attributions, publication DOI links, method tags (BERT, LSTM, CNN), and comparative analysis."
      },
      {
        url: "/images/projects/researchlens-github-repos.png",
        title: "ResearchLens — Open-Source GitHub Repositories Mapping",
        caption: "Semantic match ranking connecting problem statements directly with production code repositories and stars."
      }
    ],
    metrics: [
      { label: "Frontend", value: "React + TypeScript" },
      { label: "Discovery Engine", value: "Semantic Paper Search" },
      { label: "Repository", value: "GitHub Verified" }
    ]
  },
  {
    id: "tax-reminder-tracker",
    title: "Tax Reminder & Payment Tracker",
    subtitle: "Civic Utility Digital Management Concept",
    category: "Full Stack Development",
    filterCategories: ["Full Stack", "Web Development"],
    description:
      "Designed a digital tax-tracking concept for annual house, water and drainage taxes, organizing amounts, due dates, payment status and deadline reminders.",
    problemStatement:
      "Citizens and property owners frequently miss fragmented local municipal tax deadlines for house, water, and sanitation utilities, leading to unexpected penalties and bureaucratic delays.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Supabase", "Prisma"],
    keyFeatures: [
      "Unified municipal tax-tracking dashboard across house, water, and drainage taxes",
      "Due date scheduling with automated deadline alert notifications",
      "Payment status indicators and historical receipt management",
      "Clean, modern responsive UI designed for accessible citizen utility",
      "Secure backend data schema for municipal fee calculations"
    ],
    githubUrl: "https://github.com/darsanipriya-13",
    liveDemoUrl: "https://github.com/darsanipriya-13",
    isLiveDemoAvailable: false,
    accentColor: "from-indigo-500 to-purple-600",
    badge: "Civic Utility Concept",
    metrics: [
      { label: "Focus", value: "Civic Digital Infrastructure" },
      { label: "Architecture", value: "Full Stack Utility" },
      { label: "Status", value: "Design Concept" }
    ]
  }
];

export const projectFilterCategories = [
  "All Projects",
  "AI / ML",
  "Generative AI",
  "Web Development",
  "Full Stack"
];
