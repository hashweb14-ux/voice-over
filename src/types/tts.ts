export type VoiceId = "Kore" | "Puck" | "Charon" | "Fenrir" | "Zephyr";

export interface VoiceProfile {
  id: VoiceId;
  name: string;
  gender: "Female" | "Male" | "Neutral";
  vibe: string;
  description: string;
  tags: string[];
  color: string;
  avatarBg: string;
  samplePhrase: string;
}

export type TTSModel = "gemini-3.8-flash-tts" | "gemini-3.8-flash-lite-tts";

export interface DialogueLine {
  id: string;
  speaker: string;
  text: string;
  style?: string;
}

export interface SpeakerConfig {
  name: string;
  voice: VoiceId;
  style: string;
}

export interface GenerationRecord {
  id: string;
  timestamp: number;
  type: "single" | "dialogue";
  title: string;
  textPreview: string;
  voiceName: string;
  model: string;
  style?: string;
  audioBase64: string;
  mimeType: string;
  duration?: number;
}
