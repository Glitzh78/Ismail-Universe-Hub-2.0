
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "../types.ts";

export const generateNovelWallpaper = async (
  subject: string,
  details: string,
  sceneName: string,
  isTeam: boolean = false,
  aspectRatio: AspectRatio = AspectRatio.LANDSCAPE,
  customDescription: string = ""
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Strict rule: All students are male with black hair
  const characterAppearance = "STRICT VISUAL RULE: Every single student and human character must be male with neat black hair. No exceptions. They wear white and blue futuristic academy uniforms.";
  
  const subjectDescription = isTeam 
    ? `A cinematic group shot of ${subject}, featuring legendary heroes: ${details}.`
    : `A heroic focus on ${subject}, a powerful student with black hair, utilizing his power: ${details}.`;

  const prompt = `
    You are the official lead illustrator for the high-fantasy novel "Bulan Dan Langit". 
    Your task is to visualize a scene based on the following lore:

    WORLD LORE:
    - Setting: ${sceneName}.
    - Environment: High-altitude floating islands, elegant white marble bridges, futuristic architecture, and a massive central glowing energy orb (The Source).
    - Character Rule: ${characterAppearance}

    SCENE SUBJECT:
    ${subjectDescription}

    NARRATIVE CONTEXT (User's specific direction from the novel's plot):
    "${customDescription || "A standard heroic pose in the academy grounds."}"

    VISUAL STYLE:
    - High-quality anime concept art (Ufotable/MAPPA style).
    - Masterful use of light: bright daylight with lens flares or dramatic moonlight.
    - Elemental magic effects: swirling moons, stars, clouds, and fiery embers.
    - 16k resolution, hyper-detailed, epic cinematic composition.

    Final Instruction: Ensure the image feels like an epic climax of a chapter in "Bulan Dan Langit".
  `.trim();

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
      config: {
        imageConfig: {
          aspectRatio: aspectRatio as any
        }
      },
    });

    let imageUrl = '';
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) throw new Error("Gagal menghasilkan visual: Data gambar tidak ditemukan.");
    return imageUrl;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};
