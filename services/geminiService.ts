
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeFeedback, InterviewQuestion } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeResume = async (resumeText: string, jobDescription: string): Promise<ResumeFeedback> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following resume against the provided job description. 
    Resume: ${resumeText}
    Job Description: ${jobDescription}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER, description: "A score from 0-100" },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedImprovements: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                section: { type: Type.STRING },
                original: { type: Type.STRING },
                suggested: { type: Type.STRING },
                reason: { type: Type.STRING }
              },
              required: ["section", "original", "suggested", "reason"]
            }
          },
          keywordsFound: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["overallScore", "strengths", "weaknesses", "suggestedImprovements", "keywordsFound", "missingKeywords"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    throw new Error("Failed to parse AI response for resume analysis.");
  }
};

export const generateInterviewQuestions = async (resumeText: string, jobDescription: string, focalSkills?: string): Promise<InterviewQuestion[]> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const skillPrompt = focalSkills ? `Specifically focus on evaluating these skills: ${focalSkills}.` : "";
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on the following resume and job description, generate 5-7 challenging interview questions. ${skillPrompt}
    Resume: ${resumeText}
    Job Description: ${jobDescription}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            question: { type: Type.STRING },
            category: { type: Type.STRING, description: "Technical, Behavioral, Situational, or Culture Fit" },
            difficulty: { type: Type.STRING, description: "Easy, Medium, or Hard" },
            reasoning: { type: Type.STRING, description: "Why this question is relevant and what the interviewer is looking for" },
            sampleAnswer: { type: Type.STRING, description: "An ideal response structure" },
            targetSkill: { type: Type.STRING, description: "The specific skill or competency this question tests" }
          },
          required: ["id", "question", "category", "difficulty", "reasoning", "sampleAnswer", "targetSkill"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    throw new Error("Failed to parse AI response for interview questions.");
  }
};
