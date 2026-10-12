import React, { useState } from "react";
import { Sparkles, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { VOCAL_BURSTS } from "../data/voices";

interface VocalBurstsBarProps {
  onInsertTag: (tag: string) => void;
}

export const VocalBurstsBar: React.FC<VocalBurstsBarProps> = ({ onInsertTag }) => {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="bg-zinc-900/50 rounded-xl p-3 border border-zinc-800/80 mb-3">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Vibe Vocal Bursts & Backchanneling</span>
          <span className="text-[10px] text-zinc-400 font-normal">
            (Click to insert into script)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowGuide(!showGuide)}
          className="text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors"
        >
          <HelpCircle className="w-3.5 h-3.5 text-violet-400" />
          <span>How bursts work</span>
          {showGuide ? (
            <ChevronUp className="w-3 h-3" />
          ) : (
            <ChevronDown className="w-3 h-3" />
          )}
        </button>
      </div>

      {/* Button Pills */}
      <div className="flex flex-wrap gap-1.5 items-center">
        {VOCAL_BURSTS.map((burst) => (
          <button
            key={burst.tag}
            type="button"
            onClick={() => onInsertTag(burst.tag)}
            title={burst.desc}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition-all hover:scale-105 active:scale-95 shadow-xs ${burst.color}`}
          >
            {burst.tag}
          </button>
        ))}
      </div>

      {/* Collapsible Explainer Guide */}
      {showGuide && (
        <div className="mt-3 pt-3 border-t border-zinc-800/80 text-xs text-zinc-400 space-y-1.5">
          <p>
            <strong className="text-zinc-200 font-medium">Neural Vibe Prompting:</strong> The
            flagship <code className="text-violet-300 font-mono">gemini-3.8-flash-tts</code>{" "}
            model natively recognizes conversational speech tags:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-1 text-[11px] text-zinc-400">
            <li>
              <span className="text-sky-300 font-mono font-semibold">&lt;breath&gt;</span> /{" "}
              <span className="text-amber-300 font-mono font-semibold">&lt;laugh&gt;</span> /{" "}
              <span className="text-rose-300 font-mono font-semibold">&lt;gasp&gt;</span>: Triggers
              physical human acoustic events with breath pacing and pitch variance.
            </li>
            <li>
              <span className="text-emerald-300 font-mono font-semibold">|yeah|</span> /{" "}
              <span className="text-teal-300 font-mono font-semibold">|mhm|</span>: Emits organic
              conversational backchannel affirmations while listening or transitioning sentences.
            </li>
            <li>
              <span className="text-zinc-200 font-mono font-semibold">[pause 0.5s]</span>: Introduces
              rhythmic pacing and dramatic stillness without dead-air robotic gaps.
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};
