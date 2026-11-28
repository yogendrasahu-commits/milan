// ====================================================================
// MILAN PLATFORM — VISIONOS FLOATING CAPSULE DOCK
// Ultra-Modern Spatial Dynamic Island Dock (Apple VisionOS / Spatial Obsidian Glass)
// Core Tabs: 1. Discover | 2. Map | ⚡ Spark Orb | 3. Reels | 4. Chat | 5. Profile
// ====================================================================

import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Compass, 
  MapPin, 
  PlaySquare, 
  MessageCircle, 
  User, 
  Sparkles, 
  Zap, 
  Coffee, 
  Ghost, 
  ShieldCheck, 
  X,
  Flame,
  Radio
} from 'lucide-react';

export const VisionOSCapsuleDock: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, conversations, updateLocationSettings, addNotification } = useAppStore();
  const [isSparkOpen, setIsSparkOpen] = useState(false);

  const unreadMessages = conversations.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  const toggleGhostMode = () => {
    const nextVal = !currentUser.enableMapDiscovery;
    updateLocationSettings({ enableMapDiscovery: nextVal });
    addNotification({
      title: nextVal ? '📍 Map Discovery On' : '👻 Ghost Mode Activated',
      body: nextVal 
        ? 'Your profile is now discoverable on the MILAN People Map.' 
        : 'Your location is hidden from public discovery on the map.',
      type: 'system',
    });
    setIsSparkOpen(false);
  };

  const sparkActions = [
    {
      id: 'speed-chemistry',
      label: '7-Min Speed Chemistry',
      sub: 'Live blind connection lobby',
      badge: 'LIVE',
      icon: <Zap className="w-5 h-5 text-amber-300 fill-amber-300/30" />,
      gradient: 'from-purple-900/80 via-rose-900/70 to-amber-900/60',
      action: () => {
        setIsSparkOpen(false);
        navigate('/speed-chemistry');
      },
    },
    {
      id: 'date-concierge',
      label: 'AI Date Concierge',
      sub: 'Café & lounge reservations',
      badge: 'SMART',
      icon: <Coffee className="w-5 h-5 text-rose-300" />,
      gradient: 'from-rose-950/80 to-burgundy-900/70',
      action: () => {
        setIsSparkOpen(false);
        navigate('/messages');
      },
    },
    {
      id: 'map-pulse',
      label: '3D People Radar',
      sub: 'Nearby DLF Cyber City singles',
      badge: 'RADAR',
      icon: <Radio className="w-5 h-5 text-emerald-300 animate-pulse" />,
      gradient: 'from-emerald-950/80 to-teal-900/70',
      action: () => {
        setIsSparkOpen(false);
        navigate('/map');
      },
    },
    {
      id: 'ghost-mode',
      label: currentUser.enableMapDiscovery ? 'Ghost Stealth Mode' : 'Enable Map Radar',
      sub: currentUser.enableMapDiscovery ? 'Hide location from public' : 'Appear on nearby radar',
      badge: currentUser.enableMapDiscovery ? 'ON' : 'OFF',
      icon: <Ghost className="w-5 h-5 text-indigo-300" />,
      gradient: 'from-indigo-950/80 to-slate-900/80',
      action: toggleGhostMode,
    },
    {
      id: 'verification',
      label: 'Trust & Verification',
      sub: 'Diamond & Blue Badge shield',
      badge: '100% FREE',
      icon: <ShieldCheck className="w-5 h-5 text-sky-300" />,
      gradient: 'from-blue-950/80 to-sky-900/70',
      action: () => {
        setIsSparkOpen(false);
        navigate('/verification');
      },
    },
  ];

  return (
    <>
      {/* Dynamic Spatial Island Action Drawer */}
      {isSparkOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
          <div 
            className="fixed inset-0" 
            onClick={() => setIsSparkOpen(false)} 
          />
          <div className="relative z-10 w-full max-w-sm sm:max-w-md p-4 sm:p-5 rounded-3xl spatial-sheet text-white animate-in zoom-in-95 slide-in-from-bottom-8 duration-300">
            {/* Sheet Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-rose-600 via-burgundy-700 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-900/50">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight bg-gradient-to-r from-white via-rose-200 to-amber-200 bg-clip-text text-transparent">
                    Spatial Spark Actions
                  </h3>
                  <p className="text-[11px] text-slate-400">Next-gen quick triggers & privacy tools</p>
                </div>
              </div>
              <button
                onClick={() => setIsSparkOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Spark Action Cards */}
            <div className="space-y-2 max-h-[60vh] overflow-y-auto scrollbar-none">
              {sparkActions.map((act) => (
                <button
                  key={act.id}
                  onClick={act.action}
                  className={`w-full p-3 rounded-2xl bg-gradient-to-r ${act.gradient} border border-white/10 hover:border-white/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-between text-left group`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
                      {act.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-rose-200 transition-colors">
                          {act.label}
                        </span>
                        {act.badge && (
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-rose-300">
                            {act.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-300 block">{act.sub}</span>
                    </div>
                  </div>
                  <span className="text-xs text-rose-400 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Primary Floating Capsule Dock */}
      <nav 
        aria-label="VisionOS Navigation Dock"
        className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[95vw] sm:max-w-max"
      >
        <div className="spatial-glass-dock rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1 sm:gap-2">
          
          {/* 1. Discover */}
          <NavLink
            to="/discover"
            className={({ isActive }) =>
              `relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1.5 sm:gap-2 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'spatial-tab-active text-white scale-105'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Compass className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors ${isActive ? 'text-rose-400' : 'text-slate-400'}`} />
                <span className="hidden sm:inline-block tracking-tight text-[11px] sm:text-xs">Discover</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-rose-400 shadow-[0_0_8px_#f43f5e]" />
                )}
              </>
            )}
          </NavLink>

          {/* 2. Map */}
          <NavLink
            to="/map"
            className={({ isActive }) =>
              `relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1.5 sm:gap-2 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'spatial-tab-active text-white scale-105'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <MapPin className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors ${isActive ? 'text-rose-400' : 'text-slate-400'}`} />
                <span className="hidden sm:inline-block tracking-tight text-[11px] sm:text-xs">Map</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-rose-400 shadow-[0_0_8px_#f43f5e]" />
                )}
              </>
            )}
          </NavLink>

          {/* ⚡ Center Elevated 3D Spark Orb */}
          <div className="relative px-1 sm:px-1.5">
            <button
              onClick={() => setIsSparkOpen(!isSparkOpen)}
              className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-full spatial-spark-orb flex items-center justify-center transform hover:scale-115 active:scale-95 transition-all duration-300 ring-2 ring-white/30 cursor-pointer"
              title="Spatial Spark Action Hub"
              aria-label="Spark Hub"
            >
              <Sparkles className="w-5 h-5 text-white transition-transform group-hover:rotate-12" />
              {/* Pulsing orbital halo ring */}
              <span className="absolute -inset-1 rounded-full bg-rose-500/30 animate-ping pointer-events-none" />
            </button>
          </div>

          {/* 3. Reels */}
          <NavLink
            to="/reels"
            className={({ isActive }) =>
              `relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1.5 sm:gap-2 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'spatial-tab-active text-white scale-105'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <PlaySquare className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors ${isActive ? 'text-purple-400' : 'text-slate-400'}`} />
                <span className="hidden sm:inline-block tracking-tight text-[11px] sm:text-xs">Reels</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
                )}
              </>
            )}
          </NavLink>

          {/* 4. Chat */}
          <NavLink
            to="/messages"
            className={({ isActive }) =>
              `relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1.5 sm:gap-2 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'spatial-tab-active text-white scale-105'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <MessageCircle className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                  {unreadMessages > 0 && (
                    <span className="absolute -top-1.5 -right-2 px-1.5 py-0.2 text-[9px] font-black text-white bg-rose-500 rounded-full shadow-xs animate-bounce">
                      {unreadMessages}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline-block tracking-tight text-[11px] sm:text-xs">Chat</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
                )}
              </>
            )}
          </NavLink>

          {/* 5. Profile */}
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1.5 sm:gap-2 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'spatial-tab-active text-white scale-105'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`relative w-5 h-5 rounded-full overflow-hidden ring-1.5 ${
                  currentUser.profileAura === 'violet' 
                    ? 'ring-purple-400' 
                    : currentUser.profileAura === 'emerald'
                    ? 'ring-emerald-400'
                    : currentUser.profileAura === 'champagne'
                    ? 'ring-amber-400'
                    : 'ring-rose-400'
                }`}>
                  <img 
                    src={currentUser.avatarUrl} 
                    alt={currentUser.displayName} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="hidden sm:inline-block tracking-tight text-[11px] sm:text-xs">Profile</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-rose-400 shadow-[0_0_8px_#f43f5e]" />
                )}
              </>
            )}
          </NavLink>

        </div>
      </nav>
    </>
  );
};
