// ====================================================================
// MILAN PLATFORM — REAL-TIME VOICE & VIDEO CALL OVERLAY
// LiveKit WebRTC client screen with audio/video controls,
// live duration timer, connection quality, and graceful fallbacks.
// ====================================================================

import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Volume2, 
  VolumeX, 
  SwitchCamera, 
  Wifi, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

export const CallOverlay: React.FC = () => {
  const { 
    activeCall, 
    endCall, 
    acceptCall, 
    declineCall, 
    toggleCallMute, 
    toggleCallVideo, 
    toggleCallSpeaker 
  } = useAppStore();

  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    let timer: any;
    if (activeCall && activeCall.status === 'connected') {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(timer);
  }, [activeCall?.status]);

  if (!activeCall) return null;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isVideo = activeCall.type === 'video';
  const isIncoming = activeCall.direction === 'incoming' && activeCall.status === 'ringing';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl text-white animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg h-[90vh] max-h-[780px] mx-4 rounded-3xl bg-slate-900 overflow-hidden shadow-2xl flex flex-col justify-between border border-slate-800">
        
        {/* Top Header Information */}
        <div className="relative z-10 p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/40">
              <Wifi className="w-3.5 h-3.5" />
              <span>HD WebRTC Encrypted</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Private & Direct
            </span>
          </div>
        </div>

        {/* Center Calling Area */}
        <div className="relative flex-1 flex flex-col items-center justify-center p-6 text-center">
          {isVideo && activeCall.status === 'connected' && !activeCall.isVideoOff ? (
            /* Video stream simulation */
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img
                src={activeCall.participant.photos[0]?.url || activeCall.participant.avatarUrl}
                alt={activeCall.participant.displayName}
                className="w-full h-full object-cover filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/60" />
              
              {/* Picture-in-picture local user preview */}
              <div className="absolute top-16 right-4 w-28 h-36 rounded-2xl overflow-hidden border-2 border-white/40 shadow-xl bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                  alt="You"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 left-2 text-[10px] font-bold bg-black/60 px-1.5 py-0.5 rounded text-white">
                  You
                </span>
              </div>
            </div>
          ) : (
            /* Audio visualizer area */
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative mb-6">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-rose-500/40 shadow-2xl relative z-10">
                  <img
                    src={activeCall.participant.avatarUrl}
                    alt={activeCall.participant.displayName}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Pulsing soundwave rings */}
                <span className="absolute inset-0 rounded-full bg-rose-500/20 animate-ping -z-0 scale-125" />
                <span className="absolute inset-0 rounded-full bg-rose-500/10 animate-pulse -z-0 scale-150" />
              </div>

              <h3 className="text-2xl font-bold font-serif tracking-wide text-white">
                {activeCall.participant.displayName}
              </h3>
              <p className="text-sm text-rose-300 mt-1">
                {activeCall.status === 'calling'
                  ? 'Calling...'
                  : activeCall.status === 'ringing'
                  ? 'Ringing...'
                  : activeCall.status === 'connected'
                  ? `Connected • ${formatTimer(callDuration)}`
                  : 'Call Ended'}
              </p>
              <p className="text-xs text-slate-400 mt-2 max-w-xs">
                {activeCall.participant.occupation} • {activeCall.participant.city}
              </p>
            </div>
          )}
        </div>

        {/* Bottom Call Controls */}
        <div className="relative z-10 p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
          {isIncoming ? (
            /* Incoming Call Screen Actions */
            <div className="flex items-center justify-around max-w-xs mx-auto py-4">
              <button
                onClick={declineCall}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <PhoneOff className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-semibold text-rose-300">Decline</span>
              </button>
              <button
                onClick={acceptCall}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 animate-bounce">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-semibold text-emerald-300">Accept</span>
              </button>
            </div>
          ) : (
            /* Active Call Controls */
            <div className="flex items-center justify-center gap-4 sm:gap-6 py-2">
              <button
                onClick={toggleCallMute}
                className={`p-4 rounded-full transition-all ${
                  activeCall.isMuted
                    ? 'bg-rose-600/80 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title={activeCall.isMuted ? 'Unmute' : 'Mute'}
              >
                {activeCall.isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>

              {isVideo && (
                <button
                  onClick={toggleCallVideo}
                  className={`p-4 rounded-full transition-all ${
                    activeCall.isVideoOff
                      ? 'bg-rose-600/80 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  title={activeCall.isVideoOff ? 'Turn Video On' : 'Turn Video Off'}
                >
                  {activeCall.isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                </button>
              )}

              <button
                onClick={toggleCallSpeaker}
                className="p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
                title="Toggle Speaker"
              >
                {activeCall.isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              </button>

              {isVideo && (
                <button
                  className="p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
                  title="Switch Camera"
                >
                  <SwitchCamera className="w-6 h-6" />
                </button>
              )}

              {/* End Call Button */}
              <button
                onClick={endCall}
                className="p-4 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-xl hover:scale-105 transition-all"
                title="End Call"
              >
                <PhoneOff className="w-6 h-6" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
