import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateContentMatch(inputs: string[]) {
  const model = "gemini-3-flash-preview";
  // The first input is treated as the primary prompt/context
  const prompt = inputs[0];
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: "You are a master storyteller and script doctor focusing on LGBTQ+ Asian experiences. Your goal is to create compelling, culturally nuanced, and emotionally resonant narrative outlines.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The story is yet to be written. Please try again in a moment.";
  }
}
