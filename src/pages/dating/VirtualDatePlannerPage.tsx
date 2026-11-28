// ====================================================================
// MILANLY PLATFORM — VIRTUAL DATE PLANNER
// Immersive 3D interactive virtual dates with curated atmospheres,
// shared romantic music, mini-games, icebreakers, and live call integration.
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Sparkles, 
  Heart, 
  Video, 
  Music, 
  Flame, 
  Moon, 
  Coffee, 
  Wine, 
  Send, 
  Smile, 
  Play, 
  Pause, 
  Clock, 
  UtensilsCrossed, 
  Gift, 
  Check, 
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DateTheme {
  id: string;
  name: string;
  tagline: string;
  bgGradient: string;
  emoji: string;
  ambientTrack: string;
  previewUrl: string;
}

const DATE_THEMES: DateTheme[] = [
  {
    id: 'paris',
    name: 'Parisian Rooftop at Twilight',
    tagline: 'Warm amber glow, accordion melodies & Eiffel views',
    bgGradient: 'from-amber-950/80 via-purple-950/80 to-[#120320]',
    emoji: '🥐',
    ambientTrack: 'Champs-Élysées Twilight (Acoustic Jazz)',
    previewUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 'ladakh',
    name: 'Ladakh Stargazing & Campfire',
    tagline: 'A million stars, crackling fire & Himalayan whispers',
    bgGradient: 'from-indigo-950/80 via-slate-950/80 to-[#0e041d]',
    emoji: '🌌',
    ambientTrack: 'Himalayan Breeze & Campfire Glow',
    previewUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 'florence',
    name: 'Florence Candlelight Bistro',
    tagline: 'Tuscan wine vibes, soft violin & romantic cobblestone whispers',
    bgGradient: 'from-rose-950/80 via-purple-950/80 to-[#1b052d]',
    emoji: '🍷',
    ambientTrack: 'Florence Moonlight Serenade',
    previewUrl: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: 'cinema',
    name: 'Cozy Fireside Cinema',
    tagline: 'Lo-fi beats, cozy velvet cushions & movie night magic',
    bgGradient: 'from-purple-950/80 via-violet-950/80 to-[#140224]',
    emoji: '🎬',
    ambientTrack: 'Late Night Lo-Fi Chill Hop',
    previewUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1000&auto=format&fit=crop&q=80',
  },
];

const ICEBREAKERS = [
  "What is a dream you haven't told many people about?",
  "If we could teleport anywhere in the world right now for dinner, where would we go?",
  "What's the best piece of advice your grandparents or parents ever gave you?",
  "What is your ultimate comfort food after a tiring day?",
  "If you had to pick a soundtrack for your life, what song would start playing?",
  "What is the most spontaneous thing you've ever done?",
];

export const VirtualDatePlannerPage: React.FC = () => {
  const navigate = useNavigate();
  const { conversations, initiateCall, discoveryProfiles, addNotification } = useAppStore();

  const [selectedTheme, setSelectedTheme] = useState<DateTheme>(DATE_THEMES[0]);
  const [selectedPartner, setSelectedPartner] = useState<string>(conversations[0]?.participant?.displayName || 'Rohan Mehta');
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(true);
  const [currentIcebreakerIdx, setCurrentIcebreakerIdx] = useState<number>(0);
  const [dateStarted, setDateStarted] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(1800); // 30 min date
  const [sentGifts, setSentGifts] = useState<string[]>([]);

  const handleLaunchDate = () => {
    setDateStarted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff2d75', '#e01a59', '#fbbf24'],
    });
    addNotification({
      title: '✨ Virtual Date Started!',
      body: `You are now enjoying a virtual date in "${selectedTheme.name}" with ${selectedPartner}.`,
      type: 'match',
    });
  };

  const handleSendDateGift = (giftName: string, emoji: string) => {
    setSentGifts(prev => [...prev, giftName]);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#ff2d75', '#ec4899', '#f43f5e'],
    });
    addNotification({
      title: `${emoji} Sent ${giftName}!`,
      body: `${giftName} delivered straight to ${selectedPartner} during your date.`,
      type: 'like',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#210534]/90 via-[#31094d]/85 to-[#1a0429]/90 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Immersive 3D Experience • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Milanly Virtual Date Planner
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Step into romantic virtual destinations with interactive icebreakers, synchronized music, and seamless video call integration.
          </p>
        </div>

        {/* Start Date Button */}
        {!dateStarted ? (
          <button
            onClick={handleLaunchDate}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-black shadow-[0_0_20px_rgba(255,45,117,0.4)] hover:shadow-[0_0_25px_rgba(255,45,117,0.6)] transition-all flex items-center gap-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Virtual Date</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-pink-500/20 border border-pink-500/40 text-xs font-black text-[#ff2d75] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 animate-spin" />
              <span>{Math.floor(timerSeconds / 60)}:{(timerSeconds % 60).toString().padStart(2, '0')} Left</span>
            </span>
            <button
              onClick={() => {
                const partnerProfile = discoveryProfiles.find(p => p.displayName?.toLowerCase().includes(selectedPartner.toLowerCase())) || discoveryProfiles[0];
                if (partnerProfile) {
                  initiateCall(partnerProfile, 'video');
                }
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-black hover:bg-emerald-600 transition-all flex items-center gap-1.5"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Live Video</span>
            </button>
          </div>
        )}
      </div>

      {/* 2. Main Date Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Virtual Date Stage Environment */}
        <div className="lg:col-span-2 space-y-6">
          {/* Virtual Stage View */}
          <div className="relative rounded-3xl overflow-hidden border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(0,0,0,0.6)] h-96 sm:h-[420px] flex flex-col justify-between p-6">
            <img
              src={selectedTheme.previewUrl}
              alt={selectedTheme.name}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 brightness-75 scale-105"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${selectedTheme.bgGradient} opacity-80`} />

            {/* Stage Header Info */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 text-xs font-bold text-white">
                <span className="text-lg">{selectedTheme.emoji}</span>
                <span>{selectedTheme.name}</span>
              </div>

              {/* Ambient Audio Player Toggle */}
              <button
                onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 text-xs font-bold text-pink-300 hover:text-white transition-all"
              >
                <Music className="w-3.5 h-3.5 text-[#ff2d75]" />
                <span className="text-[11px] truncate max-w-[140px]">{selectedTheme.ambientTrack}</span>
                {isPlayingMusic ? <Pause className="w-3 h-3 text-[#ff2d75]" /> : <Play className="w-3 h-3 text-emerald-400" />}
              </button>
            </div>

            {/* Stage Center Graphic & Partner Avatar */}
            <div className="relative z-10 text-center my-auto">
              <div className="inline-flex items-center gap-4 p-4 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/15 shadow-[0_0_25px_rgba(0,0,0,0.5)]">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-[#ff2d75] overflow-hidden mx-auto mb-1 shadow-[0_0_15px_#ff2d75]">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80" 
                      alt="You" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <span className="text-xs font-bold text-white block">You</span>
                </div>

                <div className="flex flex-col items-center">
                  <Heart className="w-6 h-6 text-[#ff2d75] fill-[#ff2d75] animate-pulse" />
                  <span className="text-[10px] text-pink-300 font-bold mt-1">Virtual Table</span>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-emerald-400 overflow-hidden mx-auto mb-1 shadow-[0_0_15px_rgba(52,211,153,0.5)]">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80" 
                      alt="Partner" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <span className="text-xs font-bold text-white block">{selectedPartner}</span>
                </div>
              </div>
            </div>

            {/* Stage Bottom Floating Icebreaker Card */}
            <div className="relative z-10 p-3.5 rounded-2xl bg-black/60 backdrop-blur-xl border border-[#ff2d75]/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-pink-500/20 text-[#ff2d75] flex items-center justify-center shrink-0">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-pink-300 tracking-wider block">Question of the Date</span>
                  <p className="text-xs font-medium text-white italic">"{ICEBREAKERS[currentIcebreakerIdx]}"</p>
                </div>
              </div>

              <button
                onClick={() => setCurrentIcebreakerIdx((prev) => (prev + 1) % ICEBREAKERS.length)}
                className="px-3 py-1.5 rounded-xl bg-[#ff2d75]/30 hover:bg-[#ff2d75] text-white text-[11px] font-bold transition-all shrink-0"
              >
                Next Card →
              </button>
            </div>
          </div>

          {/* Interactive In-Date Virtual Treats & Gifts */}
          <div className="p-4 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/20 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Gift className="w-4 h-4 text-[#ff2d75]" />
                <span>Instant In-Date Delights</span>
              </div>
              <span className="text-[10px] text-pink-300/70">100% Free Virtual Delights</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { name: 'Red Rose', emoji: '🌹', desc: 'Symbol of affection' },
                { name: 'Belgian Truffles', emoji: '🍫', desc: 'Sweet temptation' },
                { name: 'Vintage Wine', emoji: '🍷', desc: 'Virtual toast' },
                { name: 'Cappuccino Cup', emoji: '☕', desc: 'Cozy conversation' },
              ].map((g) => {
                const isSent = sentGifts.includes(g.name);
                return (
                  <button
                    key={g.name}
                    onClick={() => handleSendDateGift(g.name, g.emoji)}
                    className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-[#ff2d75]/40 hover:bg-pink-500/10 transition-all text-left group flex flex-col justify-between"
                  >
                    <span className="text-2xl mb-1 group-hover:scale-110 transition-transform block">{g.emoji}</span>
                    <div>
                      <span className="text-xs font-bold text-white block">{g.name}</span>
                      <span className="text-[10px] text-slate-400 block">{isSent ? 'Sent to table ✓' : g.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Col: Theme Picker & Partner Selector */}
        <div className="space-y-4">
          
          {/* Partner Selector */}
          <div className="p-4 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/20 backdrop-blur-xl">
            <h3 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[#ff2d75]" />
              <span>Select Date Partner</span>
            </h3>
            <div className="space-y-2">
              {[
                { name: 'Rohan Mehta', verified: true, city: 'Mumbai', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80' },
                { name: 'Anjali Sharma', verified: true, city: 'Delhi', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80' },
                { name: 'Sneha Kapoor', verified: true, city: 'Gurgaon', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80' },
              ].map((partner) => (
                <button
                  key={partner.name}
                  onClick={() => setSelectedPartner(partner.name)}
                  className={`w-full p-2.5 rounded-2xl flex items-center justify-between border transition-all ${
                    selectedPartner === partner.name
                      ? 'bg-[#ff2d75]/20 border-[#ff2d75] shadow-[0_0_15px_rgba(255,45,117,0.3)]'
                      : 'bg-white/5 border-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <img src={partner.avatar} alt={partner.name} className="w-9 h-9 rounded-xl object-cover" />
                    <div className="text-left">
                      <span className="text-xs font-bold text-white block">{partner.name}</span>
                      <span className="text-[10px] text-pink-300/70">{partner.city}</span>
                    </div>
                  </div>
                  {selectedPartner === partner.name && (
                    <div className="w-5 h-5 rounded-full bg-[#ff2d75] flex items-center justify-center">
                      <Check className="w-3 h-3 text-white stroke-[3]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Atmosphere Selector */}
          <div className="p-4 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/20 backdrop-blur-xl">
            <h3 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#ff2d75]" />
              <span>Choose Romantic Destination</span>
            </h3>

            <div className="space-y-2.5">
              {DATE_THEMES.map((theme) => {
                const isSelected = selectedTheme.id === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme)}
                    className={`w-full p-2.5 rounded-2xl flex items-center gap-3 border text-left transition-all ${
                      isSelected
                        ? 'bg-[#ff2d75]/20 border-[#ff2d75] shadow-[0_0_15px_rgba(255,45,117,0.3)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <img src={theme.previewUrl} alt={theme.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{theme.emoji}</span>
                        <span className="text-xs font-bold text-white truncate">{theme.name}</span>
                      </div>
                      <span className="text-[10px] text-pink-200/60 line-clamp-1">{theme.tagline}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Order Real Dinner Integration */}
          <div className="p-4 rounded-3xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Send Real Food Delivery</span>
                <span className="text-[10px] text-amber-200/70 block">Surprise with Zomato/Swiggy</span>
              </div>
            </div>
            <button
              onClick={() => {
                addNotification({
                  title: '🍽️ Food Partner Connected',
                  body: 'Redirecting to your partner delivery gift cart for Delhi & Mumbai NCR.',
                  type: 'system',
                });
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-xs"
            >
              Order
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
