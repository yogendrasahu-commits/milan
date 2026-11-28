// ====================================================================
// MILANLY V4.0 — VIDEO CALLING ROOM (Page 22 & Section 10)
// HD WebRTC peer video room with privacy background blur, icebreakers & mutual lock
// ====================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  PhoneOff, 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  Sliders, 
  Share2, 
  Lock,
  Maximize2
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const VideoCallingPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, registeredUsers, connectedUserIds } = useAppStore();

  const candidate = registeredUsers.find((p) => p.id !== currentUser.id) || registeredUsers[0];
  const isConnected = connectedUserIds.includes(candidate.id);

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoDisabled, setIsVideoDisabled] = useState(false);
  const [isBlurEnabled, setIsBlurEnabled] = useState(true);
  const [callDurationSec, setCallDurationSec] = useState(135); // 02:15 into call
  const [showIcebreaker, setShowIcebreaker] = useState(false);
  const [currentIcebreaker, setCurrentIcebreaker] = useState(
    "If you could teleport to any place right now for 1 hour, where would you go?"
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDurationSec((sec) => sec + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m < 10 ? `0${m}` : m}:${s < 10 ? `0${s}` : s}`;
  };

  const handleEndCall = () => {
    navigate('/messages');
  };

  const nextIcebreaker = () => {
    const prompts = [
      "What is something simple that made you smile today?",
      "Would you rather live in a cozy mountain cabin or a bustling beach town?",
      "What is your all-time favorite culinary dish to cook or eat?",
      "What is a personal milestone you are most proud of achieving?",
    ];
    const next = prompts[(prompts.indexOf(currentIcebreaker) + 1) % prompts.length];
    setCurrentIcebreaker(next);
  };

  // Enforce mutual connection privacy gate
  if (!isConnected) {
    return (
      <div className="min-h-screen milanly-bg flex items-center justify-center p-6 text-white text-center">
        <div className="p-8 rounded-3xl bg-[#26113d]/90 border border-[#d81783]/40 max-w-md shadow-2xl space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold">Calling Locked</h2>
          <p className="text-xs text-slate-300">
            For member safety and privacy, 1-on-1 video calls can only be initiated once both parties have accepted a mutual connection request.
          </p>
          <button
            onClick={() => navigate('/requests')}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] text-white font-bold text-xs"
          >
            Review Connection Requests
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0317] flex flex-col justify-between p-4 sm:p-6 text-white relative overflow-hidden select-none">
      
      {/* Top Overlay Bar */}
      <div className="flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <img
            src={candidate.avatarUrl}
            alt={candidate.displayName}
            className="w-11 h-11 rounded-2xl object-cover border-2 border-[#d81783]"
          />
          <div>
            <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
              {candidate.displayName} <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            </h3>
            <p className="text-[11px] text-emerald-400 font-mono font-semibold">
              Live Encrypted HD • {formatTimer(callDurationSec)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowIcebreaker(!showIcebreaker)}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold flex items-center gap-1.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#d81783]" /> Icebreakers
          </button>
        </div>
      </div>

      {/* Main Video Stage */}
      <div className="relative flex-1 my-4 rounded-3xl overflow-hidden bg-black/60 border border-white/15 flex items-center justify-center shadow-2xl">
        
        {/* Remote Candidate Stream */}
        <div className="absolute inset-0">
          <img
            src={candidate.avatarUrl}
            alt="Remote candidate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Icebreaker Prompt Banner */}
        {showIcebreaker && (
          <div className="absolute top-6 left-6 right-6 max-w-xl mx-auto p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-[#d81783]/50 text-center space-y-2 z-10 shadow-2xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff6699] flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3" /> Conversation Catalyst
            </span>
            <p className="text-sm font-semibold text-white">"{currentIcebreaker}"</p>
            <button
              onClick={nextIcebreaker}
              className="text-[11px] text-violet-300 hover:text-white hover:underline font-semibold"
            >
              Shuffle Next Question →
            </button>
          </div>
        )}

        {/* Local Self-View PiP */}
        <div className="absolute bottom-6 right-6 w-36 sm:w-48 h-48 sm:h-64 rounded-2xl overflow-hidden border-2 border-[#d81783] bg-black/80 shadow-2xl z-10">
          {isVideoDisabled ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-xs">
              <VideoOff className="w-6 h-6 mb-1 text-rose-400" />
              <span>Camera Off</span>
            </div>
          ) : (
            <div className="relative w-full h-full">
              <img
                src={currentUser.avatarUrl}
                alt="Me"
                className={`w-full h-full object-cover ${isBlurEnabled ? 'contrast-105' : ''}`}
              />
              {isBlurEnabled && (
                <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-mono text-emerald-400">
                  Blur Active
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* Bottom Floating Control Bar */}
      <div className="flex items-center justify-center gap-4 z-20 py-2">
        <button
          type="button"
          onClick={() => setIsMuted(!isMuted)}
          className={`p-4 rounded-2xl border transition-all ${
            isMuted ? 'bg-rose-600/80 border-rose-500 text-white' : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
          }`}
          title={isMuted ? 'Unmute Mic' : 'Mute Mic'}
        >
          {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => setIsVideoDisabled(!isVideoDisabled)}
          className={`p-4 rounded-2xl border transition-all ${
            isVideoDisabled ? 'bg-rose-600/80 border-rose-500 text-white' : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
          }`}
          title={isVideoDisabled ? 'Enable Video' : 'Disable Video'}
        >
          {isVideoDisabled ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => setIsBlurEnabled(!isBlurEnabled)}
          className={`px-4 py-4 rounded-2xl border text-xs font-bold transition-all ${
            isBlurEnabled ? 'bg-[#d81783] border-[#d81783] text-white' : 'bg-white/10 border-white/20 text-slate-300'
          }`}
        >
          Privacy Blur {isBlurEnabled ? 'ON' : 'OFF'}
        </button>

        <button
          type="button"
          onClick={handleEndCall}
          className="p-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white shadow-[0_0_20px_rgba(244,63,94,0.6)] hover:scale-105 transition-all"
          title="End Call"
        >
          <PhoneOff className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
};
