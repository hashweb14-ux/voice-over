import React, { useState } from "react";
import {
  Film,
  Plus,
  Trash2,
  Play,
  RotateCcw,
  Sparkles,
  Users,
  AlertCircle,
  FileText,
} from "lucide-react";
import { VoiceId, DialogueLine, SpeakerConfig, GenerationRecord } from "../types/tts";
import { VOICES, SAMPLE_SCREENPLAYS, VOCAL_BURSTS } from "../data/voices";

interface DialogueStudioProps {
  onAudioGenerated: (record: GenerationRecord) => void;
}

export const DialogueStudio: React.FC<DialogueStudioProps> = ({ onAudioGenerated }) => {
  const [speaker1, setSpeaker1] = useState<SpeakerConfig>({
    name: "Alex",
    voice: "Puck",
    style: "Enthusiastic podcast host",
  });

  const [speaker2, setSpeaker2] = useState<SpeakerConfig>({
    name: "Sam",
    voice: "Kore",
    style: "Curious, articulate co-host",
  });

  const [lines, setLines] = useState<DialogueLine[]>([
    {
      id: "1",
      speaker: "Alex",
      text: "Welcome back everyone! <breath> Today we are diving into generative speech models.",
      style: "Enthusiastic podcast host",
    },
    {
      id: "2",
      speaker: "Sam",
      text: "That's right, |yeah| it has been a wild week for neural audio.",
      style: "Curious, articulate co-host",
    },
    {
      id: "3",
      speaker: "Alex",
      text: "Did you hear the new vocal burst benchmarks? <laugh> It's almost uncanny.",
      style: "Excited and laughing",
    },
    {
      id: "4",
      speaker: "Sam",
      text: "|mhm| The way it handles natural breathing and sighs makes all the difference.",
      style: "Impressed and nodding",
    },
  ]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAddLine = () => {
    const lastSpeaker = lines.length > 0 ? lines[lines.length - 1].speaker : speaker1.name;
    const nextSpeaker = lastSpeaker === speaker1.name ? speaker2.name : speaker1.name;
    const newLine: DialogueLine = {
      id: "line_" + Date.now(),
      speaker: nextSpeaker,
      text: "",
      style: "",
    };
    setLines([...lines, newLine]);
  };

  const handleUpdateLine = (id: string, field: keyof DialogueLine, value: string) => {
    setLines(lines.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  };

  const handleDeleteLine = (id: string) => {
    if (lines.length <= 1) return;
    setLines(lines.filter((l) => l.id !== id));
  };

  const handleInsertTagToLine = (lineId: string, tag: string) => {
    setLines(
      lines.map((l) => {
        if (l.id !== lineId) return l;
        const nextText = l.text ? `${l.text} ${tag}` : tag;
        return { ...l, text: nextText };
      })
    );
  };

  const handleLoadTemplate = (template: (typeof SAMPLE_SCREENPLAYS)[0]) => {
    setSpeaker1(template.speaker1);
    setSpeaker2(template.speaker2);
    setLines(template.lines);
  };

  const handleGenerate = async () => {
    if (lines.length === 0 || isGenerating) return;

    // Check if lines are populated
    const hasEmpty = lines.some((l) => !l.text.trim());
    if (hasEmpty) {
      setErrorMessage("Please ensure all dialogue lines have text before generating.");
      return;
    }

    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/tts/dialogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          speaker1,
          speaker2,
          lines,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Screenplay generation failed.");
      }

      const record: GenerationRecord = {
        id: "gen_dialogue_" + Date.now(),
        timestamp: Date.now(),
        type: "dialogue",
        title: `Dialogue: ${speaker1.name} & ${speaker2.name}`,
        textPreview: lines.map((l) => `${l.speaker}: ${l.text}`).join(" \n "),
        voiceName: `${speaker1.name} (${speaker1.voice}) & ${speaker2.name} (${speaker2.voice})`,
        model: "gemini-3.8-flash-tts",
        style: `Dual Speaker Screenplay (${lines.length} turns)`,
        audioBase64: data.audioBase64,
        mimeType: data.mimeType || "audio/wav",
      };

      onAudioGenerated(record);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to generate dialogue audio.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Speaker Configuration Cards */}
      <section className="bg-zinc-900/40 rounded-2xl p-4 sm:p-5 border border-zinc-800/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-semibold text-zinc-200">
              Dual Speaker Voice Assignees
            </h3>
          </div>

          {/* Screenplay Templates */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-400 hidden sm:inline">Templates:</span>
            <select
              onChange={(e) => {
                const found = SAMPLE_SCREENPLAYS.find((t) => t.title === e.target.value);
                if (found) handleLoadTemplate(found);
              }}
              defaultValue=""
              className="bg-zinc-900 text-zinc-300 text-[11px] px-2.5 py-1 rounded-lg border border-zinc-800 focus:outline-none cursor-pointer"
            >
              <option value="" disabled>
                Load Screenplay Preset...
              </option>
              {SAMPLE_SCREENPLAYS.map((t) => (
                <option key={t.title} value={t.title}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Speaker 1 Card */}
          <div className="bg-zinc-950/70 rounded-xl p-3.5 border border-cyan-500/30 ring-1 ring-cyan-500/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wide">
                Speaker 1
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                Voice: {speaker1.voice}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-zinc-400 block mb-1">
                  Character Name
                </label>
                <input
                  type="text"
                  value={speaker1.name}
                  onChange={(e) =>
                    setSpeaker1({ ...speaker1, name: e.target.value })
                  }
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 block mb-1">
                  Neural Voice
                </label>
                <select
                  value={speaker1.voice}
                  onChange={(e) =>
                    setSpeaker1({ ...speaker1, voice: e.target.value as VoiceId })
                  }
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
                >
                  {VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.gender} - {v.vibe})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 block mb-1">
                Vocal Persona Direction
              </label>
              <input
                type="text"
                value={speaker1.style}
                onChange={(e) =>
                  setSpeaker1({ ...speaker1, style: e.target.value })
                }
                placeholder="e.g. Enthusiastic podcast host"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Speaker 2 Card */}
          <div className="bg-zinc-950/70 rounded-xl p-3.5 border border-violet-500/30 ring-1 ring-violet-500/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-violet-400 uppercase tracking-wide">
                Speaker 2
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                Voice: {speaker2.voice}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-zinc-400 block mb-1">
                  Character Name
                </label>
                <input
                  type="text"
                  value={speaker2.name}
                  onChange={(e) =>
                    setSpeaker2({ ...speaker2, name: e.target.value })
                  }
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 block mb-1">
                  Neural Voice
                </label>
                <select
                  value={speaker2.voice}
                  onChange={(e) =>
                    setSpeaker2({ ...speaker2, voice: e.target.value as VoiceId })
                  }
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-violet-500 cursor-pointer"
                >
                  {VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.gender} - {v.vibe})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 block mb-1">
                Vocal Persona Direction
              </label>
              <input
                type="text"
                value={speaker2.style}
                onChange={(e) =>
                  setSpeaker2({ ...speaker2, style: e.target.value })
                }
                placeholder="e.g. Curious, articulate co-host"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Turn by Turn Dialogue Lines */}
      <section className="bg-zinc-900/40 rounded-2xl p-4 sm:p-5 border border-zinc-800/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-violet-400" />
            <h3 className="text-xs font-semibold text-zinc-200">
              Screenplay Script ({lines.length} conversational turns)
            </h3>
          </div>

          <button
            type="button"
            onClick={handleAddLine}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Turn</span>
          </button>
        </div>

        {/* Lines List */}
        <div className="space-y-3">
          {lines.map((line, index) => {
            const isSpk1 = line.speaker === speaker1.name;
            return (
              <div
                key={line.id}
                className={`rounded-xl p-3.5 border transition-all ${
                  isSpk1
                    ? "bg-zinc-950/60 border-cyan-900/40 hover:border-cyan-700/60"
                    : "bg-zinc-950/60 border-violet-900/40 hover:border-violet-700/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  {/* Speaker selector toggle */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-zinc-500 w-4">
                      #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateLine(
                          line.id,
                          "speaker",
                          isSpk1 ? speaker2.name : speaker1.name
                        )
                      }
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold transition-all ${
                        isSpk1
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                          : "bg-violet-500/20 text-violet-300 border border-violet-500/40"
                      }`}
                    >
                      {line.speaker}
                    </button>

                    {/* Turn style prompt */}
                    <input
                      type="text"
                      value={line.style || ""}
                      onChange={(e) =>
                        handleUpdateLine(line.id, "style", e.target.value)
                      }
                      placeholder="Line inflection (e.g. Whispering, laughing)..."
                      className="bg-zinc-900/80 border border-zinc-800/80 rounded-md px-2 py-0.5 text-[11px] text-zinc-300 w-44 sm:w-60 focus:outline-none focus:border-zinc-600"
                    />
                  </div>

                  {/* Delete button */}
                  {lines.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteLine(line.id)}
                      className="p-1 text-zinc-500 hover:text-rose-400 rounded transition-colors"
                      title="Remove turn"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Textarea */}
                <textarea
                  rows={2}
                  value={line.text}
                  onChange={(e) => handleUpdateLine(line.id, "text", e.target.value)}
                  placeholder={`What does ${line.speaker} say?`}
                  className="w-full bg-zinc-900/90 border border-zinc-800 rounded-lg p-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500"
                />

                {/* Quick burst insertions */}
                <div className="flex flex-wrap items-center gap-1 mt-2">
                  <span className="text-[10px] text-zinc-400 mr-1">Bursts:</span>
                  {["<breath>", "<laugh>", "<gasp>", "|yeah|", "|mhm|"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleInsertTagToLine(line.id, tag)}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-700 hover:text-white"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Turn shortcut */}
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={handleAddLine}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-xs text-zinc-300 border border-zinc-800 transition-colors"
          >
            <Plus className="w-4 h-4 text-violet-400" />
            <span>Add Next Dialogue Turn</span>
          </button>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="bg-rose-950/50 border border-rose-800/60 rounded-xl p-3 text-xs text-rose-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
            <p>{errorMessage}</p>
          </div>
        )}

        {/* Generate Dual Screenplay Audio Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 text-white font-semibold text-sm shadow-lg shadow-cyan-600/20 border border-cyan-400/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-cyan-600/30 active:scale-[0.99]"
          >
            {isGenerating ? (
              <>
                <div className="flex items-center gap-1 h-4">
                  <div className="w-1 bg-white h-full animate-wave-1 rounded-full"></div>
                  <div className="w-1 bg-white h-full animate-wave-2 rounded-full"></div>
                  <div className="w-1 bg-white h-full animate-wave-3 rounded-full"></div>
                  <div className="w-1 bg-white h-full animate-wave-4 rounded-full"></div>
                </div>
                <span>Synthesizing Dual Conversation...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>
                  Generate Dialogue ({speaker1.name} & {speaker2.name})
                </span>
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
};
