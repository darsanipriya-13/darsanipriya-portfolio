import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  Building2
} from 'lucide-react';

// Editable Education Configuration
export const educationDetails = {
  degree: "Bachelor of Engineering (B.E.)",
  major: "Computer Science and Engineering",
  institution: "Nandha Engineering College (Autonomous), Erode",
  status: "Third-Year Student (Batch 2024–2028)",
  location: "Tamil Nadu, India",
  startYear: "2024",
  expectedGraduation: "2028",
  // CGPA is marked as editable - not invented!
  cgpaDisplay: "Consistent Academic Performer",
  cgpaNote: "Accurate transcript details available upon interview / recruitment request",
  relevantCoursework: [
    "Data Structures & Algorithms (Java/Python)",
    "Database Management Systems (SQL & Relational Design)",
    "Artificial Intelligence & Machine Learning",
    "Object-Oriented Software Engineering",
    "Web Application Development & Architectures",
    "Computer Networks & Distributed Systems",
    "Operating Systems & System Programming",
    "Design and Analysis of Algorithms"
  ],
  academicAccomplishments: [
    "Autonomous College Curriculum aligned with industry standard computing paradigms",
    "Active participation in campus coding workshops, technical symposiums, and hackathons",
    "Hands-on implementation of machine learning, NLP, and full-stack projects during academic study",
    "Member of technical student developer societies and continuous peer learning groups"
  ]
};

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-slate-950/30">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <GraduationCap size={13} />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education &amp; <span className="gradient-text-cyan">Timeline</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Academic rigor and foundation in Computer Science and Engineering at Nandha Engineering College (Autonomous).
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Education Timeline Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative pl-6 sm:pl-10 border-l-2 border-cyan-500/40 space-y-12">
            
            {/* Timeline Marker Pulse */}
            <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-slate-950 border-4 border-cyan-400 shadow-glow-sm" />

            {/* Main Degree Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-500/25 shadow-xl relative overflow-hidden">
              
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 text-xs font-semibold mb-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span>{educationDetails.status}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {educationDetails.degree}
                  </h3>
                  <div className="text-base font-semibold text-cyan-400 mt-1">
                    {educationDetails.major}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-xs text-slate-400 space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-cyan-300 font-medium">
                    <Calendar size={14} />
                    <span>{educationDetails.startYear} &ndash; {educationDetails.expectedGraduation}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    <span>{educationDetails.location}</span>
                  </div>
                </div>
              </div>

              {/* Institution details */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/70 border border-slate-800 mb-6">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Building2 size={20} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">College / University</div>
                  <div className="text-sm font-bold text-slate-100">
                    {educationDetails.institution}
                  </div>
                  <div className="text-[11px] text-cyan-400/90 font-mono">
                    UGC Autonomous &bull; Accredited Technical Curriculum
                  </div>
                </div>
              </div>

              {/* Academic Highlights & Performance */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                
                {/* Academic Standing */}
                <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-2">
                    <Award size={14} />
                    <span>Academic Standing</span>
                  </div>
                  <div className="text-sm font-bold text-white mb-1">
                    {educationDetails.cgpaDisplay}
                  </div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    {educationDetails.cgpaNote}
                  </div>
                </div>

                {/* Focus Areas */}
                <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold mb-2">
                    <BookOpen size={14} />
                    <span>Core Learning Objectives</span>
                  </div>
                  <div className="text-sm font-bold text-white mb-1">
                    Theoretical Foundation + Applied Engineering
                  </div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    Specializing in algorithmic efficiency, intelligent systems, and scalable end-to-end software development.
                  </div>
                </div>

              </div>

              {/* Relevant Coursework Badges */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-3">
                  Relevant Coursework:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {educationDetails.relevantCoursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-xl text-xs font-medium bg-slate-900/90 border border-slate-700/80 text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Academic Accomplishments List */}
              <div className="pt-4 border-t border-slate-800/80">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-3">
                  Academic Milestones &amp; Involvement:
                </h4>
                <div className="space-y-2">
                  {educationDetails.academicAccomplishments.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
