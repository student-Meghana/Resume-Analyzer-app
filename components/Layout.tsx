
import React from 'react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate(AppView.DASHBOARD)}>
              <div className="bg-indigo-600 p-2 rounded-lg">
                <i className="fas fa-rocket text-white"></i>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                HireSync AI
              </span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => onNavigate(AppView.DASHBOARD)}
                className={`text-sm font-medium ${activeView === AppView.DASHBOARD ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => onNavigate(AppView.RESUME_ANALYSIS)}
                className={`text-sm font-medium ${activeView === AppView.RESUME_ANALYSIS ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
              >
                Resume Analysis
              </button>
              <button 
                onClick={() => onNavigate(AppView.INTERVIEW_PREP)}
                className={`text-sm font-medium ${activeView === AppView.INTERVIEW_PREP ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
              >
                Interview Prep
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <button className="hidden sm:block text-slate-500 hover:text-slate-700">
                <i className="far fa-bell text-lg"></i>
              </button>
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center border border-slate-300">
                <i className="fas fa-user text-slate-400 text-sm"></i>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2024 HireSync AI. Powered by Gemini.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
