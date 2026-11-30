import React from 'react';
import { 
  FileText, 
  FileDown, 
  ExternalLink, 
  Calendar, 
  Eye,
  CheckCircle2,
  Award,
  Globe
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Resume: React.FC = () => {
  const lastUpdated = "November 2026";

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-950/20">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <FileText size={13} />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My <span className="gradient-text-cyan">Resume</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Recruiter-ready, ATS-compliant single-column resume matching my verified experience in Software Development, Artificial Intelligence, and Full-Stack Engineering.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Action Bar: Download, View PDF, Last Updated */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 border border-cyan-500/20 max-w-4xl mx-auto mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Calendar size={18} />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-mono">Current Version:</div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span>Last Updated: {lastUpdated}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
            {/* View Resume Button (Opens actual PDF in new browser tab) */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 glass-panel border border-slate-700 hover:border-cyan-400 hover:text-white flex items-center gap-2 transition-all cursor-pointer"
            >
              <Eye size={15} className="text-cyan-400" />
              <span>View Resume</span>
              <ExternalLink size={13} />
            </a>

            {/* Download Resume Button (Downloads Darsani_Priya_RJ_Resume.pdf) */}
            <a
              href="/resume.pdf"
              download="Darsani_Priya_RJ_Resume.pdf"
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 shadow-glow-sm flex items-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <FileDown size={15} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* ATS-Friendly Single-Column Resume Document Container */}
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-6 sm:p-12 border border-slate-800 shadow-2xl bg-slate-950/85">
          
          {/* Document Header */}
          <div className="border-b-2 border-slate-800 pb-6 mb-8 text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
              DARSANI PRIYA RJ
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-cyan-400 mb-2 font-mono">
              Computer Science &amp; Engineering Student &bull; Software Development &bull; AI &amp; Generative AI
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-300 font-mono">
              <a href={`mailto:${portfolioData.email}`} className="hover:text-cyan-400 transition-colors">
                {portfolioData.email}
              </a>
              <span>&bull;</span>
              <a href={`tel:${portfolioData.phone}`} className="hover:text-cyan-400 transition-colors">
                {portfolioData.formattedPhone}
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-cyan-400 mt-2 font-mono">
              <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                <span>linkedin.com/in/darsanipriya13</span>
                <ExternalLink size={11} />
              </a>
              <span>&bull;</span>
              <a href={portfolioData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                <span>github.com/darsanipriya-13</span>
                <ExternalLink size={11} />
              </a>
              <span>&bull;</span>
              <a href={portfolioData.socialLinks.hackerrank} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                <span>hackerrank.com/profile/darsanipriya13</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </div>

          {/* Section 1: PROFESSIONAL SUMMARY */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono border-b border-slate-800 pb-1.5 mb-3">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Third-year B.E. Computer Science and Engineering student with hands-on experience building machine learning, NLP, RAG-based and full-stack applications. Skilled in Python, Java, C, JavaScript, SQL and modern development tools. Interested in software engineering and AI-driven solutions, with project experience spanning predictive modeling, chatbot development and web applications.
            </p>
          </div>

          {/* Section 2: EDUCATION */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono border-b border-slate-800 pb-1.5 mb-3">
              EDUCATION
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
              <div className="text-sm font-bold text-white">
                B.E. Computer Science and Engineering
              </div>
              <div className="text-xs text-cyan-300 font-mono font-bold">
                2024 &ndash; 2028
              </div>
            </div>
            <div className="text-xs font-semibold text-slate-300">
              Nandha Engineering College (Autonomous), Erode &bull; Tamil Nadu, India
            </div>
          </div>

          {/* Section 3: TECHNICAL SKILLS */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono border-b border-slate-800 pb-1.5 mb-3">
              TECHNICAL SKILLS
            </h2>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div>
                <strong className="text-white">Programming:</strong> Python, Java, C, JavaScript
              </div>
              <div>
                <strong className="text-white">Core:</strong> Data Structures, Algorithms, Object-Oriented Programming, SQL
              </div>
              <div>
                <strong className="text-white">AI / ML:</strong> Machine Learning, Deep Learning, NLP, LSTM, Generative AI, LLMs, RAG, Prompt Engineering, Embeddings
              </div>
              <div>
                <strong className="text-white">Frameworks &amp; Libraries:</strong> TensorFlow, Keras, LangChain, React, Streamlit, Gradio
              </div>
              <div>
                <strong className="text-white">Databases:</strong> ChromaDB, Supabase
              </div>
              <div>
                <strong className="text-white">Tools:</strong> VS Code, Google Colab, Git, GitHub, Ollama
              </div>
            </div>
          </div>

          {/* Section 4: PROJECTS */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono border-b border-slate-800 pb-1.5 mb-4">
              PROJECTS
            </h2>
            
            <div className="space-y-6 text-xs sm:text-sm text-slate-300">
              {/* Project 1 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-1">
                  <span className="font-bold text-white text-sm">
                    1. EnergyCast AI &ndash; Energy Consumption Forecasting System
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <a 
                      href="https://github.com/darsanipriya-13/energycast-ai.git" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>Repository</span>
                      <ExternalLink size={10} />
                    </a>
                    <span>&bull;</span>
                    <a 
                      href="https://energycast-ai.onrender.com/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-emerald-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>Live App</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
                <p className="text-slate-300 text-xs mb-1.5 leading-relaxed">
                  Built an LSTM-based application to forecast a country's next-year energy consumption from historical data; implemented preprocessing, normalization, model training and evaluation with a country-based prediction interface.
                </p>
                <div className="text-[11px] font-mono text-slate-400">
                  <strong className="text-slate-200">Technologies:</strong> Python, TensorFlow/Keras, LSTM, Pandas, NumPy, Gradio
                </div>
              </div>

              {/* Project 2 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-1">
                  <span className="font-bold text-white text-sm">
                    2. SMS Spam Detection System
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <a 
                      href="https://github.com/darsanipriya-13/sms_shield_ai.git" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>Repository</span>
                      <ExternalLink size={10} />
                    </a>
                    <span>&bull;</span>
                    <a 
                      href="https://sms-shield-ai.onrender.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-emerald-400 hover:underline flex items-center gap-0.5"
                    >
                      <span>Live App</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
                <p className="text-slate-300 text-xs mb-1.5 leading-relaxed">
                  Developed an NLP-based deep-learning application to classify SMS messages as spam or legitimate using text preprocessing, tokenization, sequence padding and LSTM; evaluated using accuracy, precision, recall, F1-score and a confusion matrix.
                </p>
                <div className="text-[11px] font-mono text-slate-400">
                  <strong className="text-slate-200">Technologies:</strong> Python, NLP, TensorFlow/Keras, LSTM, Gradio
                </div>
              </div>

              {/* Project 3 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-1">
                  <span className="font-bold text-white text-sm">
                    3. College AI Assistant &ndash; RAG-Based Chatbot
                  </span>
                </div>
                <p className="text-slate-300 text-xs mb-1.5 leading-relaxed">
                  Developed a college-information chatbot covering admissions, departments, faculty, courses, fees and placements using document ingestion, chunking, embeddings and vector retrieval for context-aware responses.
                </p>
                <div className="text-[11px] font-mono text-slate-400">
                  <strong className="text-slate-200">Technologies:</strong> Python, RAG, LangChain, Ollama, ChromaDB, Streamlit
                </div>
              </div>

              {/* Project 4 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-1">
                  <span className="font-bold text-white text-sm">
                    4. ResearchLens &ndash; AI-Powered Research Discovery Platform
                  </span>
                  <a 
                    href="https://github.com/darsanipriya-13/ResearchLens.git" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-cyan-400 hover:underline flex items-center gap-0.5 text-xs font-mono"
                  >
                    <span>Repository</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
                <p className="text-slate-300 text-xs mb-1.5 leading-relaxed">
                  Developed a platform to discover research papers and explore related projects, connecting academic resources with practical implementations.
                </p>
                <div className="text-[11px] font-mono text-slate-400">
                  <strong className="text-slate-200">Technologies:</strong> React, TypeScript, AI Integration, Web Development
                </div>
              </div>

              {/* Project 5 */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-1">
                  <span className="font-bold text-white text-sm">
                    5. Tax Reminder &amp; Payment Tracker &ndash; Civic Utility Concept
                  </span>
                </div>
                <p className="text-slate-300 text-xs mb-1.5 leading-relaxed">
                  Designed a digital tax-tracking concept for annual house, water and drainage taxes, organizing amounts, due dates, payment status and deadline reminders.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5: ACHIEVEMENTS */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono border-b border-slate-800 pb-1.5 mb-3">
              ACHIEVEMENTS
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <span><strong>Ideathon Participant:</strong> Shortlisted through multiple rounds for presenting solutions to real-world problem statements.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <span><strong>HACKTHON'26:</strong> Final-round participant; collaborated with a team to build and present a working solution.</span>
              </li>
            </ul>
          </div>

          {/* Section 6: CERTIFICATIONS & WORKSHOPS */}
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono border-b border-slate-800 pb-1.5 mb-3">
              CERTIFICATIONS &amp; WORKSHOPS
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <Award size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>24 Hour National Level Hackathon (HackITon'26):</strong> KPR Institute of Engineering and Technology, in association with IEEE Information Theory Society (08–09 October 2026)</span>
              </li>
              <li className="flex items-start gap-2">
                <Award size={14} className="text-blue-400 shrink-0 mt-0.5" />
                <span><strong>Building LLMs from Scratch:</strong> Hands-on Workshop on LLMs, GenAI &amp; Prompt Engineering, YUGAM 2026, Kumaraguru Institutions, Coimbatore (03 March 2026)</span>
              </li>
              <li className="flex items-start gap-2">
                <Award size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <span><strong>How is GenAI Changing the Role of a Data Scientist?:</strong> Scaler Masterclass (15 October 2026)</span>
              </li>
              <li className="flex items-start gap-2">
                <Award size={14} className="text-blue-400 shrink-0 mt-0.5" />
                <span><strong>Generative AI Workshop</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <Award size={14} className="text-blue-400 shrink-0 mt-0.5" />
                <span><strong>Prompt Engineering Workshop</strong></span>
              </li>
            </ul>
          </div>

          {/* Section 7: LANGUAGES */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono border-b border-slate-800 pb-1.5 mb-3">
              LANGUAGES
            </h2>
            <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5">
                <Globe size={14} className="text-teal-400" />
                <span><strong>Tamil:</strong> Native</span>
              </div>
              <span>&bull;</span>
              <div className="flex items-center gap-1.5">
                <Globe size={14} className="text-teal-400" />
                <span><strong>English:</strong> Fluent</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
