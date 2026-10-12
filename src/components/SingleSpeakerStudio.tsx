import React, { useState, useRef } from "react";
import {
  Wand2,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  FileText,
  AlertCircle,
  Clock,
  Type,
} from "lucide-react";
import { VoiceId, TTSModel, GenerationRecord, VoiceProfile } from "../types/tts";
import { VOICES, VIBE_STYLE_PRESETS, SAMPLE_SCRIPTS } from "../data/voices";
import { VoiceSelector } from "./VoiceSelector";
import { VocalBurstsBar } from "./VocalBurstsBar";

interface SingleSpeakerStudioProps {
  model: TTSModel;
  onAudioGenerated: (record: GenerationRecord) => void;
  onPreviewVoice: (voice: VoiceProfile) => void;
  previewingVoiceId: VoiceId | null;
}

export const SingleSpeakerStudio: React.FC<SingleSpeakerStudioProps> = ({
  model,
  onAudioGenerated,
  onPreviewVoice,
  previewingVoiceId,
}) => {
  const [selectedVoiceId, setSelectedVoiceId] = useState<VoiceId>("Kore");
  const [scriptText, setScriptText] = useState(
    "Welcome to ElevenVibes. <breath> You can prompt custom tone, natural pauses, and conversational backchanneling. <laugh> Listen closely to the nuance."
  );
  const [selectedVibePreset, setSelectedVibePreset] = useState("expressive");
  const [customStyle, setCustomStyle] = useState(
    "Organic conversational delivery with realistic pauses, micro-expressions, and warm human emotion"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [directorNotes, setDirectorNotes] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Character & word count
  const wordCount = scriptText.trim() ? scriptText.trim().split(/\s+/).length : 0;
  const charCount = scriptText.length;
  // Average speaking rate: ~140 words per minute -> ~2.3 words/sec
  const estimatedSeconds = Math.max(1, Math.round(wordCount / 2.3));

  // Insert tag at cursor position in textarea
  const handleInsertTag = (tag: string) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      setScriptText((prev) => prev + " " + tag);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const nextText = text.substring(0, start) + (start > 0 && text[start - 1] !== " " ? " " : "") + tag + " " + text.substring(end);
    setScriptText(nextText);

    // Restore focus and cursor position after insertion
    setTimeout(() => {
      textarea.focus();
      const nextPos = start + tag.length + 2;
      textarea.setSelectionRange(nextPos, nextPos);
    }, 10);
  };

  const handleSelectPreset = (presetId: string) => {
    setSelectedVibePreset(presetId);
    const found = VIBE_STYLE_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setCustomStyle(found.prompt);
    }
  };

  const handleLoadSample = (sample: (typeof SAMPLE_SCRIPTS)[0]) => {
    setScriptText(sample.text);
    setSelectedVoiceId(sample.voice);
    setCustomStyle(sample.style);
    const foundPreset = VIBE_STYLE_PRESETS.find((p) => p.label === sample.vibe);
    if (foundPreset) {
      setSelectedVibePreset(foundPreset.id);
    }
  };

  // AI Prompt Director: Enhance script with vocal bursts & style
  const handleEnhanceScript = async () => {
    if (!scriptText.trim()) return;
    setIsEnhancing(true);
    setErrorMessage(null);

    try {
      const activePreset = VIBE_STYLE_PRESETS.find((p) => p.id === selectedVibePreset);
      const res = await fetch("/api/tts/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: scriptText,
          targetVibe: activePreset?.label || customStyle,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Enhance failed");
      }

      if (data.enhancedText) {
        setScriptText(data.enhancedText);
      }
      if (data.suggestedStyle) {
        setCustomStyle(data.suggestedStyle);
      }
      if (data.suggestedVoice && VOICES.some((v) => v.id === data.suggestedVoice)) {
        setSelectedVoiceId(data.suggestedVoice as VoiceId);
      }
      if (data.directorNotes) {
        setDirectorNotes(data.directorNotes);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to enhance script.");
    } finally {
      setIsEnhancing(false);
    }
  };

  // Generate speech
  const handleGenerate = async () => {
    if (!scriptText.trim() || isGenerating) return;
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/tts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: scriptText,
          voiceName: selectedVoiceId,
          style: customStyle,
          model,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Speech generation failed.");
      }

      const activeVoice = VOICES.find((v) => v.id === selectedVoiceId);

      const record: GenerationRecord = {
        id: "gen_" + Date.now(),
        timestamp: Date.now(),
        type: "single",
        title: scriptText.slice(0, 36).trim() + (scriptText.length > 36 ? "..." : ""),
        textPreview: scriptText,
        voiceName: selectedVoiceId,
        model,
        style: customStyle,
        audioBase64: data.audioBase64,
        mimeType: data.mimeType || "audio/wav",
        duration: estimatedSeconds,
      };

      onAudioGenerated(record);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to generate speech. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle Ctrl/Cmd + Enter to trigger generation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleGenerate();
    }
  };

  const selectedVoice = VOICES.find((v) => v.id === selectedVoiceId);

  return (
    <div className="space-y-6">
      {/* 1. Voice Selection Row */}
      <section className="bg-zinc-900/40 rounded-2xl p-4 sm:p-5 border border-zinc-800/80 shadow-sm">
        <VoiceSelector
          selectedVoiceId={selectedVoiceId}
          onSelectVoice={setSelectedVoiceId}
          onPreviewVoice={onPreviewVoice}
          previewingVoiceId={previewingVoiceId}
        />
      </section>

      {/* 2. Vibe Delivery & Style Engine */}
      <section className="bg-zinc-900/40 rounded-2xl p-4 sm:p-5 border border-zinc-800/80 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Vibe & Delivery Direction</span>
            <span className="text-[10px] text-zinc-500 font-normal">
              (Guides emotional timbre & cadence)
            </span>
          </label>

          {/* Quick preset selector pills */}
          <div className="flex flex-wrap items-center gap-1">
            {VIBE_STYLE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPreset(p.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  selectedVibePreset === p.id
                    ? "bg-violet-600/30 text-violet-300 border border-violet-500/50 shadow-xs"
                    : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Style Prompt Input */}
        <div>
          <input
            type="text"
            value={customStyle}
            onChange={(e) => setCustomStyle(e.target.value)}
            placeholder="Describe delivery vibe: e.g. Whispering mysteriously with dry wit..."
            className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
          />
        </div>
      </section>

      {/* 3. Script Editor & Bursts Bar */}
      <section className="bg-zinc-900/40 rounded-2xl p-4 sm:p-5 border border-zinc-800/80 shadow-sm space-y-3">
        {/* Header with Sample Scripts & AI Enhance */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-300">Script Composition</span>
            {/* Sample Scripts Menu */}
            <div className="relative inline-block text-left">
              <select
                onChange={(e) => {
                  const s = SAMPLE_SCRIPTS.find((item) => item.title === e.target.value);
                  if (s) handleLoadSample(s);
                }}
                defaultValue=""
                className="bg-zinc-900 hover:bg-zinc-850 text-zinc-300 text-[11px] px-2.5 py-1 rounded-lg border border-zinc-800 focus:outline-none cursor-pointer"
              >
                <option value="" disabled>
                  Load Sample Script...
                </option>
                {SAMPLE_SCRIPTS.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title} ({s.voice})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleEnhanceScript}
              disabled={isEnhancing || !scriptText.trim()}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 border border-violet-500/30 text-xs font-medium transition-all disabled:opacity-50"
            >
              <Wand2 className={`w-3.5 h-3.5 ${isEnhancing ? "animate-spin" : ""}`} />
              <span>{isEnhancing ? "Polishing Vibe..." : "AI Vibe Director"}</span>
            </button>

            <button
              type="button"
              onClick={() => setScriptText("")}
              className="px-2 py-1 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 text-xs transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Vocal Bursts Pills Toolbar */}
        <VocalBurstsBar onInsertTag={handleInsertTag} />

        {/* Script Textarea */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            rows={5}
            value={scriptText}
            onChange={(e) => setScriptText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your script here. Click any burst tag above to add human breath, chuckles, or backchannels..."
            className="w-full bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 font-sans leading-relaxed resize-y"
          />
        </div>

        {/* Script Metadata bar */}
        <div className="flex flex-wrap items-center justify-between text-xs text-zinc-400 pt-1">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Type className="w-3.5 h-3.5 text-zinc-500" />
              <span>{charCount} characters</span>
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-zinc-500" />
              <span>{wordCount} words</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              <span>Est. ~{estimatedSeconds}s</span>
            </span>
          </div>

          <span className="text-[11px] text-zinc-500 hidden sm:inline">
            Press <kbd className="font-mono bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-300">⌘ + Enter</kbd> to generate
          </span>
        </div>

        {/* Director Notes if AI enhanced */}
        {directorNotes && (
          <div className="bg-violet-950/30 border border-violet-800/40 rounded-xl p-3 text-xs text-violet-200">
            <strong className="text-violet-300 font-medium">Director Note:</strong> {directorNotes}
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="bg-rose-950/50 border border-rose-800/60 rounded-xl p-3 text-xs text-rose-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
            <div>
              <p className="font-semibold">Generation Failed</p>
              <p className="text-rose-300/80 mt-0.5">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Generate Primary Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating || !scriptText.trim()}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-700 hover:from-violet-500 hover:to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-violet-600/25 border border-violet-400/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-violet-600/40 active:scale-[0.99]"
          >
            {isGenerating ? (
              <>
                <div className="flex items-center gap-1 h-4">
                  <div className="w-1 bg-white h-full animate-wave-1 rounded-full"></div>
                  <div className="w-1 bg-white h-full animate-wave-2 rounded-full"></div>
                  <div className="w-1 bg-white h-full animate-wave-3 rounded-full"></div>
                  <div className="w-1 bg-white h-full animate-wave-4 rounded-full"></div>
                </div>
                <span>Synthesizing Voice ({selectedVoiceId})...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Generate Speech ({selectedVoiceId})</span>
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
};
