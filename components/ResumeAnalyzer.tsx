
import React, { useState } from 'react';
import { analyzeResume } from '../services/geminiService';
import { ResumeFeedback } from '../types';

const ResumeAnalyzer: React.FC = () => {
  const [resume, setResume] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<ResumeFeedback | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!resume || !jobDesc) {
      setError('Please provide both a resume and a job description.');
      return;
    }
    setError(null);
    setIsAnalyzing(true);
    try {
      const result = await analyzeResume(resume, jobDesc);
      setFeedback(result);
    } catch (err) {
      setError('An error occurred during analysis. Please try again.');
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Input Side */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-file-alt text-indigo-500"></i>
            Input Details
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Your Resume (Text)</label>
              <textarea 
                className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
                placeholder="Paste your resume content here..."
                value={resume}
                onChange={(e) => setResume(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Target Job Description</label>
              <textarea 
                className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
                placeholder="Paste the job description here to optimize for keyword matching..."
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
              />
            </div>
            {error && (
              <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100 flex items-center gap-2">
                <i className="fas fa-exclamation-circle"></i>
                {error}
              </div>
            )}
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <i className="fas fa-circle-notch fa-spin"></i>
                  Analyzing Resume...
                </>
              ) : (
                <>
                  <i className="fas fa-magic"></i>
                  Optimize Resume
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Output Side */}
      <div className="space-y-6">
        {!feedback && !isAnalyzing && (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
              <i className="fas fa-chart-line text-2xl"></i>
            </div>
            <h3 className="text-lg font-medium text-slate-600">No Analysis Yet</h3>
            <p className="max-w-xs mt-2">Enter your resume and job description to get AI-powered feedback.</p>
          </div>
        )}

        {isAnalyzing && (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center space-y-4">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <i className="fas fa-brain absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600 text-xl"></i>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-slate-800">Reviewing your profile...</h3>
              <p className="text-slate-500 animate-pulse text-sm">Matching keywords and calculating impact score</p>
            </div>
          </div>
        )}

        {feedback && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">
            {/* Score Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800">ATS Match Score</h3>
                <div className={`px-4 py-1 rounded-full text-sm font-bold ${
                  feedback.overallScore >= 80 ? 'bg-emerald-50 text-emerald-600' : 
                  feedback.overallScore >= 60 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                }`}>
                  {feedback.overallScore}% Match
                </div>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ease-out ${
                    feedback.overallScore >= 80 ? 'bg-emerald-500' : 
                    feedback.overallScore >= 60 ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${feedback.overallScore}%` }}
                ></div>
              </div>
            </div>

            {/* Keywords */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold text-emerald-600 mb-3 flex items-center gap-2">
                  <i className="fas fa-check-circle"></i> Found
                </h4>
                <div className="flex flex-wrap gap-2">
                  {feedback.keywordsFound.map((kw, i) => (
                    <span key={i} className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs border border-emerald-100">{kw}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold text-red-500 mb-3 flex items-center gap-2">
                  <i className="fas fa-times-circle"></i> Missing
                </h4>
                <div className="flex flex-wrap gap-2">
                  {feedback.missingKeywords.map((kw, i) => (
                    <span key={i} className="px-2 py-1 bg-red-50 text-red-700 rounded text-xs border border-red-100">{kw}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Key Insights</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Strengths</h4>
                  <ul className="space-y-2">
                    {feedback.strengths.map((s, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-700">
                        <i className="fas fa-bolt text-amber-400 mt-0.5"></i>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Areas for Growth</h4>
                  <ul className="space-y-2">
                    {feedback.weaknesses.map((w, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-700">
                        <i className="fas fa-triangle-exclamation text-slate-400 mt-0.5"></i>
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Suggested Improvements */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Improvement Roadmap</h3>
              <div className="space-y-6">
                {feedback.suggestedImprovements.map((imp, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded">
                        {imp.section}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Current</p>
                        <p className="text-sm italic text-slate-500">"{imp.original}"</p>
                      </div>
                      <div className="flex justify-center py-1">
                        <i className="fas fa-arrow-down text-indigo-300"></i>
                      </div>
                      <div>
                        <p className="text-xs text-emerald-500 uppercase font-bold mb-1">Suggested Update</p>
                        <p className="text-sm font-medium text-slate-800">"{imp.suggested}"</p>
                      </div>
                      <p className="text-xs text-slate-500 bg-white p-2 rounded border border-slate-100">
                        <strong>Why:</strong> {imp.reason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
