import React, { useEffect, useRef } from "react";

interface AudioVisualizerProps {
  isPlaying: boolean;
  audioElement: HTMLAudioElement | null;
  accentColor?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isPlaying,
  audioElement,
  accentColor = "#8b5cf6",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  useEffect(() => {
    if (!audioElement) return;

    try {
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioContextRef.current = ctx;
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 128;
          analyserRef.current = analyser;

          const source = ctx.createMediaElementSource(audioElement);
          source.connect(analyser);
          analyser.connect(ctx.destination);
          sourceRef.current = source;
        }
      }
    } catch {
      // If element is already connected or policy restriction, fallback gracefully
    }
  }, [audioElement]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const barCount = 48;
      const barWidth = Math.max(2, (width / barCount) - 2);

      let dataArray: Uint8Array | null = null;
      if (analyserRef.current && isPlaying) {
        dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray as any);
      }

      phase += 0.08;

      for (let i = 0; i < barCount; i++) {
        let barHeight = 4;

        if (isPlaying) {
          if (dataArray && dataArray[i]) {
            barHeight = (dataArray[i] / 255) * (height * 0.85);
          } else {
            // Algorithmic dynamic wave fallback
            const wave = Math.sin(phase + i * 0.3) * Math.cos(phase * 0.7 + i * 0.2);
            const noise = Math.sin(phase * 1.5 + i * 0.5) * 0.4;
            barHeight = Math.max(4, Math.abs(wave + noise) * (height * 0.75));
          }
        } else {
          // Idle gentle shimmer
          const idleWave = Math.sin(phase * 0.25 + i * 0.2) * 3;
          barHeight = Math.max(3, 4 + idleWave);
        }

        const x = i * (barWidth + 2);
        const y = (height - barHeight) / 2;

        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, accentColor);
        gradient.addColorStop(1, "#3b82f6");

        ctx.fillStyle = isPlaying ? gradient : "rgba(255, 255, 255, 0.15)";
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, Math.max(barHeight, 3), 3);
        ctx.fill();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, accentColor]);

  return (
    <div className="w-full h-12 flex items-center justify-center bg-zinc-950/60 rounded-xl px-3 py-1 border border-zinc-850/80 overflow-hidden">
      <canvas
        ref={canvasRef}
        width={400}
        height={48}
        className="w-full h-full block"
      />
    </div>
  );
};
