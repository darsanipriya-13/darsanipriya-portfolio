import React from 'react';
import { 
  ArrowUp, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, HackerRankIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-midnight-950 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Column 1: Identity & Bio (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-white shadow-glow-sm">
                  <span className="text-sm font-extrabold">DP</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white tracking-tight">
                    {portfolioData.fullName}
                  </h3>
                  <p className="text-[11px] font-mono text-cyan-400">
                    B.E. Computer Science &bull; Nandha
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Passionate about Software Development, Artificial Intelligence and building innovative technology solutions.
              </p>
            </div>

            {/* Social Icons row */}
            <div className="flex items-center gap-2.5">
              <a
                href={portfolioData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-400 transition-all"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-blue-400 hover:border-blue-400 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-yellow-400 hover:border-yellow-400 transition-all"
                aria-label="LeetCode"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.socialLinks.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-400 transition-all"
                aria-label="HackerRank"
              >
                <HackerRankIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-4">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-1.5 py-1"
                >
                  <ChevronRight size={12} className="text-cyan-500/60" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Coding Profiles (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-4">
              Coding Profiles
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={portfolioData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-slate-400" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.socialLinks.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-yellow-400 transition-colors flex items-center gap-2"
                >
                  <LeetCodeIcon className="w-3.5 h-3.5 text-yellow-400" />
                  <span>LeetCode</span>
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.socialLinks.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <HackerRankIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>HackerRank</span>
                </a>
              </li>
              <li>
                <a
                  href={portfolioData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-blue-400 transition-colors flex items-center gap-2"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Details (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-4">
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Mail size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <a
                  href={portfolioData.socialLinks.email}
                  className="hover:text-cyan-400 transition-colors break-all"
                >
                  {portfolioData.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone size={14} className="text-blue-400 shrink-0 mt-0.5" />
                <a
                  href={portfolioData.socialLinks.phone}
                  className="hover:text-cyan-400 transition-colors"
                >
                  {portfolioData.formattedPhone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>{portfolioData.location}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back-to-Top Button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            Copyright &copy; 2026 {portfolioData.fullName}. All Rights Reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel border border-slate-700/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all cursor-pointer shadow-sm"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} className="text-cyan-400" />
          </button>
        </div>

      </div>
    </footer>
  );
};
