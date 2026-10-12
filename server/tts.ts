import { Router, Request, Response } from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

export const ttsRouter = Router();

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// 1. Single Speaker Generation
ttsRouter.post("/tts/generate", async (req: Request, res: Response) => {
  try {
    const {
      text,
      voiceName = "Kore",
      style = "",
      model = "gemini-3.8-flash-tts",
    } = req.body;

    if (!text || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ error: "Text prompt is required." });
    }

    const ai = getGeminiClient();

    // Use requested model (gemini-3.8-flash-tts or gemini-3.8-flash-lite-tts)
    const targetModel =
      model === "gemini-3.8-flash-lite-tts"
        ? "gemini-3.8-flash-lite-tts"
        : "gemini-3.8-flash-tts";

    const speechMetadata = style && style.trim() ? { style: style.trim() } : undefined;

    const response = await ai.models.generateContent({
      model: targetModel,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: text.trim(),
              ...(speechMetadata ? { speechMetadata } : {}),
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const candidate = response.candidates?.[0];
    const audioPart = candidate?.content?.parts?.find(
      (part: any) => part.inlineData && part.inlineData.data
    );

    if (!audioPart || !audioPart.inlineData?.data) {
      return res.status(502).json({
        error: "No audio generated from speech model. Please try refining the prompt.",
      });
    }

    const audioBase64 = audioPart.inlineData.data;
    const mimeType = audioPart.inlineData.mimeType || "audio/wav";

    return res.json({
      success: true,
      audioBase64,
      mimeType,
      voice: voiceName,
      model: targetModel,
      wordCount: text.trim().split(/\s+/).length,
    });
  } catch (error: any) {
    console.error("TTS generation error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to generate speech audio.",
    });
  }
});

// 2. Dual Speaker Screenplay Generation
ttsRouter.post("/tts/dialogue", async (req: Request, res: Response) => {
  try {
    const {
      speaker1 = { name: "Alex", voice: "Puck", style: "Enthusiastic podcast host" },
      speaker2 = { name: "Sam", voice: "Kore", style: "Curious, thoughtful co-host" },
      lines = [],
    } = req.body;

    if (!Array.isArray(lines) || lines.length === 0) {
      return res.status(400).json({ error: "Dialogue lines are required." });
    }

    const ai = getGeminiClient();

    // Map lines to content parts with speaker tags and metadata
    const parts = lines.map((line: { speaker: string; text: string; style?: string }) => {
      const isSpeaker1 =
        line.speaker.trim().toLowerCase() === speaker1.name.trim().toLowerCase();
      const resolvedSpeaker = isSpeaker1 ? speaker1.name : speaker2.name;
      const defaultStyle = isSpeaker1 ? speaker1.style : speaker2.style;

      return {
        text: `${resolvedSpeaker}: ${line.text.trim()}`,
        speechMetadata: {
          speaker: resolvedSpeaker,
          style: line.style?.trim() || defaultStyle || undefined,
        },
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash-tts",
      contents: [
        {
          role: "user",
          parts,
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: speaker1.name,
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: speaker1.voice || "Puck" },
                },
              },
              {
                speaker: speaker2.name,
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: speaker2.voice || "Kore" },
                },
              },
            ],
          },
        },
      },
    });

    const candidate = response.candidates?.[0];
    const audioPart = candidate?.content?.parts?.find(
      (part: any) => part.inlineData && part.inlineData.data
    );

    if (!audioPart || !audioPart.inlineData?.data) {
      return res.status(502).json({
        error: "No audio generated from dialogue model.",
      });
    }

    return res.json({
      success: true,
      audioBase64: audioPart.inlineData.data,
      mimeType: audioPart.inlineData.mimeType || "audio/wav",
      speaker1,
      speaker2,
      turnsCount: lines.length,
    });
  } catch (error: any) {
    console.error("Dialogue generation error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to generate dialogue audio.",
    });
  }
});

// 3. Script Director & Vibe Enhancer
ttsRouter.post("/tts/enhance", async (req: Request, res: Response) => {
  try {
    const { text, targetVibe = "expressive" } = req.body;
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Text is required." });
    }

    const ai = getGeminiClient();

    const prompt = `You are an elite ElevenLabs-style Audio Director and Voice Prompt Engineer.
Enhance the following text for speech synthesis with the requested vibe: "${targetVibe}".

Instructions:
1. Insert realistic conversational speech markup supported by modern neural TTS:
   - Scripted vocal bursts: <breath>, <laugh>, <gasp>, <sigh>
   - Natural backchanneling: |yeah|, |mhm|
   - Thoughtful micro-pauses or dramatic beats where effective.
2. Maintain the core message and wording while making the delivery sound deeply organic, vivid, and human.
3. Suggest the optimal voice choice ('Kore' [warm, engaging], 'Puck' [energetic, witty], 'Charon' [deep, resonant], 'Fenrir' [cinematic, gritty], or 'Zephyr' [calm, soothing]).
4. Provide a precision style direction prompt (e.g., "Late-night radio host with intimate close-mic warmth and subtle smile").

Input script:
"""
${text}
"""

Respond ONLY in valid JSON matching this exact structure:
{
  "enhancedText": "...",
  "suggestedVoice": "Kore",
  "suggestedStyle": "...",
  "directorNotes": "..."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      success: true,
      ...parsed,
    });
  } catch (error: any) {
    console.error("Enhance error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to enhance script.",
    });
  }
});
