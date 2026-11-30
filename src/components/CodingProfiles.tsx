import React from 'react';
import { 
  Globe, 
  ArrowUpRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, HackerRankIcon } from './Icons';

export const CodingProfiles: React.FC = () => {
  return (
    <section id="profiles" className="py-24 relative overflow-hidden">
      
      {/* Background Subtle Ambience */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Globe size={13} />
            <span>Developer Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Coding &amp; <span className="gradient-text-cyan">Developer Profiles</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Direct verified profiles across open-source version control, algorithmic problem solving platforms, and professional networks.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: GITHUB */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-slate-800 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-700/10 rounded-full blur-xl -z-10 group-hover:bg-cyan-500/15 transition-all duration-300" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-700/80 text-white shadow-inner group-hover:scale-110 transition-transform">
                  <GithubIcon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                  Version Control
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                GitHub
              </h3>
              <p className="text-xs font-mono text-cyan-400 mb-4 truncate">
                @darsanipriya-13
              </p>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Repository showcase featuring deep learning pipelines, RAG chatbots, SMS classification models, and full-stack React projects.
              </p>

              <div className="space-y-1.5 pt-3 border-t border-slate-800 text-xs text-slate-300 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Public Repos:</span>
                  <span className="font-semibold text-slate-100">Multiple Active Projects</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Primary Languages:</span>
                  <span className="font-mono text-cyan-400">Python, TypeScript, Java</span>
                </div>
              </div>
            </div>

            <a
              href={portfolioData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center gap-2 group-hover:border-cyan-500/50 transition-all cursor-pointer"
            >
              <span>Visit GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Card 2: LEETCODE */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-slate-800 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-xl -z-10 group-hover:bg-yellow-500/20 transition-all duration-300" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-700/80 text-yellow-500 shadow-inner group-hover:scale-110 transition-transform">
                  <LeetCodeIcon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                  DSA Practice
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors mb-1">
                LeetCode
              </h3>
              <p className="text-xs font-mono text-yellow-400/90 mb-4 truncate">
                @darsanipriya_13
              </p>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Practicing algorithmic problem solving, array manipulations, recursion, two-pointer techniques, and data structures.
              </p>

              <div className="space-y-1.5 pt-3 border-t border-slate-800 text-xs text-slate-300 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Problem Solving:</span>
                  <span className="font-semibold text-slate-100">Active Solver</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Focus Areas:</span>
                  <span className="font-mono text-yellow-400">Arrays, Strings, HashMaps</span>
                </div>
              </div>
            </div>

            <a
              href={portfolioData.socialLinks.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center gap-2 group-hover:border-yellow-500/50 transition-all cursor-pointer"
            >
              <span>Visit LeetCode</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Card 3: LINKEDIN */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-slate-800 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-xl -z-10 group-hover:bg-blue-600/20 transition-all duration-300" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-700/80 text-blue-400 shadow-inner group-hover:scale-110 transition-transform">
                  <LinkedinIcon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Network
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-1">
                LinkedIn
              </h3>
              <p className="text-xs font-mono text-blue-400 mb-4 truncate">
                in/darsanipriya13
              </p>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Professional network showcasing verified skill badges, academic posts, symposium participations, and software career updates.
              </p>

              <div className="space-y-1.5 pt-3 border-t border-slate-800 text-xs text-slate-300 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Status:</span>
                  <span className="font-semibold text-emerald-400">Open to Internships</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Location:</span>
                  <span className="text-slate-200">Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <a
              href={portfolioData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Card 4: HACKERRANK (Official Profile) */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-slate-800 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/10 rounded-full blur-xl -z-10 group-hover:bg-emerald-600/20 transition-all duration-300" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <a
                  href={portfolioData.socialLinks.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-slate-900 border border-slate-700/80 text-emerald-400 shadow-inner hover:scale-110 transition-transform cursor-pointer"
                  aria-label="HackerRank Profile Icon"
                  title="Visit HackerRank Profile"
                >
                  <HackerRankIcon className="w-6 h-6" />
                </a>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Skill Hub
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors mb-1">
                <a
                  href={portfolioData.socialLinks.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  HackerRank
                </a>
              </h3>
              <p className="text-xs font-mono text-emerald-400 mb-4 truncate">
                <a
                  href={portfolioData.socialLinks.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  @darsanipriya13
                </a>
              </p>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Practicing programming logic, Java problem solving, Python challenges, and foundational coding benchmarks.
              </p>

              <div className="space-y-1.5 pt-3 border-t border-slate-800 text-xs text-slate-300 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Core Practice:</span>
                  <span className="font-semibold text-slate-100">Java &amp; Python</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Profile Status:</span>
                  <span className="font-mono text-emerald-400">Verified Profile</span>
                </div>
              </div>
            </div>

            <a
              href={portfolioData.socialLinks.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center gap-2 group-hover:border-emerald-500/50 transition-all cursor-pointer"
            >
              <span>Visit HackerRank</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
