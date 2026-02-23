
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  RESUME_ANALYSIS = 'RESUME_ANALYSIS',
  INTERVIEW_PREP = 'INTERVIEW_PREP',
}

export interface ResumeFeedback {
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestedImprovements: {
    section: string;
    original: string;
    suggested: string;
    reason: string;
  }[];
  keywordsFound: string[];
  missingKeywords: string[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: 'Technical' | 'Behavioral' | 'Situational' | 'Culture Fit';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  reasoning: string;
  sampleAnswer: string;
  targetSkill?: string;
}

export interface AnalysisState {
  resumeText: string;
  jobDescription: string;
  isAnalyzing: boolean;
  feedback: ResumeFeedback | null;
  questions: InterviewQuestion[] | null;
  error: string | null;
}
