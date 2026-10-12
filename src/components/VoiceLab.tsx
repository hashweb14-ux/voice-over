import React, { useState } from "react";
import {
  Sparkles,
  Volume2,
  Mic,
  Tag,
  ArrowRight,
  Headphones,
  Sliders,
} from "lucide-react";
import { VoiceProfile, VoiceId } from "../types/tts";
import { VOICES } from "../data/voices";

interface VoiceLabProps {
  onAuditionVoice: (voice: VoiceProfile, phrase?: string) => void;
  previewingVoiceId: VoiceId | null;
  onUseVoiceInStudio: (voiceId: VoiceId) => void;
}

export const VoiceLab: React.FC<VoiceLabProps> = ({
  onAuditionVoice,
  previewingVoiceId,
  onUseVoiceInStudio,
}) => {
  const [customAuditionText, setCustomAuditionText] = useState("");

  return (
    <div className="space-y-6">
      {/* Introduction Card */}
      <section className="bg-gradient-to-r from-violet-950/40 via-zinc-900/60 to-cyan-950/40 rounded-2xl p-5 border border-violet-500/20 shadow-sm">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Neural Acoustic Foundations</span>
          </div>
          <h2 className="text-lg font-bold text-white tracking-tight">
            Voice Design & Audition Laboratory
          </h2>
          <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
            Test and audition each neural voice timbre. You can audition default
            signature phrases or type your custom benchmark line below.
          </p>
        </div>

        {/* Custom audition phrase input */}
        <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            value={customAuditionText}
            onChange={(e) => setCustomAuditionText(e.target.value)}
            placeholder="Type a custom audition phrase (or leave blank to use voice signature)..."
            className="flex-1 bg-zinc-950/80 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500"
          />
          {customAuditionText && (
            <button
              type="button"
              onClick={() => setCustomAuditionText("")}
              className="text-xs text-zinc-400 hover:text-zinc-200 px-2"
            >
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Voice Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {VOICES.map((voice) => {
          const isPreviewing = previewingVoiceId === voice.id;

          return (
            <div
              key={voice.id}
              className="bg-zinc-900/40 rounded-2xl p-5 border border-zinc-800/80 hover:border-zinc-700/90 transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                {/* Header with avatar & tags */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${voice.avatarBg} flex items-center justify-center font-bold text-white text-base shadow-md`}
                    >
                      {voice.name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base group-hover:text-violet-300 transition-colors">
                        {voice.name}
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-400">
                        {voice.gender} • 24kHz Mono
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                    {voice.vibe}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-zinc-300 leading-relaxed mb-3">
                  {voice.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {voice.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-zinc-950 text-zinc-400 border border-zinc-800/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Signature Sample quote */}
                <div className="bg-zinc-950/70 rounded-xl p-3 border border-zinc-850/80 text-xs text-zinc-300 italic mb-4">
                  &ldquo;
                  {customAuditionText.trim()
                    ? customAuditionText.trim()
                    : voice.samplePhrase}
                  &rdquo;
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/60">
                <button
                  type="button"
                  onClick={() =>
                    onAuditionVoice(
                      voice,
                      customAuditionText.trim() || undefined
                    )
                  }
                  disabled={isPreviewing}
                  className="flex-1 py-2 px-3 rounded-xl bg-violet-600/20 hover:bg-violet-600/30 text-violet-200 border border-violet-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                >
                  <Volume2 className="w-3.5 h-3.5 text-violet-400" />
                  <span>{isPreviewing ? "Auditioning..." : "Audition Voice"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onUseVoiceInStudio(voice.id)}
                  className="py-2 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-750 text-zinc-200 text-xs font-medium flex items-center gap-1 transition-colors hover:text-white"
                  title="Load voice in studio"
                >
                  <span>Use in Studio</span>
                  <ArrowRight className="w-3 h-3 text-zinc-400" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
