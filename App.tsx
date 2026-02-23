
import React, { useState } from 'react';
import { AppView } from './types';
import Layout from './components/Layout';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import InterviewPrep from './components/InterviewPrep';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.RESUME_ANALYSIS:
        return <ResumeAnalyzer />;
      case AppView.INTERVIEW_PREP:
        return <InterviewPrep />;
      case AppView.DASHBOARD:
      default:
        return (
          <div className="space-y-12">
            {/* Hero Section */}
            <section className="text-center py-12 px-4 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[3rem] text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-400 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-violet-400 rounded-full blur-[100px]"></div>
              </div>
              
              <div className="relative z-10">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
                  Accelerate Your <span className="text-indigo-400">Career</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                  HireSync AI optimizes your resume for ATS and prepares you for real-world interview scenarios using Gemini-powered intelligence.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => setCurrentView(AppView.RESUME_ANALYSIS)}
                    className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold transition-all transform hover:scale-105 shadow-xl shadow-indigo-900/40"
                  >
                    Analyze Resume
                  </button>
                  <button 
                    onClick={() => setCurrentView(AppView.INTERVIEW_PREP)}
                    className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl font-bold transition-all backdrop-blur-md"
                  >
                    Prep for Interview
                  </button>
                </div>
              </div>
            </section>

            {/* Features Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <i className="fas fa-file-shield text-indigo-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">ATS Optimization</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Analyze your resume against specific job descriptions to find missing keywords and improve your ranking.
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <i className="fas fa-comments text-emerald-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Mock Interviews</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Simulate real interview rounds with adaptive AI that probes deeper based on your answers.
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <i className="fas fa-wand-magic-sparkles text-amber-600 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Impact Rewriting</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Transform passive descriptions into high-impact, data-driven achievement statements.
                </p>
              </div>
            </section>

            {/* Stats/Social Proof */}
            <section className="bg-slate-100/50 border border-slate-200 rounded-[3rem] p-12 text-center">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">92%</div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Success Rate</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">10k+</div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Resumes Scanned</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">50+</div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Industry Models</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">24/7</div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">AI Support</p>
                </div>
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <Layout activeView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;
