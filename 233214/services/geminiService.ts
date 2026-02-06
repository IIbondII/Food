
import { GoogleGenAI, Type } from "@google/genai";

export async function getMealRecommendations(userQuery: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the following user request for food: "${userQuery}", please provide a friendly recommendation from a high-end Asian/Fast Food restaurant. Suggest one specific dish type and explain why it's a good choice. Keep it short and appetizing.`,
    config: {
      temperature: 0.7,
      maxOutputTokens: 150
    }
  });

  return response.text;
}

export async function getSmartFiltering(query: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Translate the following user search query into a simplified JSON object containing tags for "category" and "preference": "${query}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING, description: "One of: sushi, ramen, burgers, noodles, desserts, sides" },
          preference: { type: Type.STRING, description: "One of: spicy, vegetarian, gluten-free, none" }
        },
        required: ["category", "preference"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    return { category: null, preference: 'none' };
  }
}
