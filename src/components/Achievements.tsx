import React, { useState } from 'react';
import { 
  Trophy, 
  ExternalLink, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  Medal
} from 'lucide-react';
import { achievementsData } from '../data/achievementsData';
import type { AchievementItem } from '../data/achievementsData';

export const Achievements: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const categories = [
    'All',
    'Hackathon',
    'Project Presentation',
    'Internship Accomplishment',
    'Academic Achievement',
    'Coding Milestone'
  ];

  const filteredAchievements = selectedFilter === 'All'
    ? achievementsData
    : achievementsData.filter(a => a.category === selectedFilter);

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-slate-950/40">
      
      {/* Background Ambience */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Trophy size={13} />
            <span>Milestones &amp; Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Achievements &amp; <span className="gradient-text-cyan">Milestones</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Key milestones in hackathons, academic presentations, technical symposiums, and engineering practice.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = selectedFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow-sm scale-105'
                    : 'glass-panel text-slate-300 hover:text-white hover:border-cyan-500/30'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((item: AchievementItem) => (
            <div
              key={item.id}
              className="glass-panel glass-panel-hover rounded-3xl p-6 border border-slate-800 flex flex-col justify-between group"
            >
              <div>
                {/* Header Tag & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {item.badgeText}
                  </span>
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 group-hover:scale-110 transition-transform">
                    <Medal size={18} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2.5">
                  {item.title}
                </h3>

                {/* Organization & Date */}
                <div className="space-y-1 text-xs text-slate-400 mb-4">
                  <div className="flex items-center gap-2">
                    <Building2 size={13} className="text-cyan-400 shrink-0" />
                    <span className="text-slate-200 line-clamp-1">{item.organization}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={13} className="text-blue-400 shrink-0" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 size={13} className="text-cyan-400 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link if available */}
              {item.proofUrl && (
                <div className="mt-5 pt-3 border-t border-slate-800/60 flex justify-end">
                  <a
                    href={item.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>View Details / Proof</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
