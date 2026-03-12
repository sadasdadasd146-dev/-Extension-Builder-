import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function refinePrompt(userPrompt: string) {
  const model = ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [
      {
        role: "user",
        parts: [{ text: `You are an expert Prompt Engineer. Refine the following prompt to be more effective, detailed, and structured for an AI like ChatGPT. 
        
        Original Prompt: "${userPrompt}"
        
        Provide:
        1. The Refined Prompt.
        2. A brief explanation of why these changes help.
        3. 3 variations (Short, Detailed, Creative).` }]
      }
    ],
    config: {
      temperature: 0.7,
    }
  });

  const result = await model;
  return result.text;
}

export async function generateExtensionCode(feature: string) {
  const model = ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [
      {
        role: "user",
        parts: [{ text: `Generate the code for a Chrome Extension (Manifest V3) that helps a user with ChatGPT. 
        The specific feature requested is: "${feature}"
        
        Provide the full code for:
        1. manifest.json
        2. popup.html
        3. popup.js
        4. content.js (if needed)
        
        Format the output as a JSON object with keys: "manifest", "html", "js", "content".` }]
      }
    ],
    config: {
      responseMimeType: "application/json",
    }
  });

  const result = await model;
  return JSON.parse(result.text || "{}");
}
