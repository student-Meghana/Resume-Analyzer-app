
import React, { useState } from 'react';
import { generateInterviewQuestions } from '../services/geminiService';
import { InterviewQuestion } from '../types';

const InterviewPrep: React.FC = () => {
  const [resume, setResume] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [focalSkills, setFocalSkills] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!resume || !jobDesc) {
      setError('Please provide at least a profile context and job context.');
      return;
    }
    setError(null);
    setIsGenerating(true);
    try {
      const result = await generateInterviewQuestions(resume, jobDesc, focalSkills);
      setQuestions(result);
    } catch (err) {
      setError('An error occurred during generation. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Master Your Next Interview</h1>
        <p className="text-slate-500">Get custom-tailored interview questions based on your background and the specific skills required.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Your Profile / Resume Context</label>
            <textarea 
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
              placeholder="Paste your resume or a brief bio here..."
              value={resume}
              onChange={(e) => setResume(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Job Description Context</label>
            <textarea 
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
              placeholder="Paste the job requirements or title..."
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <i className="fas fa-tags text-indigo-400"></i>
            Specific Skills to Focus On (Optional)
          </label>
          <input 
            type="text"
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
            placeholder="e.g. React, Python, Project Management, Conflict Resolution..."
            value={focalSkills}
            onChange={(e) => setFocalSkills(e.target.value)}
          />
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
            {error}
          </div>
        )}

        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Curating Skills-Based Questions...
            </>
          ) : (
            <>
              <i className="fas fa-microphone-lines"></i>
              Generate Interview Simulation
            </>
          )}
        </button>
      </div>

      {questions && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-slate-800">Your Tailored Questions</h2>
            <span className="text-sm text-slate-400">{questions.length} Scenarios Generated</span>
          </div>

          {questions.map((q) => (
            <div 
              key={q.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all overflow-hidden"
            >
              <button 
                onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                className="w-full p-6 text-left flex items-start justify-between gap-4 group"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      q.difficulty === 'Hard' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                      q.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                      'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    }`}>
                      {q.difficulty}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 border border-slate-200">
                      {q.category}
                    </span>
                    {q.targetSkill && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 border border-indigo-100">
                        Skill: {q.targetSkill}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {q.question}
                  </h3>
                </div>
                <div className={`mt-1 transition-transform duration-300 ${expandedId === q.id ? 'rotate-180' : ''}`}>
                  <i className="fas fa-chevron-down text-slate-300"></i>
                </div>
              </button>

              {expandedId === q.id && (
                <div className="px-6 pb-6 pt-0 space-y-4 animate-in fade-in duration-300">
                  <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                    <h4 className="text-xs font-bold text-indigo-600 uppercase mb-2">Expert Perspective</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{q.reasoning}</p>
                  </div>
                  <div className="p-4 bg-emerald-50/30 rounded-xl border border-emerald-100">
                    <h4 className="text-xs font-bold text-emerald-600 uppercase mb-2">Sample Answer Guide</h4>
                    <p className="text-sm text-slate-700 leading-relaxed italic">"{q.sampleAnswer}"</p>
                  </div>
                  <div className="flex justify-end pt-2">
                    <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                      <i className="fas fa-play text-[10px]"></i>
                      Practice with AI Voice
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;
