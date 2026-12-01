import React, { useState } from 'react';
import { 
  Award, 
  ExternalLink, 
  Calendar, 
  Building, 
  ShieldCheck, 
  Eye, 
  X, 
  Info,
  Download,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  Sparkles,
  GraduationCap,
  MapPin,
  Clock,
  User,
  Layers
} from 'lucide-react';
import { certificationsData, certificationCategories } from '../data/certificationsData';
import type { CertificationItem } from '../data/certificationsData';

export const Certifications: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [modalTab, setModalTab] = useState<'certificate' | 'details'>('certificate');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const openCertModal = (cert: CertificationItem, tab: 'certificate' | 'details' = 'certificate') => {
    setSelectedCert(cert);
    setModalTab(tab);
    setZoomLevel(1);
  };

  const closeCertModal = () => {
    setSelectedCert(null);
    setZoomLevel(1);
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 2.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.5, 1));
  const handleZoomReset = () => setZoomLevel(1);

  const filteredCerts = activeFilter === 'All'
    ? certificationsData
    : certificationsData.filter(c => {
        if (activeFilter === 'Artificial Intelligence') {
          return (
            c.category === 'Artificial Intelligence' ||
            c.category === 'Generative AI' ||
            c.secondaryCategories?.includes('Generative AI') ||
            c.category === ('Deep Learning' as any)
          );
        }
        return (
          c.category === activeFilter ||
          Boolean(c.secondaryCategories?.includes(activeFilter as CertificationItem['category']))
        );
      });

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-600/5 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Award size={13} />
            <span>Verifiable Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications &amp; <span className="gradient-text-cyan">Professional Badges</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Verified technical certifications, cloud preparation programs, Generative AI internship completion, and technical assessment badges.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12">
          {certificationCategories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow-sm scale-105'
                    : 'glass-panel text-slate-300 hover:text-white hover:border-cyan-500/30'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Certifications Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-slate-800 flex flex-col justify-between group"
            >
              <div>
                {/* Certificate Visual Banner / Image */}
                <div 
                  className="relative h-48 bg-slate-950/90 overflow-hidden border-b border-slate-800 flex items-center justify-center cursor-pointer p-2"
                  onClick={() => openCertModal(cert, 'certificate')}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/30 text-[10px] font-semibold text-cyan-300">
                    {cert.categoryLabel || cert.category}
                  </div>

                  {/* Badge Type / Status */}
                  {cert.badgeType && (
                    <div
                      className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-mono border ${
                        cert.badgeType === 'Completed'
                          ? 'bg-emerald-950/85 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-900/85 text-slate-300 border-slate-700'
                      }`}
                    >
                      {cert.badgeType}
                    </div>
                  )}

                  {/* Hover Overlay with Preview Icon */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold">
                    <Eye size={16} className="text-cyan-400" />
                    <span>View Certificate</span>
                  </div>
                </div>

                {/* Card Information */}
                <div className="p-6">
                  {cert.achievementBadge && (
                    <div className="mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500/15 to-blue-500/15 border border-cyan-400/40 text-cyan-300 text-[10px] font-mono font-semibold uppercase tracking-wider shadow-[0_0_12px_rgba(34,211,238,0.16)]">
                        <Sparkles size={11} className="text-cyan-400" />
                        <span>{cert.achievementBadge}</span>
                      </span>
                    </div>
                  )}

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2 line-clamp-2 min-h-[3rem]">
                    {cert.title}
                  </h3>

                  <div className="space-y-1.5 text-xs text-slate-400 mb-4">
                    <div className="flex items-center gap-2">
                      <Building size={13} className="text-cyan-400 shrink-0" />
                      <span className="font-medium text-slate-200 line-clamp-1">{cert.issuer}</span>
                    </div>
                    {cert.location && (
                      <div className="flex items-center gap-2">
                        <MapPin size={13} className="text-teal-400 shrink-0" />
                        <span className="line-clamp-1 text-slate-300">{cert.location}</span>
                      </div>
                    )}
                    {cert.duration && (
                      <div className="flex items-center gap-2">
                        <Clock size={13} className="text-indigo-400 shrink-0" />
                        <span className="text-slate-300">Duration: <strong className="text-slate-100">{cert.duration}</strong></span>
                      </div>
                    )}
                    {cert.event && (
                      <div className="flex items-center gap-2">
                        <Award size={13} className="text-purple-400 shrink-0" />
                        <span className="line-clamp-1 text-slate-300">{cert.event}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Calendar size={13} className="text-blue-400 shrink-0" />
                      <span>
                        {cert.dateLabel ? `${cert.dateLabel}: ` : (/^\d/.test(cert.issueDate) ? 'Date: ' : 'Issued: ')}
                        {cert.issueDate}
                      </span>
                    </div>
                    {cert.credentialId && (
                      <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                        <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
                        <span className="truncate">ID: {cert.credentialId}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                    {cert.skillsLearned.slice(0, 3).map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {sk}
                      </span>
                    ))}
                    {cert.skillsLearned.length > 3 && (
                      <span className="px-1.5 py-0.5 text-[10px] text-cyan-400">
                        +{cert.skillsLearned.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-6 pt-3 border-t border-slate-800/60 mt-2 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openCertModal(cert, 'certificate')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400 transition-all cursor-pointer"
                  >
                    <Eye size={13} className="text-cyan-400" />
                    <span>View Certificate</span>
                  </button>

                  <button
                    onClick={() => openCertModal(cert, 'details')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-300 bg-slate-900 border border-slate-700/80 hover:text-white hover:border-blue-400/60 transition-all cursor-pointer"
                  >
                    <FileText size={13} className="text-blue-400" />
                    <span>View Details</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-200 bg-cyan-950/60 border border-cyan-500/40 hover:bg-cyan-900/60 hover:text-white hover:border-cyan-400 transition-all cursor-pointer shadow-sm"
                      title="Open PDF in new tab"
                    >
                      <span>PDF</span>
                      <ExternalLink size={11} className="text-cyan-400" />
                    </a>
                  )}
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 bg-slate-900 border border-slate-700/80 hover:text-white hover:border-cyan-400 transition-all cursor-pointer"
                    >
                      <span>Verify</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Recruiter Information Notice */}
        <div className="mt-12 p-4 rounded-2xl glass-panel border border-cyan-500/20 max-w-3xl mx-auto flex items-start gap-3 text-xs text-slate-300">
          <Info size={18} className="text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white">Centralized Credential File: </span>
            All certifications and LinkedIn skill badges are maintained in{' '}
            <code className="text-cyan-400 font-mono">src/data/certificationsData.ts</code>.
            Physical original certificates and verification proofs can be previewed or directly verified.
          </div>
        </div>

      </div>

      {/* Certificate Preview & Details Modal */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={closeCertModal}
        >
          <div 
            className="glass-panel rounded-3xl max-w-4xl w-full p-5 sm:p-7 border border-cyan-500/30 shadow-2xl relative max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setModalTab('certificate');
                    setZoomLevel(1);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    modalTab === 'certificate'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow-sm'
                      : 'bg-slate-900 text-slate-300 border border-slate-700 hover:text-white'
                  }`}
                >
                  <Eye size={14} />
                  <span>View Certificate</span>
                </button>
                <button
                  onClick={() => setModalTab('details')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    modalTab === 'details'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-glow-sm'
                      : 'bg-slate-900 text-slate-300 border border-slate-700 hover:text-white'
                  }`}
                >
                  <FileText size={14} />
                  <span>View Details</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {modalTab === 'certificate' && (
                  <>
                    <button
                      onClick={handleZoomOut}
                      disabled={zoomLevel <= 1}
                      className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      title="Zoom Out"
                      aria-label="Zoom Out"
                    >
                      <ZoomOut size={16} />
                    </button>
                    <span className="text-xs font-mono text-cyan-300 min-w-[3rem] text-center">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      onClick={handleZoomIn}
                      disabled={zoomLevel >= 2.5}
                      className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      title="Zoom In"
                      aria-label="Zoom In"
                    >
                      <ZoomIn size={16} />
                    </button>
                    {zoomLevel > 1 && (
                      <button
                        onClick={handleZoomReset}
                        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                        title="Reset Zoom"
                        aria-label="Reset Zoom"
                      >
                        <RotateCcw size={15} />
                      </button>
                    )}
                  </>
                )}
                <button
                  onClick={closeCertModal}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {modalTab === 'certificate' ? (
              <>
                {/* Large Certificate Image Viewer with Zoom & No Cropping */}
                <div className="relative rounded-2xl border border-slate-800 mb-5 bg-slate-950 p-3 sm:p-4 overflow-auto max-h-[68vh]">
                  <div className={`flex ${zoomLevel > 1 ? 'justify-start items-start' : 'justify-center items-center'} min-h-[260px]`}>
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      onClick={() => setZoomLevel((prev) => (prev >= 2 ? 1 : prev + 0.5))}
                      style={zoomLevel > 1 ? { width: `${zoomLevel * 100}%` } : undefined}
                      className={`object-contain rounded-lg shadow-lg transition-all duration-300 ${
                        zoomLevel > 1
                          ? 'max-w-none h-auto cursor-zoom-out'
                          : 'w-full max-h-[62vh] h-auto mx-auto cursor-zoom-in'
                      }`}
                    />
                  </div>
                </div>

                {/* Quick Summary Below Large Image */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                        {selectedCert.categoryLabel || selectedCert.category}
                      </span>
                      {selectedCert.achievementBadge && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-semibold">
                          <Sparkles size={11} className="text-cyan-400" />
                          <span>{selectedCert.achievementBadge}</span>
                        </span>
                      )}
                      {(selectedCert.certificateType || selectedCert.badgeType) && (
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-xs font-mono text-slate-300 border border-slate-700">
                          {selectedCert.certificateType || selectedCert.badgeType}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {selectedCert.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {selectedCert.institution || selectedCert.issuer}
                      {(selectedCert.fullLocation || selectedCert.location) ? ` • ${selectedCert.fullLocation || selectedCert.location}` : ''}
                      {` • ${selectedCert.eventDate || selectedCert.issueDate}`}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Detailed Credential View */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5">
                  <div
                    className="md:col-span-5 rounded-2xl border border-slate-800 bg-slate-950 p-3 flex items-center justify-center cursor-pointer group/preview relative overflow-hidden"
                    onClick={() => setModalTab('certificate')}
                  >
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      className="w-full h-52 object-contain rounded-lg"
                    />
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-semibold text-white">
                      <ZoomIn size={15} className="text-cyan-400" />
                      <span>Open Full View</span>
                    </div>
                  </div>

                  <div className="md:col-span-7 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="px-3 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                        {selectedCert.categoryLabel || selectedCert.category}
                      </span>
                      {selectedCert.achievementBadge && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-semibold">
                          <Sparkles size={11} className="text-cyan-400" />
                          <span>{selectedCert.achievementBadge}</span>
                        </span>
                      )}
                      {selectedCert.badgeType && selectedCert.badgeType === 'Completed' && (
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-950/80 text-xs font-mono text-emerald-300 border border-emerald-500/40">
                          {selectedCert.badgeType}
                        </span>
                      )}
                      {(selectedCert.certificateType || (selectedCert.badgeType && selectedCert.badgeType !== 'Completed')) && (
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-xs font-mono text-slate-300 border border-slate-700">
                          {selectedCert.certificateType || selectedCert.badgeType}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 leading-snug">
                      {selectedCert.title}
                    </h3>

                    {selectedCert.achievement && (
                      <div className="mb-3 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 text-xs text-cyan-200 flex items-center gap-2">
                        <Award size={15} className="text-cyan-400 shrink-0" />
                        <span>
                          <strong className="text-white">Achievement: </strong>
                          {selectedCert.achievement}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300 mb-5 bg-slate-900/40 p-4 rounded-2xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <Building size={14} className="text-cyan-400 shrink-0" />
                    <span>Organization: <strong className="text-white">{selectedCert.institution || selectedCert.issuer}</strong></span>
                  </div>
                  {(selectedCert.fullLocation || selectedCert.location) && (
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-teal-400 shrink-0" />
                      <span>Location: <strong className="text-slate-200">{selectedCert.fullLocation || selectedCert.location}</strong></span>
                    </div>
                  )}
                  {selectedCert.participant && (
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-cyan-400 shrink-0" />
                      <span>Participant: <strong className="text-slate-200">{selectedCert.participant}</strong></span>
                    </div>
                  )}
                  {selectedCert.domain && (
                    <div className="flex items-center gap-2">
                      <Layers size={14} className="text-indigo-400 shrink-0" />
                      <span>Domain: <strong className="text-slate-200">{selectedCert.domain}</strong></span>
                    </div>
                  )}
                  {(selectedCert.fullDuration || selectedCert.duration) && (
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-cyan-400 shrink-0" />
                      <span>Duration: <strong className="text-slate-200">{selectedCert.fullDuration || selectedCert.duration}</strong></span>
                    </div>
                  )}
                  {selectedCert.internshipPeriod && (
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-purple-400 shrink-0" />
                      <span>Internship Period: <strong className="text-slate-200">{selectedCert.internshipPeriod}</strong></span>
                    </div>
                  )}
                  {selectedCert.department && (
                    <div className="flex items-center gap-2">
                      <GraduationCap size={14} className="text-cyan-400 shrink-0" />
                      <span>Department: <strong className="text-slate-200">{selectedCert.department}</strong></span>
                    </div>
                  )}
                  {selectedCert.event && (
                    <div className="flex items-center gap-2">
                      <Award size={14} className="text-purple-400 shrink-0" />
                      <span>Event: <strong className="text-slate-200">{selectedCert.event}</strong></span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-blue-400 shrink-0" />
                    <span>{selectedCert.dateLabel === 'Issued' ? 'Issue Date' : 'Event Date'}: <strong className="text-slate-200">{selectedCert.eventDate || selectedCert.issueDate}</strong></span>
                  </div>
                  {(selectedCert.certificateType || selectedCert.badgeType) && (
                    <div className="flex items-center gap-2">
                      <FileText size={14} className="text-emerald-400 shrink-0" />
                      <span>Certificate Type: <strong className="text-slate-200">{selectedCert.certificateType || selectedCert.badgeType}</strong></span>
                    </div>
                  )}
                  {selectedCert.credentialId && (
                    <div className="flex items-center gap-2 font-mono">
                      <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                      <span>Credential ID: {selectedCert.credentialId}</span>
                    </div>
                  )}
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {selectedCert.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Competencies &amp; Skills Covered:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCert.skillsLearned.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-700 text-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={selectedCert.image}
                  download={selectedCert.image.split('/').pop() || `${selectedCert.title.replace(/[^a-zA-Z0-9]/g, '_')}_Certificate`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:text-white hover:border-cyan-400 transition-all cursor-pointer"
                >
                  <Download size={13} className="text-cyan-400" />
                  <span>Download Certificate</span>
                </a>
                {selectedCert.pdfUrl && (
                  <>
                    <a
                      href={selectedCert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-glow-sm transition-all cursor-pointer"
                    >
                      <ExternalLink size={13} />
                      <span>Open PDF in Tab</span>
                    </a>
                    <a
                      href={selectedCert.pdfUrl}
                      download={`${selectedCert.title.replace(/[^a-zA-Z0-9]/g, '_')}_Darsani_Priya_RJ.pdf`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:text-white hover:border-cyan-400 transition-all cursor-pointer"
                    >
                      <Download size={13} className="text-cyan-400" />
                      <span>Download PDF</span>
                    </a>
                  </>
                )}
                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 transition-all cursor-pointer"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <button
                onClick={closeCertModal}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 transition-all cursor-pointer"
              >
                Close Preview
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
