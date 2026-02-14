
import { GoogleGenAI, Type } from "@google/genai";

export async function generateBrandContent(brandName: string, description: string, personality: string[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Based on the following brand information, generate a professional Mission Statement and Vision Statement.
    Brand Name: ${brandName}
    Description: ${description}
    Personality: ${personality.join(', ')}
    
    Please provide the output in JSON format with "mission" and "vision" keys.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mission: { type: Type.STRING },
            vision: { type: Type.STRING },
          },
          required: ["mission", "vision"],
        },
      },
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Error generating brand content:", error);
    return {
      mission: `${brandName} aims to provide high-quality services to our valued customers through innovation and dedication.`,
      vision: `To be the leading choice in the industry by fostering trust and excellence.`
    };
  }
}
