import { GoogleGenAI, Type } from "@google/genai";
import { CopyMode, FormState, CopyOutput } from "../types";
import { buildSystemInstruction, buildPrompt } from "../constants";

export async function generateCopy(data: FormState, mode: CopyMode): Promise<CopyOutput> {
  // ATENÇÃO: A chave deve vir de process.env.API_KEY conforme guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const safetySettings = mode === CopyMode.ADULT ? [
    { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
    { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
    { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
    { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
  ] : [];

  const systemInstruction = buildSystemInstruction(mode);
  const userPrompt = buildPrompt(data, mode);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.95,
        topP: 0.95,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            body: { type: Type.STRING },
            cta: { type: Type.STRING },
            analysis: { type: Type.STRING },
          },
          required: ["headline", "body", "cta", "analysis"],
        },
        // @ts-ignore
        safetySettings: safetySettings,
      },
    });

    return JSON.parse(response.text || "{}") as CopyOutput;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("A deusa está ocupada ou houve um bloqueio. Tente suavizar a ideia bruta ou tente novamente.");
  }
}