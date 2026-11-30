import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileDown, 
  Send, 
  Sparkles, 
  Brain, 
  ChevronDown, 
  Terminal,
  Code2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, HackerRankIcon } from './Icons';

export const Hero: React.FC = () => {
  const roles = portfolioData.roles;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Smooth typewriter effect for roles
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentRole) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(120);
    } else {
      timer = setTimeout(() => {
        const nextText = isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1);
        setDisplayText(nextText);
        setTypingSpeed(isDeleting ? 40 : 90);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex, roles, typingSpeed]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 76;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background Ambience: Subtle Gradient Glow Orbs & Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-cyan-600/15 via-blue-600/15 to-indigo-600/10 rounded-full blur-[120px] -z-10 animate-pulse-slow" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10" />
        
        {/* Subtle Tech Grid Lines */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Role, Intro, CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status / Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-medium text-cyan-400 mb-6 shadow-glow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
              <span>Available for Software &amp; AI Opportunities</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-4">
              Hi, I'm <span className="gradient-text-cyan">{portfolioData.fullName}</span>
            </h1>

            {/* Subheading */}
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-200 mb-4 tracking-tight">
              Building Intelligent Solutions Through Code &amp; Innovation.
            </h2>

            {/* Animated Typing Text */}
            <div className="flex items-center gap-2 h-10 mb-6 font-mono text-lg sm:text-xl text-cyan-300">
              <span className="text-slate-400">&gt;</span>
              <span className="font-semibold text-cyan-400">{displayText}</span>
              <span className="w-2.5 h-6 bg-cyan-400 inline-block animate-pulse ml-0.5" />
            </div>

            {/* Introduction paragraph */}
            <p className="text-base sm:text-lg text-slate-300 dark:text-slate-300 max-w-2xl leading-relaxed mb-8">
              {portfolioData.heroIntro}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <button
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 shadow-glow-md hover:shadow-glow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowRight size={17} />
              </button>

              <a
                href="/resume.pdf"
                download="Darsani_Priya_RJ_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 glass-panel border border-slate-700 hover:border-cyan-500/50 hover:text-white transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-sm"
              >
                <FileDown size={17} className="text-cyan-400" />
                <span>Download My Resume</span>
              </a>

              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
              >
                <Send size={16} />
                <span>Let's Connect</span>
              </button>
            </div>

            {/* Quick Profile Shortcuts */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80 w-full">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-mono">
                Connect Directly:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={portfolioData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-white hover:border-cyan-400 hover:scale-110 transition-all shadow-sm"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                >
                  <GithubIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={portfolioData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-blue-400 hover:border-blue-400 hover:scale-110 transition-all shadow-sm"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={portfolioData.socialLinks.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-yellow-400 hover:border-yellow-400 hover:scale-110 transition-all shadow-sm"
                  aria-label="LeetCode Profile"
                  title="LeetCode Profile"
                >
                  <LeetCodeIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={portfolioData.socialLinks.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-emerald-400 hover:border-emerald-400 hover:scale-110 transition-all shadow-sm"
                  aria-label="HackerRank Profile"
                  title="HackerRank Profile"
                >
                  <HackerRankIcon className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-full max-w-md">

              {/* Glowing Halo around card */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-3xl blur-xl opacity-40 animate-pulse-slow" />

              {/* Main Profile Showcase Card */}
              <div className="relative glass-panel rounded-3xl p-6 sm:p-7 border border-cyan-500/25 shadow-2xl backdrop-blur-2xl">
                
                {/* Card Header Bar */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">darsani-priya.dev</span>
                </div>

                {/* Profile Image Container with Glowing Ring & Real Photo */}
                <div className="relative rounded-2xl overflow-hidden mb-6 aspect-square p-[2px] bg-gradient-to-tr from-cyan-500/60 via-blue-500/40 to-indigo-500/60 shadow-glow-md group">
                  <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-slate-900/90">
                    <img
                      src="/images/profile.jpg"
                      alt="Darsani Priya RJ"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/avatar.svg';
                      }}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient Overlay for visual depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

                    {/* Profile Name Pill (Center Aligned, Full Name) */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-cyan-400/40 text-center shadow-glow-sm z-20 flex items-center gap-1.5 whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping inline-block" />
                      <span className="text-xs font-extrabold tracking-widest text-white uppercase font-sans">
                        DARSANI PRIYA
                      </span>
                    </div>

                    {/* Corner / Bottom Info Bar with BATCH 2024-2028 */}
                    <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-xl bg-slate-950/90 backdrop-blur-md border border-cyan-500/30 flex items-center justify-between z-20">
                      <div className="flex items-center gap-2">
                        <Terminal size={14} className="text-cyan-400" />
                        <span className="text-xs font-mono text-slate-200">CSE Student &bull; Nandha</span>
                      </div>
                      <span className="text-[10px] uppercase font-mono font-bold text-cyan-400 tracking-wider">
                        BATCH 2024-2028
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Tech Badges */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                      <Sparkles size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100">Generative AI</div>
                      <div className="text-[10px] text-slate-400">LangChain &bull; RAG</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                      <Brain size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100">Deep Learning</div>
                      <div className="text-[10px] text-slate-400">LSTM &bull; NLP</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Floating Pill on Top Right */}
              <div className="absolute -top-4 -right-4 px-3.5 py-1.5 rounded-full bg-slate-900/95 border border-cyan-400/40 text-[11px] font-semibold text-cyan-300 shadow-glow-sm flex items-center gap-1.5 animate-float-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>AI &amp; GENERATIVE AI</span>
              </div>

              {/* Floating Pill on Bottom Left */}
              <div className="absolute -bottom-4 -left-4 px-3.5 py-1.5 rounded-full bg-slate-900/95 border border-blue-400/40 text-[11px] font-semibold text-blue-300 shadow-glow-sm flex items-center gap-1.5 animate-float-slow">
                <Code2 size={13} className="text-blue-400" />
                <span>Clean Scalable Code</span>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => scrollTo('about')}
            aria-label="Scroll down to About section"
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors group cursor-pointer"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase">Scroll Down</span>
            <ChevronDown size={18} className="animate-bounce text-cyan-400" />
          </button>
        </div>

      </div>
    </section>
  );
};
