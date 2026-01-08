
import { GoogleGenAI } from "@google/genai";

export const refineTextWithAI = async (text: string, lang: 'es' | 'en'): Promise<string> => {
  if (!text || text.trim().length === 0) return "";
  
  console.time('AI Refine Time');
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = lang === 'es'
    ? `Eres un editor de textos profesional. Tu objetivo es aplicar 'Capitalización Inteligente' a CUALQUIER texto que recibas.
       REGLAS UNIVERSALES:
       1. La primera letra de cada oración y todos los nombres propios (personas, lugares, instituciones, marcas) deben ir en MAYÚSCULA.
       2. Las palabras funcionales (preposiciones, artículos, conjunciones) deben ir en MINÚSCULA, a menos que inicien la oración. Ejemplos: de, la, el, los, las, un, una, en, y, o, con, para, por, si, ya, está, como, que, a, al, del.
       3. Mantén siglas (ej. RAE, NASA) en mayúsculas.
       4. Respeta el tono y la puntuación original.
       5. Devuelve únicamente el texto procesado.`
    : `You are a professional copy editor. Apply 'Smart Title Case' or 'Sentence Case' logically to ANY text provided.
       RULES:
       1. Capitalize the first word of every sentence and all proper nouns.
       2. Keep minor words (articles, short prepositions, conjunctions) in lowercase unless they start a sentence.
       3. Return ONLY the transformed text.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: text,
      config: {
        systemInstruction,
        temperature: 0, // Precisión máxima
      },
    });

    console.timeEnd('AI Refine Time');
    return response.text?.trim() || text;
  } catch (error) {
    console.error("AI Refine Error:", error);
    throw error;
  }
};
