import React from "react";
import { Sparkles, Radio, Activity, Film, BookHeadphones, Mic2 } from "lucide-react";
import { TTSModel } from "../types/tts";

interface HeaderProps {
  activeTab: "studio" | "dialogue" | "voices" | "history";
  setActiveTab: (tab: "studio" | "dialogue" | "voices" | "history") => void;
  model: TTSModel;
  setModel: (m: TTSModel) => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  model,
  setModel,
  historyCount,
}) => {
  return (
    <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20 ring-1 ring-white/10">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-tight text-white text-lg">
                Eleven<span className="text-violet-400">Vibes</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/30">
                Studio
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 hidden sm:block">
              Neural Voice Synthesis & Vibe Prompting
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800/80">
          <button
            onClick={() => setActiveTab("studio")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "studio"
                ? "bg-zinc-800 text-white shadow-sm ring-1 ring-white/10"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
            }`}
          >
            <Mic2 className="w-3.5 h-3.5 text-violet-400" />
            <span>Voice Studio</span>
          </button>

          <button
            onClick={() => setActiveTab("dialogue")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "dialogue"
                ? "bg-zinc-800 text-white shadow-sm ring-1 ring-white/10"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
            }`}
          >
            <Film className="w-3.5 h-3.5 text-cyan-400" />
            <span>Screenplay</span>
          </button>

          <button
            onClick={() => setActiveTab("voices")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "voices"
                ? "bg-zinc-800 text-white shadow-sm ring-1 ring-white/10"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Voice Lab</span>
          </button>

          <button
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all relative ${
              activeTab === "history"
                ? "bg-zinc-800 text-white shadow-sm ring-1 ring-white/10"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
            }`}
          >
            <BookHeadphones className="w-3.5 h-3.5 text-emerald-400" />
            <span>Vault</span>
            {historyCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-violet-500/20 border border-violet-500/40 text-violet-300 text-[10px] flex items-center justify-center font-bold">
                {historyCount}
              </span>
            )}
          </button>
        </nav>

        {/* Engine Model Toggle */}
        <div className="hidden md:flex items-center gap-2 bg-zinc-900/60 px-2.5 py-1.5 rounded-xl border border-zinc-800/70 text-xs">
          <Activity className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
          <span className="text-zinc-400 font-medium">Engine:</span>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value as TTSModel)}
            className="bg-zinc-800 text-zinc-200 font-mono text-[11px] rounded-lg px-2 py-0.5 border border-zinc-700 focus:outline-none focus:border-violet-500 cursor-pointer"
          >
            <option value="gemini-3.8-flash-tts">
              gemini-3.8-flash-tts (Flagship Studio)
            </option>
            <option value="gemini-3.8-flash-lite-tts">
              gemini-3.8-flash-lite-tts (Ultra Fast)
            </option>
          </select>
        </div>
      </div>
    </header>
  );
};
