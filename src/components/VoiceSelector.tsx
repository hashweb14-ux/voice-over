import React from "react";
import { VoiceProfile, VoiceId } from "../types/tts";
import { VOICES } from "../data/voices";
import { Check, Volume2 } from "lucide-react";

interface VoiceSelectorProps {
  selectedVoiceId: VoiceId;
  onSelectVoice: (voiceId: VoiceId) => void;
  onPreviewVoice?: (voice: VoiceProfile) => void;
  previewingVoiceId?: VoiceId | null;
}

export const VoiceSelector: React.FC<VoiceSelectorProps> = ({
  selectedVoiceId,
  onSelectVoice,
  onPreviewVoice,
  previewingVoiceId,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
          <span>Voice Character</span>
          <span className="text-[10px] text-zinc-500 font-normal">
            (5 Neural Foundations)
          </span>
        </label>
        <span className="text-[11px] text-zinc-400">
          Selected: <strong className="text-violet-400">{selectedVoiceId}</strong>
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {VOICES.map((voice) => {
          const isSelected = voice.id === selectedVoiceId;
          const isPreviewing = previewingVoiceId === voice.id;

          return (
            <div
              key={voice.id}
              onClick={() => onSelectVoice(voice.id)}
              className={`relative group rounded-xl p-3 border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? "bg-zinc-900 border-violet-500/80 shadow-md shadow-violet-500/10 ring-1 ring-violet-500/40"
                  : "bg-zinc-900/60 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900"
              }`}
            >
              <div>
                {/* Avatar and status */}
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${voice.avatarBg} flex items-center justify-center font-bold text-white text-xs shadow-sm`}
                  >
                    {voice.name[0]}
                  </div>

                  {isSelected ? (
                    <div className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center text-white">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  ) : (
                    <span className="text-[10px] text-zinc-400 uppercase font-mono">
                      {voice.gender}
                    </span>
                  )}
                </div>

                {/* Name & Vibe tag */}
                <div className="font-bold text-sm text-white group-hover:text-violet-300 transition-colors">
                  {voice.name}
                </div>
                <p className="text-[11px] text-violet-400 font-medium truncate mt-0.5">
                  {voice.vibe}
                </p>
                <p className="text-[10px] text-zinc-400 line-clamp-2 mt-1 leading-snug">
                  {voice.description}
                </p>
              </div>

              {/* Preview Button */}
              {onPreviewVoice && (
                <div className="mt-2.5 pt-2 border-t border-zinc-800/60 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPreviewVoice(voice);
                    }}
                    className={`text-[10px] flex items-center gap-1 font-medium transition-colors ${
                      isPreviewing
                        ? "text-violet-300 animate-pulse"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>{isPreviewing ? "Auditioning..." : "Audition"}</span>
                  </button>
                  <span className="text-[9px] font-mono text-zinc-500">24kHz</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
