import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { SingleSpeakerStudio } from "./components/SingleSpeakerStudio";
import { DialogueStudio } from "./components/DialogueStudio";
import { VoiceLab } from "./components/VoiceLab";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { AudioPlayerDock } from "./components/AudioPlayerDock";
import {
  VoiceId,
  TTSModel,
  GenerationRecord,
  VoiceProfile,
} from "./types/tts";
import { VOICES } from "./data/voices";

const STORAGE_KEY = "eleven_vibes_history_records";

export default function App() {
  const [activeTab, setActiveTab] = useState<"studio" | "dialogue" | "voices" | "history">("studio");
  const [model, setModel] = useState<TTSModel>("gemini-3.8-flash-tts");
  const [history, setHistory] = useState<GenerationRecord[]>([]);
  const [currentTrack, setCurrentTrack] = useState<GenerationRecord | null>(null);
  const [previewingVoiceId, setPreviewingVoiceId] = useState<VoiceId | null>(null);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
          if (parsed.length > 0 && !currentTrack) {
            setCurrentTrack(parsed[0]);
          }
        }
      }
    } catch {
      // Local storage fallback
    }
  }, []);

  // Save history to localStorage
  const saveRecords = (newRecords: GenerationRecord[]) => {
    setHistory(newRecords);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newRecords));
    } catch {
      // Ignore storage quota
    }
  };

  const handleAudioGenerated = (record: GenerationRecord) => {
    const updated = [record, ...history.filter((r) => r.id !== record.id)];
    saveRecords(updated);
    setCurrentTrack(record);
  };

  const handleDeleteRecord = (id: string) => {
    const updated = history.filter((r) => r.id !== id);
    saveRecords(updated);
    if (currentTrack?.id === id) {
      setCurrentTrack(updated.length > 0 ? updated[0] : null);
    }
  };

  const handleClearHistory = () => {
    saveRecords([]);
    setCurrentTrack(null);
  };

  // Instant voice audition
  const handleAuditionVoice = async (voice: VoiceProfile, customPhrase?: string) => {
    if (previewingVoiceId) return;
    setPreviewingVoiceId(voice.id);

    try {
      const textToSpeak = customPhrase || voice.samplePhrase;
      const res = await fetch("/api/tts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: textToSpeak,
          voiceName: voice.id,
          style: voice.vibe,
          model: "gemini-3.8-flash-lite-tts", // fast for auditions
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Audition failed");
      }

      const auditionRecord: GenerationRecord = {
        id: "audition_" + Date.now(),
        timestamp: Date.now(),
        type: "single",
        title: `Audition: ${voice.name} (${voice.vibe})`,
        textPreview: textToSpeak,
        voiceName: voice.name,
        model: "gemini-3.8-flash-lite-tts",
        style: voice.vibe,
        audioBase64: data.audioBase64,
        mimeType: data.mimeType || "audio/wav",
      };

      setCurrentTrack(auditionRecord);
    } catch (err) {
      console.error("Voice audition error:", err);
    } finally {
      setPreviewingVoiceId(null);
    }
  };

  const handleUseVoiceInStudio = (voiceId: VoiceId) => {
    setActiveTab("studio");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans pb-28">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        model={model}
        setModel={setModel}
        historyCount={history.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === "studio" && (
          <SingleSpeakerStudio
            model={model}
            onAudioGenerated={handleAudioGenerated}
            onPreviewVoice={(v) => handleAuditionVoice(v)}
            previewingVoiceId={previewingVoiceId}
          />
        )}

        {activeTab === "dialogue" && (
          <DialogueStudio onAudioGenerated={handleAudioGenerated} />
        )}

        {activeTab === "voices" && (
          <VoiceLab
            onAuditionVoice={handleAuditionVoice}
            previewingVoiceId={previewingVoiceId}
            onUseVoiceInStudio={handleUseVoiceInStudio}
          />
        )}

        {activeTab === "history" && (
          <HistoryDrawer
            records={history}
            onPlayRecord={(rec) => setCurrentTrack(rec)}
            onDeleteRecord={handleDeleteRecord}
            onClearAll={handleClearHistory}
            activeTrackId={currentTrack?.id}
          />
        )}
      </main>

      {/* ElevenLabs Style Audio Player Dock */}
      <AudioPlayerDock currentTrack={currentTrack} />
    </div>
  );
}
