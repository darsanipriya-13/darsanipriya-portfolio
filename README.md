# Darsani Priya RJ — Personal Portfolio Website

A premium, modern, responsive, and recruiter-ready personal portfolio website for **Darsani Priya RJ** — Third-Year Computer Science and Engineering Student at Nandha Engineering College (Autonomous), specializing in Software Development, Artificial Intelligence, Machine Learning, Generative AI, and AI Engineering.

---

## 🌟 Visual Identity & Design Highlights

- **Theme Palette:** Deep midnight navy background (`#060911` / `#0A0F1D`), electric blue highlights (`#3B82F6`), cyan gradient accents (`#06B6D4` / `#22D3EE`), and crisp typography.
- **Glassmorphism & Glow:** Subtle frosted glass panels, ambient blur halos, and refined glowing borders.
- **Micro-Interactions & Motion:**
  - Typewriter role rotation in the Hero section.
  - Interactive Reading Progress Bar at the top of the viewport.
  - Active section navigation tracker.
  - Interactive Case Study & Details Modals for Featured Projects.
  - Certificate & Badge Preview Modal with verification links.
  - Dark / Light mode toggle with localStorage persistence.
  - Functional Contact Form with client validation and simulated transmission feedback.
  - ATS-friendly single-column resume viewer + direct PDF download button.

---

## 📂 Project Architecture

```
darsani-portfolio/
├── public/
│   ├── certificates/          # SVG & image assets for certificates & badges
│   │   ├── aws-ai.svg
│   │   ├── genai-internship.svg
│   │   ├── badge-python.svg
│   │   └── deep-learning.svg
│   ├── images/
│   │   └── avatar.svg         # Profile photo placeholder (drop your photo here)
│   ├── favicon.svg            # Custom DP monogram favicon
│   └── resume.pdf             # Downloadable & viewable ATS resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky header, progress bar, mobile drawer, theme toggle
│   │   ├── Hero.tsx           # Headline, typewriter roles, CTA buttons, avatar card
│   │   ├── About.tsx          # 2-column narrative, 3 focus areas, "Know More" modal
│   │   ├── Skills.tsx         # Categorized skills (no invented percentages), category tabs
│   │   ├── Projects.tsx       # 5 featured projects, case study modal, filters
│   │   ├── Education.tsx      # Academic timeline, Nandha Engineering College, coursework
│   │   ├── Certifications.tsx # Verifiable certificates & LinkedIn badges showcase
│   │   ├── Achievements.tsx   # Hackathon milestones, paper presentations, symposiums
│   │   ├── CodingProfiles.tsx # GitHub, LeetCode, LinkedIn, HackerRank cards
│   │   ├── Resume.tsx         # ATS single-column resume viewer & PDF download action
│   │   ├── Contact.tsx        # Contact info, social links, validated interactive form
│   │   ├── Footer.tsx         # Multi-column footer, quick navigation, back-to-top
│   │   └── Icons.tsx          # Official SVG brand icons (GitHub, LinkedIn, LeetCode, etc.)
│   ├── data/
│   │   ├── portfolioData.ts   # Centralized personal info, links, bio
│   │   ├── skillsData.ts      # Categorized technical toolset
│   │   ├── projectsData.ts    # Featured projects, problem statements, features, URLs
│   │   ├── certificationsData.ts # Credentials, badges, issuers, verification links
│   │   └── achievementsData.ts   # Milestones, competitions, hackathons
│   ├── App.tsx                # Master component & theme provider
│   ├── main.tsx               # React root entry
│   └── index.css              # Tailwind directives & glassmorphism utilities
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                # Vercel deployment configuration
└── vite.config.ts
```

---

## 🛠️ How to Customize Your Content

All personal data, links, projects, and certifications are stored centrally in `src/data/` so you can update them without touching the UI components:

1. **Personal Information & Profile Links:**
   - File: `src/data/portfolioData.ts`
   - Update your email, phone, location, LinkedIn, GitHub, LeetCode, and HackerRank profile URL.

2. **Certifications & LinkedIn Badges:**
   - File: `src/data/certificationsData.ts`
   - Add new certificates, issue dates, and verification links.
   - Drop certificate images into `public/certificates/`.

3. **Featured Projects:**
   - File: `src/data/projectsData.ts`
   - Update GitHub repositories and deployed application URLs for WattWise AI, SMS Spam Detection, College AI Assistant, ResearchLens, and Divine Pooja Store.

4. **Achievements & Hackathons:**
   - File: `src/data/achievementsData.ts`
   - Add your hackathon awards, symposium recognitions, and presentation proofs.

5. **Profile Picture:**
   - Place your portrait image into `public/images/profile.jpg` or replace `public/images/avatar.svg`.

6. **Resume PDF:**
   - Replace `public/resume.pdf` with your latest updated resume PDF file anytime.

---

## 🚀 Running Locally

```bash
# 1. Navigate to the project directory
cd darsani-portfolio

# 2. Install dependencies (if not already installed)
npm install

# 3. Start development server
npm run dev

# 4. Open in browser: http://localhost:5173
```

---

## 🌐 Deploying to Vercel (Recruiter-Ready)

### Option A: Via GitHub (Recommended)
1. Push this repository to your GitHub account (`github.com/darsanipriya-13/portfolio`).
2. Log in to [vercel.com](https://vercel.com).
3. Click **"Add New Project"** and import your portfolio repository.
4. Framework Preset will auto-detect as **Vite**.
5. Click **"Deploy"**. Your website will be live with a free custom `vercel.app` URL and HTTPS!

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel
```
