/**
 * CENTRALIZED CERTIFICATIONS & PROFESSIONAL BADGES DATA
 * Darsani Priya RJ
 * Direct representation from verified credentials and technical workshops.
 */

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  institution?: string;
  department?: string;
  location?: string;
  fullLocation?: string;
  duration?: string;
  fullDuration?: string;
  internshipPeriod?: string;
  domain?: string;
  participant?: string;
  issueDate: string;
  dateLabel?: string;
  eventDate?: string;
  category: 
    | "Artificial Intelligence"
    | "Machine Learning"
    | "Generative AI"
    | "Cloud Computing"
    | "Programming"
    | "Web Development"
    | "Internship"
    | "Technical Badges"
    | "Other Certifications"
    | "Hackathon";
  categoryLabel?: string;
  secondaryCategories?: CertificationItem["category"][];
  description: string;
  achievement?: string;
  achievementBadge?: string;
  certificateType?: string;
  credentialId?: string;
  verificationUrl?: string;
  pdfUrl?: string;
  event?: string;
  image: string;
  badgeType?: "Certificate" | "Badge" | "Internship Completion" | "Training Program" | "Certificate of Participation" | "National Level Hackathon" | "Participation" | "Completed";
  skillsLearned: string[];
}

export const certificationCategories = [
  "All",
  "Hackathon",
  "Generative AI",
  "Artificial Intelligence",
  "Machine Learning",
  "Cloud Computing",
  "Programming",
  "Web Development",
  "Internship",
  "Technical Badges",
  "Other Certifications"
];

export const certificationsData: CertificationItem[] = [
  {
    id: "hackiton-2026-kpriet",
    title: "24 Hour National Level Hackathon – HackITon'26",
    issuer: "KPR Institute of Engineering and Technology",
    event: "24 Hour National Level Hackathon (HackITon'26) • Dept of IT & IEEE ITS",
    issueDate: "08–09 October 2026",
    category: "Hackathon",
    badgeType: "National Level Hackathon",
    description:
      "Participated in the 24 Hour National Level Hackathon (HackITon'26), organized by the Department of Information Technology in association with IEEE Information Theory Society at KPR Institute of Engineering and Technology.",
    pdfUrl: "/certificates/hackiton-2026.pdf",
    image: "/certificates/hackiton-2026.png",
    skillsLearned: [
      "24-Hour Rapid Prototyping",
      "Collaborative Problem Solving",
      "Full-Stack Innovation",
      "Hackathon Architecture & Pitch"
    ]
  },
  {
    id: "hackathon-2026-nandha",
    title: "Hackathon'26 – Final Round Participant",
    issuer: "Nandha Engineering College",
    institution: "Nandha Engineering College (Autonomous)",
    department: "Computer Science and Engineering (CSE)",
    event: "Hackathon'26",
    issueDate: "February 2026",
    eventDate: "5 February 2026",
    category: "Hackathon",
    badgeType: "Participation",
    achievementBadge: "FINAL ROUND",
    certificateType: "Certificate of Participation",
    achievement: "Successfully reached the Final Round of Hackathon'26.",
    description:
      "Participated in Hackathon'26 organized at Nandha Engineering College (Autonomous), demonstrating technical knowledge, teamwork, innovation and problem-solving abilities. Successfully advanced to the final round of the hackathon.",
    image: "/certificates/hackathon-2026-nandha.jpeg",
    skillsLearned: [
      "Problem Solving",
      "Teamwork & Collaboration",
      "Innovation",
      "Technical Prototyping"
    ]
  },
  {
    id: "ats-generative-ai-internship-2026",
    title: "Generative Artificial Intelligence Internship",
    issuer: "Accent Techno Soft (ATS)",
    location: "Coimbatore, Tamil Nadu",
    fullLocation: "Coimbatore, Tamil Nadu, India",
    domain: "Generative Artificial Intelligence (GenAI)",
    duration: "15 Days",
    fullDuration: "15-Day Internship",
    internshipPeriod: "23 June 2026 – 09 July 2026",
    participant: "Darsani Priya RJ",
    issueDate: "11 July 2026",
    dateLabel: "Issued",
    category: "Internship",
    categoryLabel: "Internship / Generative AI",
    secondaryCategories: ["Generative AI"],
    badgeType: "Completed",
    achievementBadge: "GENAI INTERNSHIP",
    certificateType: "Certificate of Completion",
    description:
      "Successfully completed a 15-day internship training program in Generative Artificial Intelligence at Accent Techno Soft (ATS), Coimbatore, gaining exposure to Generative AI concepts, emerging AI technologies and practical learning through structured internship training.",
    image: "/certificates/ats-generative-ai-internship-2026.jpeg",
    skillsLearned: [
      "Generative Artificial Intelligence",
      "Generative AI Concepts",
      "Emerging AI Technologies",
      "Structured Internship Training"
    ]
  },
  {
    id: "building-llms-scratch-kct",
    title: "Building LLMs from Scratch – A Hands-on Workshop on LLMs, GenAI & Prompt Engineering",
    issuer: "Kumaraguru Institutions, Coimbatore",
    event: "YUGAM 2026 – A Mega Techno Cultural Fest",
    issueDate: "03 March 2026",
    category: "Generative AI",
    badgeType: "Certificate of Participation",
    description:
      "Participated in a hands-on technical workshop covering Large Language Models (LLMs), Generative AI and Prompt Engineering during YUGAM 2026 at Kumaraguru Institutions, Coimbatore.",
    pdfUrl: "/certificates/building-llms-from-scratch.pdf",
    image: "/certificates/building-llms-from-scratch.png",
    skillsLearned: [
      "Large Language Models (LLMs)",
      "Generative AI",
      "Prompt Engineering",
      "Transformer Architectures",
      "Self-Attention"
    ]
  },
  {
    id: "scaler-genai-data-scientist",
    title: "How is GenAI Changing the Role of a Data Scientist?",
    issuer: "Scaler Masterclass",
    event: "Masterclass on How is GenAI Changing the Role of a Data Scientist?",
    issueDate: "15 October 2026",
    category: "Generative AI",
    badgeType: "Certificate of Participation",
    description:
      "Participated in the Scaler Masterclass exploring how Generative AI is transforming the role of Data Scientists, including the evolving impact of AI technologies on data science workflows and practices.",
    credentialId: "MC4EPq-nCc",
    verificationUrl: "https://moonshot.scaler.com/s/sl/MC4EPq-nCc",
    pdfUrl: "/certificates/scaler-genai-data-scientist.pdf",
    image: "/certificates/scaler-genai-data-scientist.png",
    skillsLearned: [
      "Generative AI in Data Science",
      "AI Workflow Transformation",
      "Data Science Automation",
      "Modern AI Tools & LLMs"
    ]
  },
  {
    id: "generative-ai-prompt-engineering",
    title: "Generative AI & Prompt Engineering Workshop",
    issuer: "Industry Technical Workshop",
    issueDate: "2024",
    category: "Generative AI",
    description:
      "Specialized training in advanced prompt engineering strategies, contextual retrieval-augmented generation (RAG), vector databases, and LLM orchestration with LangChain.",
    credentialId: "GENAI-PE-2024",
    verificationUrl: "https://www.linkedin.com/in/darsanipriya13/",
    image: "/certificates/genai-internship.svg",
    badgeType: "Certificate",
    skillsLearned: [
      "Advanced Prompt Engineering",
      "Few-Shot & CoT Prompting",
      "Vector Similarity Search",
      "RAG Orchestration"
    ]
  },
  {
    id: "aws-ai-practitioner-training",
    title: "AWS AI Practitioner Training",
    issuer: "AWS / Training Provider",
    issueDate: "2024",
    category: "Cloud Computing",
    description:
      "Comprehensive training and preparation covering AWS AI and Machine Learning fundamentals, cloud infrastructure, foundational models, responsible AI, and AI workload architectures.",
    credentialId: "Training & Preparation Program",
    verificationUrl: "https://www.linkedin.com/in/darsanipriya13/",
    image: "/certificates/aws-ai.svg",
    badgeType: "Training Program",
    skillsLearned: [
      "AWS Cloud Fundamentals",
      "Machine Learning Workloads",
      "Foundation Models",
      "Responsible AI",
      "Cloud AI Deployment"
    ]
  },
  {
    id: "generative-ai-internship",
    title: "Generative AI Internship",
    issuer: "Internship Program / Host Organization",
    issueDate: "2024",
    category: "Internship",
    description:
      "Intensive hands-on practical experience developing Generative AI applications, exploring Large Language Models, prompt crafting, and integrating RAG vector retrieval pipelines.",
    credentialId: "GENAI-INT-2024",
    verificationUrl: "https://www.linkedin.com/in/darsanipriya13/",
    image: "/certificates/genai-internship.svg",
    badgeType: "Internship Completion",
    skillsLearned: [
      "Generative AI Workflows",
      "RAG Architecture",
      "Prompt Engineering",
      "Vector Embeddings",
      "LLM Application Integration"
    ]
  },
  {
    id: "linkedin-badge-python",
    title: "Python Skill Assessment",
    issuer: "LinkedIn Technical Assessments",
    issueDate: "Verified",
    category: "Technical Badges",
    description:
      "LinkedIn technical skill badge validating core competency in Python programming, standard library usage, data structures, and script execution.",
    credentialId: "LinkedIn Skill Badge",
    verificationUrl: "https://www.linkedin.com/in/darsanipriya13/",
    image: "/certificates/badge-python.svg",
    badgeType: "Badge",
    skillsLearned: [
      "Python 3",
      "Data Structures",
      "Object-Oriented Design",
      "File I/O & Modules"
    ]
  },
  {
    id: "deep-learning-nlp-specialization",
    title: "Deep Learning & Neural Networks Fundamentals",
    issuer: "Technical Training & Academic Coursework",
    issueDate: "2024",
    category: "Artificial Intelligence",
    description:
      "Rigorous coursework covering feedforward networks, backpropagation algorithms, Recurrent Neural Networks (LSTM), and text classification pipelines.",
    credentialId: "DL-NN-ACAD",
    verificationUrl: "https://www.linkedin.com/in/darsanipriya13/",
    image: "/certificates/deep-learning.svg",
    badgeType: "Certificate",
    skillsLearned: [
      "Deep Learning",
      "TensorFlow & Keras",
      "LSTM Architectures",
      "NLP Classification"
    ]
  }
];
