import React from "react";
import {
  Play,
  Download,
  Trash2,
  Music,
  Clock,
  Sparkles,
  ArrowRight,
  Archive,
} from "lucide-react";
import { GenerationRecord } from "../types/tts";

interface HistoryDrawerProps {
  records: GenerationRecord[];
  onPlayRecord: (record: GenerationRecord) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  activeTrackId?: string;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  records,
  onPlayRecord,
  onDeleteRecord,
  onClearAll,
  activeTrackId,
}) => {
  const formatTimestamp = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleDownload = (record: GenerationRecord) => {
    const a = document.createElement("a");
    a.href = `data:${record.mimeType};base64,${record.audioBase64}`;
    a.download = `${record.voiceName.replace(/\s+/g, "_")}_${record.id}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (records.length === 0) {
    return (
      <div className="bg-zinc-900/30 rounded-2xl p-12 border border-zinc-800/80 text-center max-w-lg mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-zinc-800/60 border border-zinc-700/60 flex items-center justify-center mx-auto mb-4 text-zinc-500">
          <Archive className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-semibold text-zinc-200">
          Audio Vault is Empty
        </h3>
        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
          Synthesize speeches in Voice Studio or create conversations in
          Screenplay mode. Every generation is cached here for instant playback
          and export.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Audio Vault & History
          </h2>
          <p className="text-xs text-zinc-400">
            {records.length} synthesized track{records.length > 1 ? "s" : ""}{" "}
            cached in this session
          </p>
        </div>

        <button
          type="button"
          onClick={onClearAll}
          className="text-xs text-zinc-400 hover:text-rose-400 transition-colors flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Vault</span>
        </button>
      </div>

      {/* Record List */}
      <div className="space-y-2.5">
        {records.map((record) => {
          const isActive = activeTrackId === record.id;

          return (
            <div
              key={record.id}
              className={`rounded-xl p-4 border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                isActive
                  ? "bg-zinc-900/90 border-violet-500/80 shadow-md shadow-violet-500/10 ring-1 ring-violet-500/30"
                  : "bg-zinc-900/40 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/70"
              }`}
            >
              {/* Play Button & Info */}
              <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onPlayRecord(record)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                    isActive
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30 scale-105"
                      : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white"
                  }`}
                  title="Play track"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-xs text-white truncate max-w-sm">
                      {record.title}
                    </span>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/30">
                      {record.voiceName}
                    </span>

                    <span className="text-[10px] text-zinc-400 font-mono">
                      {formatTimestamp(record.timestamp)}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 line-clamp-1 mt-1 font-sans">
                    {record.textPreview}
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => handleDownload(record)}
                  className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-750 text-zinc-300 hover:text-white text-xs font-medium flex items-center gap-1.5 border border-zinc-700/80 transition-colors"
                  title="Download .WAV"
                >
                  <Download className="w-3.5 h-3.5 text-violet-400" />
                  <span>WAV</span>
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteRecord(record.id)}
                  className="p-1.5 text-zinc-500 hover:text-rose-400 rounded-lg hover:bg-zinc-800 transition-colors"
                  title="Delete from vault"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
