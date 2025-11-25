import { GoogleGenAI, Type, Schema } from "@google/genai";
import { MeridianInfo, AcupointInfo } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';

// Define the response schema for Meridians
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

// Define the response schema for Acupoints
const acupointSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    code: { type: Type.STRING },
    location: {
      type: Type.STRING,
      description: "Anatomical location of the acupoint.",
    },
    function: {
      type: Type.STRING,
      description: "TCM functions (e.g., Regulates Qi, Clears Heat).",
    },
    indications: {
      type: Type.STRING,
      description: "Common conditions treated by this point.",
    },
    technique: {
      type: Type.STRING,
      description: "Standard needling or moxibustion technique.",
    },
  },
  required: ["name", "code", "location", "function", "indications", "technique"],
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

export const fetchAcupointInfo = async (name: string, code: string): Promise<AcupointInfo | null> => {
  if (!GEMINI_API_KEY) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `请详细介绍穴位：“${name}” (${code})。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: acupointSchema,
        systemInstruction: "You are an expert TCM practitioner. Provide detailed clinical information about the specific acupoint.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AcupointInfo;
    }
    return null;
  } catch (error) {
    console.error("Error fetching acupoint info:", error);
    return null;
  }
};