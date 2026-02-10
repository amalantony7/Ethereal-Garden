
import { GoogleGenAI, Type } from "@google/genai";
import { FlowerData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFlowerLore = async (flower: FlowerData) => {
  const prompt = `Describe a magical flower with the following physical traits:
  - Color: ${flower.color}
  - Petal Count: ${flower.petalCount}
  - Petal Shape: ${flower.petalShape}
  - Height: ${flower.stemHeight} units
  
  Give it a unique whimsical botanical name, a short magical description, and its hidden symbolic meaning in an ancient language. Keep it poetic and short.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            meaning: { type: Type.STRING },
          },
          required: ["name", "description", "meaning"],
        },
      },
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error generating lore:", error);
    return {
      name: "Wild Spirit Blossom",
      description: "A mysterious flower that grows where wanderers step.",
      meaning: "Renewal and Resilience",
    };
  }
};
