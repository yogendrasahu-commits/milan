// ====================================================================
// MILANLY V4.0 — VOICE INTRODUCTION STUDIO (Page 21 & Section 7)
// High-fidelity 15-second audio bio recording studio with waveform equalizer
// ====================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mic, 
  Square, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  Sparkles, 
  Volume2, 
  Headphones, 
  ArrowLeft,
  ShieldCheck
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const VoiceIntroPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, updateCurrentUser } = useAppStore();

  const [selectedPrompt, setSelectedPrompt] = useState(
    currentUser.voiceBioPrompt || 'My Sunday morning ritual in Gurugram ☕'
  );
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [hasRecorded, setHasRecorded] = useState(!!currentUser.voiceBioUrl);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSeconds, setPlaybackSeconds] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  // Timer countdown while recording
  useEffect(() => {
    let interval: any;
    if (isRecording && secondsLeft > 0) {
      interval = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    } else if (isRecording && secondsLeft === 0) {
      setIsRecording(false);
      setHasRecorded(true);
      setSecondsLeft(15);
    }
    return () => clearInterval(interval);
  }, [isRecording, secondsLeft]);

  // Playback timer
  useEffect(() => {
    let interval: any;
    if (isPlaying && playbackSeconds < 15) {
      interval = setInterval(() => setPlaybackSeconds((s) => s + 1), 1000);
    } else if (isPlaying && playbackSeconds >= 15) {
      setIsPlaying(false);
      setPlaybackSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSeconds]);

  const handleStartRecording = () => {
    setIsPlaying(false);
    setHasRecorded(false);
    setSecondsLeft(15);
    setIsRecording(true);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSaveToProfile = () => {
    updateCurrentUser({
      voiceBioPrompt: selectedPrompt,
      voiceBioDurationSec: 15,
      voiceBioUrl: 'https://actions.google.com/sounds/v1/human_voices/applause_and_cheering.ogg',
      voiceBioWaveform: [25, 50, 80, 60, 95, 75, 45, 90, 85, 55, 35, 70, 50, 30, 20],
    });
    setIsSaved(true);
    setTimeout(() => {
      navigate('/profile');
    }, 1200);
  };

  const prompts = [
    'My Sunday morning ritual in Gurugram ☕',
    'What makes me laugh out loud without fail 🎬',
    'My absolute favorite travel memory ✈️',
    'A core value I never compromise on ✨',
    'The kind of conversation that energizes me 💡',
  ];

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Profile
          </button>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#d81783]">
            <Sparkles className="w-4 h-4" /> 100% Free Voice Bio
          </div>
        </div>

        {/* Studio Card */}
        <div className="p-8 rounded-3xl bg-[#26113d]/90 border border-[#d81783]/40 shadow-2xl backdrop-blur-2xl space-y-8 text-center">
          
          <div className="max-w-md mx-auto space-y-2">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#d81783] to-[#ad1457] flex items-center justify-center text-white mx-auto shadow-[0_0_25px_rgba(216,23,131,0.6)]">
              <Mic className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Voice Introduction Studio</h1>
            <p className="text-xs text-slate-300">
              Record a 15-second snippet to let genuine suitors hear your tone, laugh, and personality.
            </p>
          </div>

          {/* Prompt Selector */}
          <div className="text-left max-w-lg mx-auto space-y-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Choose Your Voice Prompt
            </label>
            <select
              value={selectedPrompt}
              onChange={(e) => setSelectedPrompt(e.target.value)}
              disabled={isRecording}
              className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-xs text-white focus:outline-none focus:border-[#d81783]"
            >
              {prompts.map((p, idx) => (
                <option key={idx} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Recording / Playback Central Display */}
          <div className="p-8 rounded-3xl bg-black/50 border border-white/10 max-w-lg mx-auto space-y-6">
            
            {/* Waveform Equalizer */}
            <div className="h-20 flex items-center justify-center gap-1.5">
              {[15, 35, 60, 45, 85, 70, 95, 65, 40, 80, 50, 30, 20, 55, 75].map((h, i) => (
                <div
                  key={i}
                  style={{
                    height: isRecording
                      ? `${Math.max(12, (h * Math.sin((i + secondsLeft) * 1.5) + 60) % 75)}px`
                      : isPlaying
                      ? `${Math.max(12, (h * Math.cos(i + playbackSeconds) + 50) % 70)}px`
                      : '14px',
                  }}
                  className={`w-1.5 rounded-full transition-all duration-150 ${
                    isRecording ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]' : isPlaying ? 'bg-emerald-400' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* Timer Counter */}
            <div className="text-2xl font-mono font-bold text-white">
              {isRecording ? (
                <span className="text-rose-400 animate-pulse">0:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft} (Recording)</span>
              ) : isPlaying ? (
                <span className="text-emerald-400">0:{playbackSeconds < 10 ? `0${playbackSeconds}` : playbackSeconds} / 0:15</span>
              ) : hasRecorded ? (
                <span>0:15 Ready</span>
              ) : (
                <span className="text-slate-400">0:15 Maximum</span>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              {isRecording ? (
                <button
                  type="button"
                  onClick={handleStopRecording}
                  className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.6)]"
                >
                  <Square className="w-4 h-4 fill-white" /> Stop Recording
                </button>
              ) : hasRecorded ? (
                <>
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.6)]"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? 'Pause' : 'Play Recording'}
                  </button>
                  <button
                    type="button"
                    onClick={handleStartRecording}
                    className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-300"
                    title="Record Again"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleStartRecording}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-105 text-white font-bold text-xs flex items-center gap-2 shadow-[0_0_25px_rgba(216,23,131,0.6)] transition-all"
                >
                  <Mic className="w-4 h-4" /> Tap to Record (15s)
                </button>
              )}
            </div>

          </div>

          {/* Save Action */}
          {hasRecorded && (
            <div className="max-w-md mx-auto pt-4">
              <button
                type="button"
                onClick={handleSaveToProfile}
                disabled={isSaved}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_20px_rgba(216,23,131,0.5)] transition-all flex items-center justify-center gap-2"
              >
                {isSaved ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Saved! Returning to Profile...</span>
                  </>
                ) : (
                  <span>Save Voice Bio to Profile</span>
                )}
              </button>
            </div>
          )}

          {/* Recording Tips */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <Headphones className="w-4 h-4 text-[#d81783] shrink-0 mt-0.5" />
              <p><strong>Natural Warmth:</strong> Speak conversationally as if greeting a friend over chai.</p>
            </div>
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <p><strong>Share a Story:</strong> Specific anecdotes stand out far better than generic greetings.</p>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p><strong>Safe & Genuine:</strong> All audio files are strictly screened for respectful conduct.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
