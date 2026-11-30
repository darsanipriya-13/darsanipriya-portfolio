import React, { useState, useEffect } from 'react';
import { 
  ExternalLink, 
  Layers, 
  CheckCircle2, 
  BrainCircuit, 
  ShoppingBag, 
  MessageSquare, 
  Activity, 
  BookOpen, 
  X,
  Code2,
  ChevronRight,
  ChevronLeft,
  Eye,
  Images,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { projectsData, projectFilterCategories } from '../data/projectsData';
import type { ProjectItem } from '../data/projectsData';
import { GithubIcon } from './Icons';

// Generate dynamic icon for project preview
const getProjectIcon = (id: string) => {
  switch (id) {
    case 'wattwise-ai':
      return <Activity className="w-12 h-12 text-cyan-400" />;
    case 'sms-spam-detection':
      return <MessageSquare className="w-12 h-12 text-blue-400" />;
    case 'college-ai-assistant':
      return <BrainCircuit className="w-12 h-12 text-teal-400" />;
    case 'researchlens':
      return <BookOpen className="w-12 h-12 text-sky-400" />;
    case 'divine-pooja-store':
      return <ShoppingBag className="w-12 h-12 text-purple-400" />;
    default:
      return <Code2 className="w-12 h-12 text-cyan-400" />;
  }
};

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [galleryProject, setGalleryProject] = useState<ProjectItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Keyboard navigation for gallery modal
  useEffect(() => {
    if (!galleryProject || !galleryProject.gallery) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGalleryProject(null);
        setIsZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setGalleryIndex((prev) => 
          prev === 0 ? galleryProject.gallery!.length - 1 : prev - 1
        );
        setIsZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setGalleryIndex((prev) => 
          prev === galleryProject.gallery!.length - 1 ? 0 : prev + 1
        );
        setIsZoomed(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [galleryProject]);

  const filteredProjects = activeFilter === 'All Projects'
    ? projectsData
    : projectsData.filter(p => p.filterCategories.includes(activeFilter));

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Layers size={13} />
            <span>Real-World Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Featured <span className="gradient-text-cyan">Projects</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Practical applications integrating Deep Learning architectures, Retrieval-Augmented Generation (RAG), and modern full-stack systems.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {projectFilterCategories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-slate-800 flex flex-col justify-between group"
            >
              <div>
                {/* Visual Thumbnail Banner */}
                <div 
                  className="relative h-48 bg-slate-950 overflow-hidden border-b border-slate-800 flex items-center justify-center cursor-pointer group/thumb"
                  onClick={() => {
                    if (project.gallery && project.gallery.length > 0) {
                      setGalleryProject(project);
                      setGalleryIndex(0);
                      setIsZoomed(false);
                    } else {
                      setSelectedProject(project);
                    }
                  }}
                >
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Gradient overlay for readability & contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

                      {/* Hover Overlay with View Gallery */}
                      {project.gallery && project.gallery.length > 0 && (
                        <div className="absolute inset-0 bg-cyan-950/60 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold">
                          <Eye size={16} className="text-cyan-400" />
                          <span>View Screenshots ({project.gallery.length})</span>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div 
                        className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage: `linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)`,
                          backgroundSize: '20px 20px'
                        }}
                      />

                      {/* Gradient Halo */}
                      <div className={`absolute w-32 h-32 rounded-full bg-gradient-to-r ${project.accentColor} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`} />

                      {/* Dynamic Project Graphic */}
                      <div className="relative z-10 p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 shadow-glow-sm group-hover:scale-110 transition-transform duration-300">
                        {getProjectIcon(project.id)}
                      </div>
                    </>
                  )}

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 text-[11px] font-semibold text-cyan-300 shadow-sm">
                    {project.category}
                  </div>

                  {/* Badge */}
                  <div className="absolute top-4 right-4 z-10 px-2.5 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-300">
                    {project.badge}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-xs text-slate-400 mb-4 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Problem Statement Snippet */}
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 mb-5">
                    <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 block mb-1">
                      Problem Addressed:
                    </span>
                    <p className="text-xs text-slate-300 line-clamp-2 italic">
                      "{project.problemStatement}"
                    </p>
                  </div>

                  {/* Key Features List */}
                  <div className="space-y-1.5 mb-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                      Key Highlights:
                    </div>
                    {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 size={13} className="text-cyan-400 mt-0.5 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 border-t border-slate-800/60 mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Details &amp; Metrics</span>
                    <ChevronRight size={14} />
                  </button>

                  {project.gallery && project.gallery.length > 0 && (
                    <button
                      onClick={() => {
                        setGalleryProject(project);
                        setGalleryIndex(0);
                        setIsZoomed(false);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 bg-slate-900/90 border border-slate-700/80 hover:text-white hover:border-cyan-400 transition-all cursor-pointer shadow-sm"
                      title="View Project Screenshots Gallery"
                    >
                      <Images size={12} className="text-cyan-400" />
                      <span>Screenshots</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-cyan-400 transition-all cursor-pointer"
                    aria-label={`View ${project.title} on GitHub`}
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>

                  {project.isLiveDemoAvailable ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all cursor-pointer"
                      title="Live Deployed Demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  ) : (
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-500 hover:text-slate-400 transition-all cursor-pointer"
                      title="Demo Preview &amp; Info"
                    >
                      <ExternalLink size={16} />
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Full Project Detail Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-cyan-500/30 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                {selectedProject.category}
              </span>
              <span className="text-xs font-mono text-slate-400">
                Case Study
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              {selectedProject.title}
            </h3>
            <p className="text-sm font-medium text-cyan-400 mb-6">
              {selectedProject.subtitle}
            </p>

            {/* Problem Statement Box */}
            <div className="mb-6 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <h4 className="text-xs font-mono uppercase font-bold text-cyan-400 mb-2">
                Problem Statement:
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProject.problemStatement}
              </p>
            </div>

            {/* Screenshots Gallery Strip if available */}
            {selectedProject.gallery && selectedProject.gallery.length > 0 && (
              <div className="mb-6 p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-cyan-400">
                    <Images size={14} />
                    <span>Application Screenshots ({selectedProject.gallery.length})</span>
                  </div>
                  <button
                    onClick={() => {
                      setGalleryProject(selectedProject);
                      setGalleryIndex(0);
                      setIsZoomed(false);
                    }}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Interactive Gallery</span>
                    <ChevronRight size={13} />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {selectedProject.gallery.map((imgItem, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setGalleryProject(selectedProject);
                        setGalleryIndex(idx);
                        setIsZoomed(false);
                      }}
                      className="group relative rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 aspect-video bg-slate-950 transition-all cursor-pointer shadow-sm"
                    >
                      <img
                        src={imgItem.url}
                        alt={imgItem.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent transition-colors" />
                      <div className="absolute bottom-1 left-1.5 right-1.5 text-[10px] text-slate-200 truncate font-mono bg-slate-900/90 px-1.5 py-0.5 rounded">
                        {idx + 1}. {imgItem.title.split('—')[1]?.trim() || imgItem.title}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Metrics */}
            {selectedProject.metrics && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 text-center">
                    <div className="text-[10px] text-slate-400 uppercase font-mono">{m.label}</div>
                    <div className="text-xs font-bold text-white mt-1">{m.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Detailed Features */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-white mb-3">
                Comprehensive Technical Features:
              </h4>
              <div className="space-y-2">
                {selectedProject.keyFeatures.map((feat, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                Technologies Employed:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-xl text-xs font-mono bg-slate-900 border border-cyan-500/20 text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Open GitHub Repository</span>
              </a>

              <div className="flex items-center gap-2">
                {!selectedProject.isLiveDemoAvailable && (
                  <span className="text-[11px] text-slate-400 italic">
                    (Live hosting URL configurable in projectsData.ts)
                  </span>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Interactive Project Screenshots Gallery Modal */}
      {galleryProject && galleryProject.gallery && galleryProject.gallery.length > 0 && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => {
            setGalleryProject(null);
            setIsZoomed(false);
          }}
        >
          <div 
            className="glass-panel rounded-3xl max-w-4xl w-full p-4 sm:p-6 border border-cyan-500/30 shadow-2xl relative max-h-[95vh] flex flex-col justify-between overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gallery Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                  {galleryProject.title}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Screenshot {galleryIndex + 1} of {galleryProject.gallery.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsZoomed(!isZoomed)}
                  className={`p-2 rounded-xl transition-colors cursor-pointer ${
                    isZoomed 
                      ? 'bg-cyan-500 text-white' 
                      : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                  aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                  title={isZoomed ? "Reset zoom" : "Zoom in"}
                >
                  {isZoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                </button>

                <button
                  onClick={() => {
                    setGalleryProject(null);
                    setIsZoomed(false);
                  }}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                  aria-label="Close gallery"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Main Image Display Area with Navigation Arrows */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] max-h-[60vh] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center p-2">
              <img
                src={galleryProject.gallery[galleryIndex].url}
                alt={galleryProject.gallery[galleryIndex].title}
                className={`max-w-full max-h-full object-contain rounded-lg transition-transform duration-300 ${
                  isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              />

              {/* Prev Button */}
              <button
                onClick={() => {
                  setGalleryIndex((prev) => 
                    prev === 0 ? galleryProject.gallery!.length - 1 : prev - 1
                  );
                  setIsZoomed(false);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-cyan-600 text-white border border-slate-700 hover:border-cyan-400 transition-all shadow-lg backdrop-blur-sm cursor-pointer"
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={18} />
              </button>

              {/* Next Button */}
              <button
                onClick={() => {
                  setGalleryIndex((prev) => 
                    prev === galleryProject.gallery!.length - 1 ? 0 : prev + 1
                  );
                  setIsZoomed(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-cyan-600 text-white border border-slate-700 hover:border-cyan-400 transition-all shadow-lg backdrop-blur-sm cursor-pointer"
                aria-label="Next screenshot"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Image Details Caption */}
            <div className="pt-3 pb-2 text-center">
              <h4 className="text-sm font-bold text-white mb-0.5">
                {galleryProject.gallery[galleryIndex].title}
              </h4>
              <p className="text-xs text-slate-300 max-w-2xl mx-auto">
                {galleryProject.gallery[galleryIndex].caption}
              </p>
            </div>

            {/* Bottom Thumbnails Strip */}
            <div className="flex items-center justify-center gap-2 pt-2 border-t border-slate-800">
              {galleryProject.gallery.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setGalleryIndex(idx);
                    setIsZoomed(false);
                  }}
                  className={`w-16 sm:w-20 aspect-video rounded-lg overflow-hidden border transition-all cursor-pointer ${
                    galleryIndex === idx 
                      ? 'border-cyan-400 ring-2 ring-cyan-400/30 scale-105' 
                      : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
