import React, { useState } from 'react';
import { 
  Coffee, 
  FileCode2, 
  Code, 
  Palette, 
  Zap, 
  Atom, 
  ShieldCheck, 
  Brain, 
  Network, 
  MessageSquareCode, 
  Activity, 
  SearchCode, 
  Layers, 
  Sparkles, 
  Database, 
  Cpu, 
  Server, 
  Workflow, 
  Terminal, 
  LayoutDashboard, 
  Bot, 
  Boxes, 
  GitBranch, 
  Laptop, 
  CloudRain,
  CheckCircle
} from 'lucide-react';
import { skillsCategories } from '../data/skillsData';
import type { SkillItem } from '../data/skillsData';
import { GithubIcon } from './Icons';

// Map icon string to component
const iconMap: Record<string, React.ReactNode> = {
  Coffee: <Coffee className="w-5 h-5 text-amber-400" />,
  FileCode2: <FileCode2 className="w-5 h-5 text-blue-400" />,
  Code: <Code className="w-5 h-5 text-orange-400" />,
  Palette: <Palette className="w-5 h-5 text-cyan-400" />,
  Zap: <Zap className="w-5 h-5 text-yellow-400" />,
  Atom: <Atom className="w-5 h-5 text-cyan-300" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-blue-400" />,
  Brain: <Brain className="w-5 h-5 text-purple-400" />,
  Network: <Network className="w-5 h-5 text-pink-400" />,
  MessageSquareCode: <MessageSquareCode className="w-5 h-5 text-indigo-400" />,
  Activity: <Activity className="w-5 h-5 text-teal-400" />,
  SearchCode: <SearchCode className="w-5 h-5 text-cyan-400" />,
  Layers: <Layers className="w-5 h-5 text-blue-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-emerald-400" />,
  Database: <Database className="w-5 h-5 text-sky-400" />,
  Cpu: <Cpu className="w-5 h-5 text-violet-400" />,
  Server: <Server className="w-5 h-5 text-emerald-400" />,
  Workflow: <Workflow className="w-5 h-5 text-slate-300" />,
  Terminal: <Terminal className="w-5 h-5 text-rose-400" />,
  LayoutDashboard: <LayoutDashboard className="w-5 h-5 text-amber-400" />,
  Bot: <Bot className="w-5 h-5 text-cyan-400" />,
  Boxes: <Boxes className="w-5 h-5 text-indigo-400" />,
  GitBranch: <GitBranch className="w-5 h-5 text-orange-400" />,
  Github: <GithubIcon className="w-5 h-5 text-slate-200" />,
  Laptop: <Laptop className="w-5 h-5 text-blue-400" />,
  CloudRain: <CloudRain className="w-5 h-5 text-amber-300" />
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'programming', label: 'Programming' },
    { id: 'web-development', label: 'Web Development' },
    { id: 'ai-ml-genai', label: 'AI & GenAI' },
    { id: 'database', label: 'Databases' },
    { id: 'frameworks-tools', label: 'Tools & Frameworks' }
  ];

  const displayedCategories = selectedCategory === 'all'
    ? skillsCategories
    : skillsCategories.filter(cat => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40">
      
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Zap size={13} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills &amp; <span className="gradient-text-cyan">Expertise</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            A comprehensive, verified toolset spanning object-oriented software engineering, modern frontend &amp; cloud systems architecture, and practical deep learning &amp; Generative AI systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow-sm scale-105'
                    : 'glass-panel text-slate-300 hover:text-white hover:border-cyan-500/30'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Skill Categories Showcase */}
        <div className="space-y-12">
          {displayedCategories.map((cat) => (
            <div key={cat.id} className="space-y-5">
              
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-6 bg-cyan-400 rounded-full" />
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {cat.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {cat.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-400 max-w-md text-left sm:text-right">
                  {cat.description}
                </p>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {cat.skills.map((skill: SkillItem) => (
                  <div
                    key={skill.name}
                    className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5 border border-slate-800 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top icon and tag */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/60 shadow-inner group-hover:border-cyan-400/40 group-hover:scale-105 transition-all">
                          {iconMap[skill.icon] || <Code className="w-5 h-5 text-cyan-400" />}
                        </div>
                        <span className="text-[10px] font-mono text-cyan-400/90 bg-cyan-950/60 px-2 py-0.5 rounded-md border border-cyan-800/40">
                          Verified
                        </span>
                      </div>

                      {/* Skill Name */}
                      <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                        {skill.name}
                      </h4>

                      {/* Focus Area */}
                      <div className="text-xs font-semibold text-slate-300 mb-2">
                        {skill.focus}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-1.5 text-[11px] text-slate-400 group-hover:text-cyan-400 transition-colors">
                      <CheckCircle size={12} className="text-cyan-400" />
                      <span>Production Ready</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
