
import { GoogleGenAI } from "@google/genai";

/**
 * HealthCore Gemini AI Service
 * Handles clinical intelligence and staff automation tasks.
 */

const getAIClient = () => {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key missing. AI features will run in mock mode.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateStaffSupport = async (prompt) => {
  const ai = getAIClient();
  if (!ai) return "AI services are currently unavailable. Please check configuration.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are a professional clinic management assistant for HealthCore Platform. 
        Your goal is to help staff with scheduling, summarizing patient notes, and answering general medical 
        administration queries. Always maintain a professional, secure tone. NEVER provide final medical 
        diagnoses—always advise checking with a doctor.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Assistant Error:", error);
    return "Error communicating with the clinical intelligence engine.";
  }
};
