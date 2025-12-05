import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_MOVIES } from '../constants';

const API_KEY = process.env.API_KEY || ''; 

// We handle the case where API_KEY might be missing in the UI layer, 
// but here we can define the logic.

export const getGeminiRecommendations = async (userQuery: string): Promise<string[]> => {
  if (!API_KEY) {
    console.warn("No API Key found. Returning mock fallback.");
    // Fallback: simple text match if no key
    return MOCK_MOVIES.filter(m => 
      m.title.toLowerCase().includes(userQuery.toLowerCase()) || 
      m.genre.some(g => g.toLowerCase().includes(userQuery.toLowerCase()))
    ).map(m => m.id);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    // Create a simplified catalog string for the prompt
    const catalog = MOCK_MOVIES.map(m => ({
      id: m.id,
      title: m.title,
      description: m.description,
      genre: m.genre.join(', ')
    }));

    const systemInstruction = `
      You are a movie recommendation engine for a streaming service.
      You will receive a user query and a JSON list of available movies.
      Your goal is to return a JSON array of strings, where each string is the 'id' of a movie that best matches the user's request.
      If the user asks for something generic (e.g. "something funny"), pick the best fits.
      Limit recommendations to a maximum of 5 items.
      Strictly return ONLY the JSON array of IDs.
    `;

    const prompt = `
      User Query: "${userQuery}"
      
      Available Catalog:
      ${JSON.stringify(catalog)}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const ids = JSON.parse(text) as string[];
    return ids;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};
