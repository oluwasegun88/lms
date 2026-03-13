import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

export interface LearningRecommendation {
  title: string;
  description: string;
  readinessScore: number;
}

export async function getLearningRecommendations(userProfile: any): Promise<LearningRecommendation> {
  const prompt = `Based on the following user profile, recommend the next learning module:
  ${JSON.stringify(userProfile)}
  
  Return the response in JSON format with fields: title, description, readinessScore.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
    });
    
    const text = response.text || "";
    
    // Simple parsing (might need refinement based on exact model output)
    const jsonMatch = text.match(/\{.*\}/s);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return {
      title: "Module 4: Neural Networks",
      description: "Recommended because you excelled in Linear Algebra but struggled with Backpropagation concepts.",
      readinessScore: 85
    };
  }
}
