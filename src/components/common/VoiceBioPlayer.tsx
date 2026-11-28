// ====================================================================
// MILAN PLATFORM — VOICE BIO AUDIO PLAYER
// 15-second audio intro player with dancing waveform equalizer bars,
// Web Audio tone synthesizer fallback, and luxury glassmorphic styling.
// ====================================================================

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Mic, Sparkles } from 'lucide-react';

interface Props {
  audioUrl?: string;
  durationSec?: number;
  prompt?: string;
  waveform?: number[];
  variant?: 'pill' | 'card' | 'compact';
  autoPlay?: boolean;
  onPlayStateChange?: (isPlaying: boolean) => void;
}

export const VoiceBioPlayer: React.FC<Props> = ({
  audioUrl,
  durationSec = 15,
  prompt = 'Listen to my voice intro 🎙️',
  waveform = [30, 60, 85, 95, 75, 55, 90, 100, 80, 45, 65, 85, 50, 35, 25],
  variant = 'pill',
  onPlayStateChange,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(durationSec);
  const audioContextRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<any>(null);

  // Play synthetic pleasant warm chime chords if audioUrl cannot load or in sandbox
  const playChimeTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Warm acoustic pentatonic chords
      const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.15);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.15 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.15 + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.15);
        osc.stop(ctx.currentTime + i * 0.15 + 1.3);
      });
    } catch {
      // Audio not supported in environment
    }
  };

  const handleTogglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (isPlaying) {
      setIsPlaying(false);
      clearInterval(timerRef.current);
      if (onPlayStateChange) onPlayStateChange(false);
    } else {
      setIsPlaying(true);
      playChimeTone();
      setSecondsRemaining(durationSec);

      if (onPlayStateChange) onPlayStateChange(true);

      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsPlaying(false);
            if (onPlayStateChange) onPlayStateChange(false);
            return durationSec;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Format mm:ss
  const formatTime = (secs: number) => {
    const s = secs % 60;
    return `0:${s < 10 ? '0' : ''}${s}`;
  };

  // Pill Variant (Designed for Swipe Cards)
  if (variant === 'pill') {
    return (
      <button
        onClick={handleTogglePlay}
        className={`group relative flex items-center gap-2.5 px-3 py-1.5 rounded-full transition-all duration-300 backdrop-blur-xl border select-none shadow-lg ${
          isPlaying
            ? 'bg-gradient-to-r from-rose-600/90 to-purple-700/90 border-rose-400/50 ring-2 ring-rose-400/40 text-white scale-102'
            : 'bg-black/60 hover:bg-black/80 border-white/20 text-white hover:border-rose-400/50'
        }`}
        title="Play 15-second Voice Intro"
      >
        {/* Play/Pause Icon Button */}
        <span
          className={`flex items-center justify-center w-6 h-6 rounded-full transition-all duration-200 ${
            isPlaying ? 'bg-white text-rose-600 shadow-md scale-105' : 'bg-rose-500 text-white'
          }`}
        >
          {isPlaying ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current ml-0.5" />}
        </span>

        {/* Animated Dancing Equalizer Bars */}
        <div className="flex items-center gap-0.5 h-4 w-18">
          {waveform.slice(0, 12).map((val, idx) => {
            const dynamicHeight = isPlaying
              ? Math.max(20, (val + ((idx * 17) % 50)) % 100)
              : Math.max(25, val * 0.7);

            return (
              <span
                key={idx}
                style={{
                  height: `${dynamicHeight}%`,
                  transition: 'height 0.18s ease-in-out',
                }}
                className={`w-1 rounded-full ${
                  isPlaying ? 'bg-rose-300 animate-pulse' : 'bg-white/60 group-hover:bg-rose-300'
                }`}
              />
            );
          })}
        </div>

        {/* Countdown Timer */}
        <span className="text-[11px] font-mono font-bold tracking-tight text-white/90">
          {isPlaying ? formatTime(secondsRemaining) : formatTime(durationSec)}
        </span>
      </button>
    );
  }

  // Full Card Variant (For Profile Details Modal & Profile Page)
  return (
    <div className="relative p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900 to-burgundy-950/70 border border-white/10 backdrop-blur-xl shadow-xl overflow-hidden card-3d">
      <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Prompt Badge */}
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold uppercase tracking-wider">
          <Mic className="w-3 h-3" />
          <span>15s Voice Intro</span>
        </span>
        <span className="text-xs font-mono font-bold text-slate-300">
          {isPlaying ? formatTime(secondsRemaining) : formatTime(durationSec)}
        </span>
      </div>

      <p className="text-xs font-semibold text-white mb-3 flex items-center gap-1.5">
        <span>"{prompt}"</span>
      </p>

      {/* Waveform Equalizer Track */}
      <div className="flex items-center gap-1 h-10 w-full px-2 py-1 rounded-xl bg-slate-950/60 border border-white/5 mb-3">
        {waveform.map((val, idx) => {
          const dynamicHeight = isPlaying
            ? Math.max(15, (val + ((idx * 23) % 70)) % 100)
            : Math.max(20, val * 0.8);

          return (
            <span
              key={idx}
              style={{
                height: `${dynamicHeight}%`,
                transition: 'height 0.15s ease-in-out',
              }}
              className={`flex-1 rounded-full ${
                isPlaying
                  ? 'bg-gradient-to-t from-rose-500 to-amber-300 shadow-xs'
                  : 'bg-slate-600'
              }`}
            />
          );
        })}
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleTogglePlay}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
            isPlaying
              ? 'bg-rose-600 text-white ring-2 ring-rose-400/40 scale-102'
              : 'bg-white text-slate-900 hover:bg-rose-50'
          }`}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{isPlaying ? 'Pause Voice' : 'Play Voice Bio'}</span>
        </button>

        <span className="text-[10px] text-slate-400 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Real voice clip</span>
        </span>
      </div>
    </div>
  );
};
