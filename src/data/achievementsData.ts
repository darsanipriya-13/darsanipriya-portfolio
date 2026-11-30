/**
 * CENTRALIZED ACHIEVEMENTS & MILESTONES DATA
 * Darsani Priya RJ
 * Direct representation from verified resume & academic milestones.
 */

export interface AchievementItem {
  id: string;
  title: string;
  category: 
    | "Hackathon"
    | "Technical Competition"
    | "Project Presentation"
    | "Internship Accomplishment"
    | "Technical Workshop"
    | "Academic Achievement"
    | "Coding Milestone";
  organization: string;
  date: string;
  description: string;
  badgeText: string;
  proofUrl?: string;
  image?: string;
  highlights: string[];
}

export const achievementsData: AchievementItem[] = [
  {
    id: "ideathon-participant",
    title: "Ideathon Participant",
    category: "Technical Competition",
    organization: "Innovation Forum & Technical Challenge",
    date: "2024",
    description:
      "Shortlisted through multiple rounds for architecting and presenting innovative solutions to real-world problem statements before technical panels.",
    badgeText: "Ideathon Finalist",
    proofUrl: "https://www.linkedin.com/in/darsanipriya13/",
    highlights: [
      "Shortlisted through competitive multiple evaluation rounds",
      "Pitched practical software and AI-based real-world solution",
      "Commended for structured problem analysis and presentation"
    ]
  },
  {
    id: "hackathon-26-finalist",
    title: "24 Hour National Level Hackathon – HackITon'26",
    category: "Hackathon",
    organization: "KPR Institute of Engineering and Technology (Dept of IT & IEEE ITS)",
    date: "08–09 October 2026",
    description:
      "Participated in the 24 Hour National Level Hackathon (HackITon'26), organized by the Department of Information Technology in association with IEEE Information Theory Society at KPR Institute of Engineering and Technology.",
    badgeText: "National Level Hackathon",
    proofUrl: "/certificates/hackiton-2026.pdf",
    image: "/certificates/hackiton-2026.png",
    highlights: [
      "Collaborated to design, prototype and build functional solutions in a 24-hour sprint",
      "Organized by Dept of IT in association with IEEE Information Theory Society",
      "Demonstrated working software architecture and pitched before evaluation panels"
    ]
  },
  {
    id: "academic-excellence-cse",
    title: "Consistent Academic Standing in Computer Science",
    category: "Academic Achievement",
    organization: "Department of CSE, Nandha Engineering College (Autonomous), Erode",
    date: "2024 – Present",
    description:
      "Maintaining dedicated academic performance across Data Structures, Object-Oriented Analysis, Machine Learning, and Software Engineering curriculums (Batch 2024–2028).",
    badgeText: "Academic Performer",
    highlights: [
      "Rigorous foundations in Java, Python, and SQL database systems",
      "Active participant in department coding competitions and workshops",
      "Pursuing continuous upskilling beyond traditional syllabus"
    ]
  },
  {
    id: "coding-profile-milestone",
    title: "Problem Solving & Algorithmic Practice",
    category: "Coding Milestone",
    organization: "LeetCode & Competitive Coding Platforms",
    date: "Ongoing",
    description:
      "Active problem solver practicing fundamental data structures, arrays, strings, two-pointer techniques, and algorithmic efficiency on LeetCode.",
    badgeText: "Problem Solver",
    proofUrl: "https://leetcode.com/u/darsanipriya_13/",
    highlights: [
      "Practicing Data Structures & Algorithms patterns",
      "Developing analytical thinking for technical recruitment interviews",
      "Public profile available on LeetCode (@darsanipriya_13)"
    ]
  }
];
