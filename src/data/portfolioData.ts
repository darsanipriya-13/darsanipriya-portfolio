/**
 * CENTRALIZED PERSONAL PORTFOLIO DATA
 * Darsani Priya RJ
 * All links and personal information can be easily updated in this file.
 */

export interface PersonalInfo {
  name: string;
  fullName: string;
  email: string;
  phone: string;
  formattedPhone: string;
  location: string;
  college: string;
  degree: string;
  department: string;
  currentYear: string;
  roles: string[];
  introduction: string;
  heroIntro: string;
  careerObjective: string;
  socialLinks: {
    github: string;
    linkedin: string;
    leetcode: string;
    hackerrank: string; // Editable field
    email: string;
    phone: string;
  };
  interests: {
    title: string;
    description: string;
    icon: string;
  }[];
  technicalJourney: {
    title: string;
    description: string;
  }[];
}

export const portfolioData: PersonalInfo = {
  name: "Darsani Priya",
  fullName: "Darsani Priya RJ",
  email: "darsanipriya13@gmail.com",
  phone: "+918870240480",
  formattedPhone: "+91 8870240480",
  location: "Tamil Nadu, India",
  college: "Nandha Engineering College (Autonomous), Erode",
  degree: "Bachelor of Engineering (B.E.)",
  department: "Computer Science and Engineering",
  currentYear: "Third-Year Student (Batch 2024–2028)",
  roles: [
    "Software Developer",
    "AI/ML Enthusiast",
    "Generative AI Developer",
    "AI Engineer"
  ],
  introduction:
    "I am a third-year Computer Science and Engineering student passionate about Software Development, Artificial Intelligence, Machine Learning and Generative AI. I enjoy transforming innovative ideas into practical applications through programming and modern technologies. I have hands-on experience developing AI-powered applications, deep learning models, RAG-based systems and full-stack web applications. I am continuously improving my technical knowledge, problem-solving abilities and development skills.",
  heroIntro:
    "Passionate about developing intelligent applications, exploring emerging technologies and creating meaningful digital experiences.",
  careerObjective:
    "To become a skilled software professional by building innovative technology solutions, exploring emerging technologies and contributing to real-world software development projects.",
  socialLinks: {
    github: "https://github.com/darsanipriya-13",
    linkedin: "https://www.linkedin.com/in/darsanipriya13/",
    leetcode: "https://leetcode.com/u/darsanipriya_13/",
    // HackerRank official profile URL:
    hackerrank: "https://www.hackerrank.com/profile/darsanipriya13",
    email: "mailto:darsanipriya13@gmail.com",
    phone: "tel:+918870240480"
  },
  interests: [
    {
      title: "Software Development",
      description:
        "Building robust, maintainable, and scalable software systems with clean architecture, object-oriented design, and modern development standards.",
      icon: "Code2"
    },
    {
      title: "Artificial Intelligence & Machine Learning",
      description:
        "Engineering predictive models, NLP classifiers, LSTM time-series networks, and data visualization pipelines using TensorFlow and Python.",
      icon: "BrainCircuit"
    },
    {
      title: "Generative AI & Intelligent Systems",
      description:
        "Designing retrieval-augmented generation (RAG) agents with LangChain, ChromaDB, and Ollama, paired with modern responsive React & TypeScript interfaces.",
      icon: "Sparkles"
    }
  ],
  technicalJourney: [
    {
      title: "Foundations in Computer Science",
      description:
        "Cultivated core computational rigor in algorithms, data structures, and object-oriented programming in Java and Python at Nandha Engineering College."
    },
    {
      title: "Hands-on Practical Engineering",
      description:
        "Transitioned theoretical concepts into production-grade projects: deep learning energy forecasting, SMS spam filtering, and an e-commerce platform with Supabase & Prisma."
    },
    {
      title: "Pioneering Generative AI & RAG",
      description:
        "Spearheaded contextual knowledge retrieval systems using vector databases (ChromaDB), Ollama LLMs, and LangChain to solve institutional knowledge retrieval problems."
    },
    {
      title: "Continuous Learning & Industry Vision",
      description:
        "Actively expanding skills in cloud computing (AWS AI Practitioner training), AI engineering, and enterprise architecture."
    }
  ]
};
