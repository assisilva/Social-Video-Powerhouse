
import { GoogleGenAI, Type } from "@google/genai";
import { AICutSuggestion } from "../types";

const API_KEY = process.env.API_KEY || '';

export const geminiService = {
  async analyzeVideoContent(videoDescription: string): Promise<AICutSuggestion[]> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this video content description and identify viral potential segments for short-form clips: "${videoDescription}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              start: { type: Type.NUMBER },
              end: { type: Type.NUMBER },
              score: { type: Type.NUMBER },
              reason: { type: Type.STRING },
              transcript: { type: Type.STRING }
            },
            required: ["start", "end", "score", "reason", "transcript"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || "[]");
    } catch (e) {
      console.error("Failed to parse AI suggestions", e);
      return [];
    }
  },

  async generateViralCaptions(context: string): Promise<string[]> {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 5 viral, click-baity captions for a video about: ${context}. Keep them short and optimized for TikTok.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  }
};
