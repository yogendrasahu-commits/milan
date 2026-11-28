// ====================================================================
// MILAN PLATFORM — 3D FLOATING SPARK ACTION HUB
// Isometric 3D speed-dial menu providing quick access to Speed Chemistry,
// AI Date Concierge, Voice Lounge, and 1-Tap Ghost Privacy Mode.
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Sparkles, 
  Zap, 
  Coffee, 
  Mic, 
  Ghost, 
  ShieldCheck, 
  X,
  Compass
} from 'lucide-react';

export const FloatingSparkHub: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, updateLocationSettings, addNotification } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);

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
    setIsOpen(false);
  };

  const menuItems = [
    {
      id: 'speed-chemistry',
      label: 'Speed Chemistry',
      sub: '7-Min Blind Match',
      icon: <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />,
      gradient: 'from-purple-600 via-rose-600 to-amber-500',
      action: () => {
        setIsOpen(false);
        navigate('/speed-chemistry');
      },
    },
    {
      id: 'date-concierge',
      label: 'AI Date Concierge',
      sub: 'Romantic Cafés & Plans',
      icon: <Coffee className="w-5 h-5 text-rose-300" />,
      gradient: 'from-rose-600 to-coral-500',
      action: () => {
        setIsOpen(false);
        navigate('/messages');
      },
    },
    {
      id: 'map-explore',
      label: '3D People Map',
      sub: 'Discover Gurugram & DLF',
      icon: <Compass className="w-5 h-5 text-teal-300" />,
      gradient: 'from-teal-600 to-emerald-500',
      action: () => {
        setIsOpen(false);
        navigate('/map');
      },
    },
    {
      id: 'ghost-mode',
      label: currentUser.enableMapDiscovery ? 'Ghost Mode' : 'Enable Map',
      sub: currentUser.enableMapDiscovery ? 'Hide on People Map' : 'Show on People Map',
      icon: <Ghost className="w-5 h-5 text-indigo-300" />,
      gradient: 'from-indigo-600 to-purple-700',
      action: toggleGhostMode,
    },
    {
      id: 'verify',
      label: 'Trust & Verification',
      sub: 'Get 100% Blue Badge',
      icon: <ShieldCheck className="w-5 h-5 text-sky-300" />,
      gradient: 'from-blue-600 to-cyan-500',
      action: () => {
        setIsOpen(false);
        navigate('/verification');
      },
    },
  ];

  return (
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 pointer-events-auto">
      {/* 3D Action Radial Drawer */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-72 p-3 rounded-3xl bg-slate-950/90 backdrop-blur-2xl border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.8)] text-white space-y-2 animate-in slide-in-from-bottom-5 duration-300 ring-1 ring-white/10">
          <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-white">
                Milan 3D Quick Hub
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5 pt-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-white/10 transition-all duration-200 group text-left hover:scale-102"
              >
                <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${item.gradient} text-white shadow-md group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold text-white block group-hover:text-rose-300 transition-colors">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-slate-400 block truncate">
                    {item.sub}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Floating 3D Spark Trigger Button with Specular Ring */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_15px_30px_rgba(225,91,126,0.4)] ${
          isOpen
            ? 'bg-slate-900 border-2 border-rose-500 text-white rotate-90 scale-105'
            : 'bg-gradient-to-tr from-rose-600 via-purple-600 to-amber-500 text-white hover:scale-110 active:scale-95 glow-rose'
        }`}
        title="Milan 3D Spark Quick Hub"
      >
        {/* Pulsing ambient halo ring */}
        <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 opacity-40 blur-xs animate-pulse pointer-events-none" />
        
        {isOpen ? (
          <X className="w-6 h-6 stroke-3 relative z-10" />
        ) : (
          <Sparkles className="w-6 h-6 fill-current relative z-10 animate-spin-slow" />
        )}
      </button>
    </div>
  );
};
