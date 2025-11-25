import { GoogleGenAI, Type, Schema } from "@google/genai";
import { MeridianInfo } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';

// Define the response schema
const meridianSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    description: {
      type: Type.STRING,
      description: "A concise introduction to the meridian.",
    },
    direction: {
      type: Type.STRING,
      description: "The pathway/direction of the meridian in the body.",
    },
    indications: {
      type: Type.STRING,
      description: "Primary symptoms and diseases treated.",
    },
    keyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3-5 most important acupoints on this meridian.",
    },
  },
  required: ["description", "direction", "indications", "keyPoints"],
};

export const fetchMeridianInfo = async (meridianName: string): Promise<MeridianInfo | null> => {
  if (!GEMINI_API_KEY) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    
    // We use gemini-2.5-flash for faster response times suitable for UI interactions
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `请作为一位资深中医专家，详细介绍“${meridianName}”。请用通俗易懂的中文回答。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: meridianSchema,
        systemInstruction: "You are an expert in Traditional Chinese Medicine (TCM). Provide accurate, professional, yet accessible information about human meridians.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as MeridianInfo;
    }
    return null;
  } catch (error) {
    console.error("Error fetching meridian info:", error);
    return null;
  }
};