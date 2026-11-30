import React, { useState } from 'react';
import { 
  Code2, 
  BrainCircuit, 
  Sparkles, 
  GraduationCap, 
  MapPin, 
  CheckCircle2, 
  Compass, 
  BookOpen, 
  ChevronRight,
  Info,
  X
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const About: React.FC = () => {
  const [showKnowMoreModal, setShowKnowMoreModal] = useState(false);

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Compass size={13} />
            <span>Discover My Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text-cyan">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Profile Card & Quick Bio Stats */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl -z-10 group-hover:bg-cyan-500/20 transition-all duration-500" />
              
              <div className="relative mb-6">
                <div className="p-[2px] rounded-2xl bg-gradient-to-tr from-cyan-500/50 via-blue-500/30 to-indigo-500/50 shadow-md overflow-hidden">
                  <img
                    src="/images/profile.jpg"
                    alt="Darsani Priya RJ"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/avatar.svg';
                    }}
                    className="w-full h-72 sm:h-80 object-cover object-center rounded-[14px] group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-950/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-cyan-500/30 text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-cyan-400" />
                  <span>Student &bull; Developer</span>
                </div>
              </div>

              {/* Quick Bio Info List */}
              <div className="space-y-3.5 text-sm">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="p-2 rounded-lg bg-slate-800/80 text-cyan-400">
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Institution</div>
                    <div className="font-semibold text-slate-100">{portfolioData.college}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300">
                  <div className="p-2 rounded-lg bg-slate-800/80 text-blue-400">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Program &amp; Year</div>
                    <div className="font-semibold text-slate-100">{portfolioData.degree} in CSE ({portfolioData.currentYear})</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300">
                  <div className="p-2 rounded-lg bg-slate-800/80 text-teal-400">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Location</div>
                    <div className="font-semibold text-slate-100">{portfolioData.location}</div>
                  </div>
                </div>
              </div>

              {/* Know More Button */}
              <button
                onClick={() => setShowKnowMoreModal(true)}
                className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Info size={14} />
                <span>Know More About My Journey</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Right Column: Narrative, Career Objective, Highlighted Interests */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Professional Introduction Block */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
                <span>Professional Profile</span>
              </h3>
              
              <blockquote className="border-l-4 border-cyan-500/80 pl-4 py-1 italic text-slate-300 text-base leading-relaxed mb-6 font-normal">
                "{portfolioData.introduction}"
              </blockquote>

              <div className="bg-slate-900/60 rounded-2xl p-5 border border-slate-800">
                <h4 className="text-xs uppercase font-mono tracking-wider text-cyan-400 font-semibold mb-2">
                  Career Objective
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {portfolioData.careerObjective}
                </p>
              </div>
            </div>

            {/* Three Highlighted Core Interests */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles size={18} className="text-cyan-400" />
                <span>Primary Technical Focus Areas</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {portfolioData.interests.map((interest, idx) => {
                  const getIcon = () => {
                    if (idx === 0) return <Code2 size={20} className="text-cyan-400" />;
                    if (idx === 1) return <BrainCircuit size={20} className="text-blue-400" />;
                    return <Sparkles size={20} className="text-indigo-400" />;
                  };

                  return (
                    <div
                      key={interest.title}
                      className="glass-panel glass-panel-hover rounded-2xl p-5 border border-slate-800/80 flex flex-col justify-between"
                    >
                      <div>
                        <div className="p-2.5 rounded-xl bg-slate-800/60 w-fit mb-3.5">
                          {getIcon()}
                        </div>
                        <h4 className="text-sm font-bold text-slate-100 mb-2 leading-snug">
                          {interest.title}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {interest.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Values & Technical Mindset Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
                <div className="text-xs font-semibold text-cyan-400 uppercase font-mono mb-1">
                  Practical Project Orientation
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Belief in learning by building. Translating theoretical algorithmic models into interactive web tools, user interfaces, and deployable systems.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
                <div className="text-xs font-semibold text-blue-400 uppercase font-mono mb-1">
                  Continuous Learning Mindset
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Consistently staying ahead in rapidly evolving AI paradigms, from classic neural networks to modern RAG architectures and distributed full-stack apps.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* "Know More" Detailed Modal */}
      {showKnowMoreModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-cyan-500/30 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setShowKnowMoreModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
                <Info size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Know More About Darsani Priya</h3>
                <p className="text-xs text-slate-400">Academic Background &amp; Engineering Philosophy</p>
              </div>
            </div>

            <div className="space-y-5 text-sm text-slate-300">
              <div>
                <h4 className="font-semibold text-white text-base mb-2 flex items-center gap-2">
                  <GraduationCap size={16} className="text-cyan-400" />
                  <span>Academic Trajectory</span>
                </h4>
                <p className="leading-relaxed text-slate-300 text-xs sm:text-sm">
                  Currently pursuing a Bachelor of Engineering in Computer Science and Engineering at <strong>Nandha Engineering College (Autonomous)</strong>. Maintaining consistent academic focus across data structures, algorithms, relational databases, neural network systems, and software engineering methodologies.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white text-base mb-2 flex items-center gap-2">
                  <BrainCircuit size={16} className="text-blue-400" />
                  <span>Technical Evolution</span>
                </h4>
                <div className="space-y-2.5">
                  {portfolioData.technicalJourney.map((step) => (
                    <div key={step.title} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                      <div className="font-semibold text-xs text-cyan-300 mb-1">{step.title}</div>
                      <div className="text-xs text-slate-400 leading-relaxed">{step.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-white text-base mb-2 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span>Recruiter Summary</span>
                </h4>
                <p className="leading-relaxed text-slate-300 text-xs sm:text-sm">
                  Ready for Software Developer, AI/ML Engineer, and AI Engineer internships, entry-level engineering roles, and innovation-driven team opportunities. Equipped with practical project portfolios and strong collaborative communication.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setShowKnowMoreModal(false)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
