// ====================================================================
// MILANLY PLATFORM — SIGNATURE MASTER DASHBOARD
// Pixel-perfect match for the user's reference image:
// 1. Hero Romantic Couple Banner + Quick Action Buttons + Daily Matches + Stories
// 2. Discover People Card + Nearby Profiles Map + Connection Request + It's a Match!
// 3. Matrimony Mode + Dating Mode + Communities + Live Events + My Requests
// 4. Trust & Security Footer Bar ("Just Real Connections 💕")
// ====================================================================

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Profile } from '../../types';
import { 
  Sparkles, 
  Crown, 
  Heart, 
  Camera, 
  Calendar, 
  Users, 
  Gift, 
  Star, 
  Plus, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  X, 
  ShieldCheck, 
  Radio, 
  Mic, 
  ArrowRight, 
  Filter, 
  CheckCircle2, 
  Lock, 
  UserCheck, 
  MessageCircle, 
  Play,
  ShieldAlert,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ReportUserModal } from '../modals/ReportUserModal';
import { QuestionOfTheDayCard } from '../common/QuestionOfTheDayCard';
import { WeeklyMatchSummaryModal } from '../modals/WeeklyMatchSummaryModal';

interface MilanlyDashboardProps {
  searchQuery?: string;
}

export const MilanlyDashboard: React.FC<MilanlyDashboardProps> = ({ searchQuery = '' }) => {
  const navigate = useNavigate();
  const { 
    currentUser,
    discoveryProfiles, 
    connectionRequests, 
    acceptConnectionRequest, 
    declineConnectionRequest, 
    sendConnectionRequest,
    createMutualMatch,
    setRelationshipMode,
    addNotification
  } = useAppStore();

  // Active Discover Profile Index
  const [profileIndex, setProfileIndex] = useState(0);
  const [hasAcceptedRohan, setHasAcceptedRohan] = useState(false);
  const [requestsTab, setRequestsTab] = useState<'pending' | 'accepted' | 'rejected'>('pending');
  const [isMicActive, setIsMicActive] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [showCompatibilityWhy, setShowCompatibilityWhy] = useState(false);
  const [isWeeklySummaryOpen, setIsWeeklySummaryOpen] = useState(false);

  // Time-based personalized greeting
  const currentHour = new Date().getHours();
  const timeGreeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  // Filter Discover Profiles (ensure Anjali Sharma is top if present)
  const availableProfiles = useMemo(() => {
    let list = [...discoveryProfiles];
    // Put Anjali Sharma at the top if exists
    const anjaliIdx = list.findIndex(p => p.displayName?.toLowerCase().includes('anjali'));
    if (anjaliIdx > -1) {
      const [anjali] = list.splice(anjaliIdx, 1);
      list.unshift(anjali);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.displayName.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.occupation?.toLowerCase().includes(q) ||
        p.interests.some(i => i.toLowerCase().includes(q))
      );
    }
    return list;
  }, [discoveryProfiles, searchQuery]);

  const currentDiscoverProfile = availableProfiles[profileIndex % Math.max(1, availableProfiles.length)] || {
    id: 'prof_anjali_fallback',
    displayName: 'Anjali Sharma',
    age: 26,
    city: 'Delhi',
    occupation: 'Software Engineer',
    heightCm: 163,
    interests: ['Travel', 'Music', 'Fitness', 'Books'],
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    verifiedBadges: { govtId: true },
    isOnline: true,
  };

  const handleNextProfile = () => {
    setProfileIndex((prev) => (prev + 1) % availableProfiles.length);
  };

  const handlePrevProfile = () => {
    setProfileIndex((prev) => (prev - 1 + availableProfiles.length) % availableProfiles.length);
  };

  const handleSendRequest = () => {
    sendConnectionRequest(currentDiscoverProfile as Profile);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#ff2d75', '#ff6699', '#ffffff'],
    });
    addNotification({
      title: '💖 Connection Request Sent',
      body: `You sent a connection request to ${currentDiscoverProfile.displayName}.`,
      type: 'like',
    });
    handleNextProfile();
  };

  const handleAcceptRohan = () => {
    const rohanReq = connectionRequests.find(r => r.fromUser?.displayName?.toLowerCase().includes('rohan'));
    if (rohanReq) {
      acceptConnectionRequest(rohanReq.id);
    }
    setHasAcceptedRohan(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff2d75', '#f59e0b', '#8b5cf6'],
    });
    addNotification({
      title: '🎉 It\'s a Match!',
      body: 'You and Rohan Mehta are now connected! Start a conversation.',
      type: 'match',
    });
  };

  const handleRejectRohan = () => {
    const rohanReq = connectionRequests.find(r => r.fromUser?.displayName?.toLowerCase().includes('rohan'));
    if (rohanReq) {
      declineConnectionRequest(rohanReq.id);
    }
    setHasAcceptedRohan(false);
  };

  return (
    <div className="flex-1 p-3 sm:p-5 space-y-4 max-w-[1600px] mx-auto w-full text-white">
      
      {/* ====================================================================
          ROW 1: HERO BANNER + QUICK ACTIONS + DAILY MATCHES + STORIES
          ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        
        {/* A. Hero Romantic Banner (Left 7 Cols) */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden p-6 sm:p-8 bg-gradient-to-r from-[#200632] via-[#2d0843] to-[#45095d] border border-[#ff2d75]/35 shadow-[0_15px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(255,45,117,0.2)] flex flex-col justify-between">
          
          {/* Romantic Pink Bokeh Hearts Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top_right,rgba(255,45,117,0.4),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(168,85,247,0.3),transparent_50%)]" />

          {/* Right Couple Visual */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-5/12 overflow-hidden pointer-events-none hidden sm:block">
            <img
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80"
              alt="Romantic Couple"
              className="w-full h-full object-cover object-center filter contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#200632] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#200632] via-transparent to-transparent" />
          </div>

          {/* Banner Content */}
          <div className="relative z-10 max-w-sm sm:max-w-md space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-1">
              Milan<span className="text-[#ff2d75]">ly</span>
            </h1>
            <p className="font-script text-xl sm:text-2xl text-pink-200 leading-snug">
              More Than a Match...<br />A Beautiful Beginning 💕
            </p>
            <p className="text-xs text-slate-300 font-semibold tracking-wide pt-1">
              Discover • Connect • Build a Life Together
            </p>

            <div className="pt-3">
              <button
                onClick={() => {
                  const el = document.getElementById('discover-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] hover:from-[#ff4d94] hover:to-[#e91e63] text-white text-xs font-bold shadow-[0_0_16px_rgba(255,45,117,0.7)] flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
              >
                <span>Start Discovering</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* B. Right Features Container (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          
          {/* Top Row: 6 Quick Action Buttons */}
          <div className="grid grid-cols-6 gap-2">
            {[
              { id: 'ai-match', label: 'AI Matchmaker', icon: <Crown className="w-5 h-5 text-amber-300" />, action: () => navigate('/ai-assistant') },
              { id: 'daily-matches', label: 'Daily Matches', icon: <Heart className="w-5 h-5 text-pink-400 fill-pink-400/30" />, action: () => navigate('/daily-matches') },
              { id: 'stories', label: 'Stories', icon: <Camera className="w-5 h-5 text-sky-400" />, action: () => navigate('/reels') },
              { id: 'events', label: 'Live Events', icon: <Calendar className="w-5 h-5 text-emerald-400" />, action: () => navigate('/events') },
              { id: 'community', label: 'Communities', icon: <Users className="w-5 h-5 text-purple-400" />, action: () => navigate('/community') },
              { id: 'gifts', label: 'Virtual Gifts', icon: <Gift className="w-5 h-5 text-pink-300" />, action: () => navigate('/gifts') },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={btn.action}
                className="p-2 rounded-2xl bg-[#1c072e]/90 border border-[#ff2d75]/35 hover:border-[#ff2d75] shadow-[0_0_12px_rgba(255,45,117,0.15)] hover:shadow-[0_0_20px_rgba(255,45,117,0.35)] flex flex-col items-center justify-center gap-1.5 hover:scale-105 transition-all group"
              >
                <div className="p-1 rounded-xl group-hover:scale-110 transition-transform">
                  {btn.icon}
                </div>
                <span className="text-[9px] font-bold text-center text-slate-200 leading-tight">
                  {btn.label}
                </span>
              </button>
            ))}
          </div>

          {/* Bottom Sub-Row: Daily Match Suggestions + Milanly Stories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            
            {/* Card 1: Daily Match Suggestions */}
            <div className="p-3.5 rounded-2xl bg-[#1a072b]/90 border border-[#ff2d75]/30 shadow-[0_8px_25px_rgba(0,0,0,0.5)] flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/15">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                  <span>Daily Match Suggestions</span>
                </div>
                <button 
                  onClick={() => navigate('/daily-matches')}
                  className="text-[10px] text-pink-300 hover:text-white font-semibold"
                >
                  See All →
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                {[
                  { name: 'Anjali', age: 26, city: 'Delhi', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Rohan', age: 29, city: 'Mumbai', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Sneha', age: 27, city: 'Gurgaon', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' },
                ].map((m) => (
                  <div 
                    key={m.name} 
                    onClick={() => navigate('/matches')}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#ff2d75] to-[#c2185b] shadow-md group-hover:scale-105 transition-transform">
                      <img src={m.img} alt={m.name} className="w-full h-full rounded-full object-cover" />
                    </div>
                    <span className="text-[11px] font-bold text-white mt-1 group-hover:text-pink-300">
                      {m.name}
                    </span>
                    <span className="text-[9px] text-slate-400">
                      {m.age} • {m.city}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Milanly Stories */}
            <div className="p-3.5 rounded-2xl bg-[#1a072b]/90 border border-[#ff2d75]/30 shadow-[0_8px_25px_rgba(0,0,0,0.5)] flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/15">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                  <span>Milanly Stories</span>
                </div>
                <button 
                  onClick={() => navigate('/reels')}
                  className="text-[10px] text-pink-300 hover:text-white font-semibold"
                >
                  See All →
                </button>
              </div>

              <div className="grid grid-cols-4 gap-1.5 pt-2 text-center">
                {/* Your Story */}
                <div 
                  onClick={() => navigate('/reels')}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  <div className="relative w-11 h-11 rounded-full p-0.5 border border-dashed border-[#ff2d75] group-hover:scale-105 transition-transform">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" 
                      alt="Your Story" 
                      className="w-full h-full rounded-full object-cover" 
                    />
                    <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-bold border border-[#1a072b]">
                      +
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-white mt-1 truncate w-12">
                    Your Story
                  </span>
                </div>

                {[
                  { name: 'Neha', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Aman', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Priya', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80' },
                ].map((s) => (
                  <div 
                    key={s.name} 
                    onClick={() => navigate('/reels')}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className="w-11 h-11 rounded-full p-0.5 ring-2 ring-[#ff2d75] shadow-md group-hover:scale-105 transition-transform">
                      <img src={s.img} alt={s.name} className="w-full h-full rounded-full object-cover" />
                    </div>
                    <span className="text-[10px] font-bold text-white mt-1 group-hover:text-pink-300">
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ====================================================================
          ROW 2: DISCOVER PEOPLE + NEARBY PROFILES MAP + CONNECTION REQUEST + IT'S A MATCH!
          ==================================================================== */}
      <div id="discover-section" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
        
        {/* CARD 1: DISCOVER PEOPLE */}
        <div className="p-4 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-[0_12px_35px_rgba(0,0,0,0.6)] flex flex-col justify-between">
          
          {/* Header & Filter Dropdowns */}
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/20">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-[#ff2d75] flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff2d75]" />
                </span>
                <span>Discover People</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                  Nearby ▾
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                  Age: 22-32 ▾
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                  City: Delhi ▾
                </span>
                <button className="p-1 text-slate-400 hover:text-white">
                  <Filter className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Profile Card Stage with Prev/Next buttons */}
            <div className="relative mt-3 rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 border border-white/10 group">
              <img
                src={currentDiscoverProfile.avatarUrl}
                alt={currentDiscoverProfile.displayName}
                className="w-full h-full object-cover"
              />

              {/* Top Status Badges */}
              <div className="absolute top-2 left-2 flex items-center gap-1">
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-950/80 border border-emerald-400/50 text-emerald-300 flex items-center gap-1 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online</span>
                </span>
              </div>

              <div className="absolute top-2 right-2 flex items-center gap-1">
                <button
                  onClick={() => setShowCompatibilityWhy(!showCompatibilityWhy)}
                  className="px-2 py-0.5 rounded-full text-[9px] font-black bg-[#ff2d75]/90 hover:bg-[#ff2d75] text-white shadow-md flex items-center gap-1 backdrop-blur-md cursor-pointer transition-all"
                  title="Matching Transparency: Why Recommended?"
                >
                  <Heart className="w-2.5 h-2.5 fill-white" />
                  <span>98% Match</span>
                  <Info className="w-2.5 h-2.5 ml-0.5" />
                </button>
                <button
                  onClick={() => setIsReportModalOpen(true)}
                  className="p-1 rounded-full bg-black/60 hover:bg-rose-600/80 text-slate-300 hover:text-white backdrop-blur-md transition-colors"
                  title="Report or Block this profile"
                  aria-label="Report profile"
                >
                  <ShieldAlert className="w-3 h-3" />
                </button>
              </div>

              {/* Matching Transparency Explanation Overlay */}
              {showCompatibilityWhy && (
                <div className="absolute inset-x-2 bottom-2 z-20 p-2.5 rounded-xl bg-black/90 backdrop-blur-md border border-[#ff2d75]/40 text-left text-[10px] text-white space-y-1 animate-in fade-in duration-150 shadow-2xl">
                  <div className="flex items-center justify-between text-pink-300 font-bold">
                    <span>Why Milanly Recommended This Profile:</span>
                    <button onClick={() => setShowCompatibilityWhy(false)} className="text-slate-400 hover:text-white">✕</button>
                  </div>
                  <p className="text-slate-200 leading-snug">
                    • Declared mutual passion for Travel, Music & Fitness.<br />
                    • Mutual relationship intention: Serious Relationship & Marriage.<br />
                    • Proximity: Both active in Delhi NCR (1.5km privacy fuzzed).
                  </p>
                  <span className="text-[9px] text-pink-400 block italic">Profiles are never ranked by wealth, attractiveness, or popularity.</span>
                </div>
              )}

              {/* Prev / Next Arrows */}
              <button
                onClick={handlePrevProfile}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 hover:bg-[#ff2d75] text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100"
                title="Previous Profile"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextProfile}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 hover:bg-[#ff2d75] text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100"
                title="Next Profile"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="text-center mt-3">
              <div className="flex items-center justify-center gap-1.5">
                <h3 className="text-sm font-black text-white">
                  {currentDiscoverProfile.displayName}, {currentDiscoverProfile.age}
                </h3>
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 fill-blue-400/20" />
              </div>
              <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                {currentDiscoverProfile.city} • 5'4" • {currentDiscoverProfile.occupation}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2">
                {(currentDiscoverProfile.interests || ['Travel', 'Music', 'Fitness', 'Books']).slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#2a0d3f] border border-[#ff2d75]/30 text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons: Pass & Send Request */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-2 border-t border-[#ff2d75]/15">
            <button
              onClick={handleNextProfile}
              className="py-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold transition-all"
            >
              ✕ Pass
            </button>
            <button
              onClick={handleSendRequest}
              className="py-2 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] hover:from-[#ff4d94] hover:to-[#e91e63] text-white text-xs font-black shadow-[0_0_12px_rgba(255,45,117,0.7)] flex items-center justify-center gap-1.5 transition-all hover:scale-102"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>Send Request</span>
            </button>
          </div>
        </div>

        {/* CARD 2: NEARBY PROFILES (INTERACTIVE STREET MAP) */}
        <div className="p-4 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-[0_12px_35px_rgba(0,0,0,0.6)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/20">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#ff2d75]" />
                <span>Nearby Profiles</span>
              </div>
              <span className="text-[10px] text-pink-300 font-semibold">
                6 Active Around You
              </span>
            </div>

            {/* Map Visual Stage */}
            <div className="relative mt-3 rounded-2xl overflow-hidden aspect-[4/3] bg-[#0c0816] border border-white/10 flex items-center justify-center">
              {/* Subtle Road Grid Vector Graphic */}
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#ff2d75_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Realistic Road Lines */}
              <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 300 220">
                <path d="M0,40 Q150,90 300,50" stroke="#ff2d75" strokeWidth="2" fill="none" />
                <path d="M60,0 Q120,110 80,220" stroke="#3b82f6" strokeWidth="2" fill="none" />
                <path d="M220,0 Q180,120 240,220" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
                <circle cx="150" cy="110" r="60" stroke="#ff2d75" strokeWidth="1" strokeDasharray="4 4" fill="none" />
              </svg>

              {/* Center Floating Pill: "Nearby Profiles" */}
              <div className="absolute top-4 px-3 py-0.5 rounded-full bg-[#1c072e]/90 border border-[#ff2d75]/40 text-[10px] font-bold text-pink-200 shadow-md">
                Nearby Profiles
              </div>

              {/* Avatar Pins on Map */}
              {/* Center: Anjali */}
              <div className="relative z-10 w-11 h-11 rounded-full p-0.5 bg-gradient-to-tr from-[#ff2d75] to-[#c2185b] shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" 
                  alt="Anjali" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* Pin 2: Top Left */}
              <div className="absolute top-10 left-8 w-8 h-8 rounded-full p-0.5 bg-[#ff2d75] shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" 
                  alt="Nearby" 
                  className="w-full h-full rounded-full object-cover" 
                />
              </div>

              {/* Pin 3: Top Right */}
              <div className="absolute top-14 right-10 w-8 h-8 rounded-full p-0.5 bg-purple-500 shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" 
                  alt="Nearby" 
                  className="w-full h-full rounded-full object-cover" 
                />
              </div>

              {/* Pin 4: Bottom Left */}
              <div className="absolute bottom-8 left-10 w-8 h-8 rounded-full p-0.5 bg-blue-500 shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" 
                  alt="Nearby" 
                  className="w-full h-full rounded-full object-cover" 
                />
              </div>

              {/* Pin 5: Bottom Right */}
              <div className="absolute bottom-10 right-14 w-8 h-8 rounded-full p-0.5 bg-[#ff2d75] shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" 
                  alt="Nearby" 
                  className="w-full h-full rounded-full object-cover" 
                />
              </div>
            </div>
          </div>

          {/* Bottom Bar: Delhi & Explore Map */}
          <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#ff2d75]/15">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-[#ff2d75]" />
              <span>Delhi</span>
            </div>

            <button
              onClick={() => navigate('/map')}
              className="px-4 py-1.5 rounded-full bg-[#350b4f] hover:bg-[#ff2d75] border border-[#ff2d75]/40 text-white text-xs font-bold transition-all shadow-md"
            >
              Explore Map →
            </button>
          </div>
        </div>

        {/* CARD 3: CONNECTION REQUEST */}
        <div className="p-4 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-[0_12px_35px_rgba(0,0,0,0.6)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/20">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#ff2d75]" />
                <span>Connection Request</span>
              </div>
              <button className="p-1 text-slate-400 hover:text-white">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Rohan Mehta Request Profile */}
            <div className="flex flex-col items-center text-center mt-3">
              <div className="relative w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-[#ff2d75] via-[#ff4d94] to-[#6a0dad] shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
                  alt="Rohan Mehta"
                  className="w-full h-full rounded-full object-cover"
                />
                <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-[#19062a]" />
              </div>

              <div className="flex items-center justify-center gap-1 mt-2">
                <h3 className="text-sm font-black text-white">Rohan Mehta</h3>
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 fill-blue-400/20" />
              </div>
              <p className="text-[11px] text-slate-300 font-medium">
                28 Years • Mumbai
              </p>

              <div className="mt-3 p-3 rounded-2xl bg-[#240838] border border-[#ff2d75]/25 text-xs text-pink-200">
                <p className="font-bold text-white">wants to connect with you</p>
                <p className="text-[10px] text-slate-300 mt-0.5">Do you accept this request?</p>
              </div>
            </div>
          </div>

          {/* Action Buttons: Accept & Reject */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-2 border-t border-[#ff2d75]/15">
            <button
              onClick={handleAcceptRohan}
              className={`py-2 rounded-full text-xs font-black transition-all flex items-center justify-center gap-1 ${
                hasAcceptedRohan 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-gradient-to-r from-[#ff2d75] to-[#c2185b] hover:from-[#ff4d94] hover:to-[#e91e63] text-white shadow-[0_0_12px_rgba(255,45,117,0.7)]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{hasAcceptedRohan ? 'Accepted ✓' : 'Accept'}</span>
            </button>
            <button
              onClick={handleRejectRohan}
              className="py-2 rounded-full border border-white/20 hover:bg-white/10 text-slate-300 text-xs font-bold transition-all flex items-center justify-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reject</span>
            </button>
          </div>
        </div>

        {/* CARD 4: IT'S A MATCH! */}
        <div className="p-4 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-[0_12px_35px_rgba(0,0,0,0.6)] flex flex-col justify-between relative overflow-hidden">
          
          {/* Glowing Romantic Heart Aura Backdrop */}
          <div className="absolute inset-0 pointer-events-none opacity-30 bg-[radial-gradient(circle_at_center,#ff2d75_0%,transparent_70%)]" />

          <div>
            <div className="relative flex justify-center mt-2">
              {/* Glowing Neon Heart Frame Container */}
              <div className="relative w-36 h-32 flex items-center justify-center">
                {/* SVG Neon Heart Frame */}
                <svg className="absolute inset-0 w-full h-full filter drop-shadow-[0_0_14px_rgba(255,45,117,0.9)]" viewBox="0 0 100 90">
                  <path
                    d="M 50,82 C 10,50 0,22 25,12 C 38,7 48,18 50,22 C 52,18 62,7 75,12 C 100,22 90,50 50,82 Z"
                    fill="none"
                    stroke="#ff2d75"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M 50,82 C 10,50 0,22 25,12 C 38,7 48,18 50,22 C 52,18 62,7 75,12 C 100,22 90,50 50,82 Z"
                    fill="none"
                    stroke="#ff80bf"
                    strokeWidth="1.2"
                    strokeDasharray="2 3"
                  />
                </svg>

                {/* Couple Image within Heart Profile Mask */}
                <div className="w-22 h-22 rounded-full overflow-hidden border-2 border-[#ff2d75] shadow-[0_0_15px_rgba(255,45,117,0.7)] z-10">
                  <img
                    src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80"
                    alt="It's a Match!"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Red Roses and Sparkles */}
                <span className="absolute -top-1 right-2 text-base animate-pulse">✨</span>
                <span className="absolute bottom-0 left-2 text-xl drop-shadow-[0_0_8px_rgba(255,0,50,0.8)]">🌹</span>
                <span className="absolute -bottom-1 right-3 text-lg drop-shadow-[0_0_8px_rgba(255,0,50,0.8)]">🌹</span>
              </div>
            </div>

            <div className="text-center mt-3 space-y-1">
              <h3 className="font-script text-2xl text-amber-300 drop-shadow-[0_2px_8px_rgba(245,158,11,0.6)]">
                It's a Match!
              </h3>
              <p className="text-xs text-white font-bold">
                You and Rohan Mehta are now connected!
              </p>
              <p className="text-[10px] text-pink-300">
                Break the ice with an AI Rizz opener.
              </p>
            </div>
          </div>

          {/* Action Button: Start Chat */}
          <div className="mt-4 pt-2 border-t border-[#ff2d75]/15">
            <button
              onClick={() => navigate('/messages')}
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] hover:from-[#ff4d94] hover:to-[#e91e63] text-white text-xs font-black shadow-[0_0_16px_rgba(255,45,117,0.7)] flex items-center justify-center gap-2 transition-all hover:scale-102"
            >
              <span>Start Chat</span>
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
            </button>
          </div>
        </div>

      </div>

      {/* ====================================================================
          ROW 3: MATRIMONY MODE + DATING MODE + COMMUNITIES + LIVE EVENTS + MY REQUESTS
          ==================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        
        {/* CARD 1: MATRIMONY MODE */}
        <div className="p-3.5 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 pb-2 border-b border-[#ff2d75]/15 text-xs font-bold text-white">
              <span className="text-amber-300">💍</span>
              <span>Matrimony Mode</span>
            </div>
            <p className="text-[10px] text-slate-300 font-semibold mt-1">
              Serious Relationship & Marriage
            </p>

            <div className="relative mt-2 rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80"
                alt="Matrimony Mode"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <button
            onClick={() => {
              setRelationshipMode('matrimony');
              navigate('/matrimony');
            }}
            className="w-full mt-3 py-1.5 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-[11px] font-bold shadow-md hover:scale-102 transition-all"
          >
            Explore Matrimony →
          </button>
        </div>

        {/* CARD 2: DATING MODE */}
        <div className="p-3.5 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 pb-2 border-b border-[#ff2d75]/15 text-xs font-bold text-white">
              <Heart className="w-3.5 h-3.5 text-[#ff2d75] fill-[#ff2d75]" />
              <span>Dating Mode</span>
            </div>
            <p className="text-[10px] text-slate-300 font-semibold mt-1">
              New Connections & Relationships
            </p>

            <div className="relative mt-2 rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80"
                alt="Dating Mode"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <button
            onClick={() => {
              setRelationshipMode('dating');
              navigate('/discover');
            }}
            className="w-full mt-3 py-1.5 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-[11px] font-bold shadow-md hover:scale-102 transition-all"
          >
            Explore Dating →
          </button>
        </div>

        {/* CARD 3: INTEREST COMMUNITIES */}
        <div className="p-3.5 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/15 text-xs font-bold text-white">
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                <span>Interest Communities</span>
              </div>
              <button onClick={() => navigate('/community')} className="text-[10px] text-pink-300 hover:text-white font-semibold">
                See All →
              </button>
            </div>

            {/* 4 Vertical Cards */}
            <div className="grid grid-cols-4 gap-1.5 mt-2">
              {[
                { title: 'Travel', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=300&q=80' },
                { title: 'Fitness', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=80' },
                { title: 'Food', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80' },
                { title: 'Books', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80' },
              ].map((c) => (
                <div 
                  key={c.title}
                  onClick={() => navigate('/community')}
                  className="group relative rounded-xl overflow-hidden aspect-[3/4] bg-slate-900 border border-white/10 cursor-pointer hover:scale-105 transition-transform"
                >
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center p-1">
                    <span className="text-[9px] font-bold text-white">{c.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-3">
            <span className="text-[10px] text-slate-400">Join 40+ active cultural circles</span>
          </div>
        </div>

        {/* CARD 4: LIVE EVENTS & VIRTUAL MEETUPS */}
        <div className="p-3.5 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/15 text-xs font-bold text-white">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#ff2d75]" />
                <span>Live Events & Virtual Meetups</span>
              </div>
            </div>

            <div className="mt-2 p-2.5 rounded-2xl bg-[#240838] border border-[#ff2d75]/25">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-[#ff2d75] text-white flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <span>((•)) LIVE</span>
                </span>
                <span className="text-[10px] text-pink-300 font-semibold">Tonight</span>
              </div>

              <h4 className="text-xs font-bold text-white mt-1.5">Speed Dating Tonight</h4>
              <p className="text-[10px] text-slate-300">8:00 PM - 9:00 PM</p>

              {/* Video Call graphic */}
              <div className="relative mt-2 rounded-xl overflow-hidden aspect-[16/9] bg-black">
                <img
                  src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=600&q=80"
                  alt="Speed Chemistry Call"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Join Now + Mic Toggle */}
          <div className="flex items-center gap-2 mt-3">
            <button
              onClick={() => navigate('/speed-chemistry')}
              className="flex-1 py-1.5 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-[11px] font-bold shadow-md hover:scale-102 transition-all"
            >
              Join Now
            </button>
            <button
              onClick={() => setIsMicActive(!isMicActive)}
              className={`p-1.5 rounded-full border transition-colors ${
                isMicActive 
                  ? 'bg-emerald-500/30 border-emerald-400 text-emerald-300' 
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
              title="Toggle Mic Preview"
            >
              <Mic className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* CARD 5: MY REQUESTS */}
        <div className="p-3.5 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#ff2d75]/15 text-xs font-bold text-white">
              <div className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-pink-400" />
                <span>My Requests</span>
              </div>
              <button onClick={() => navigate('/requests')} className="text-[10px] text-pink-300 hover:text-white font-semibold">
                See All →
              </button>
            </div>

            {/* Sub-tabs: Pending (1), Accepted (3), Rejected (1) */}
            <div className="flex items-center gap-1 mt-2 p-1 rounded-xl bg-white/5 border border-white/10 text-[9px] font-bold">
              <button
                onClick={() => setRequestsTab('pending')}
                className={`flex-1 py-1 rounded-lg transition-all ${
                  requestsTab === 'pending'
                    ? 'bg-[#ff2d75] text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Pending (1)
              </button>
              <button
                onClick={() => setRequestsTab('accepted')}
                className={`flex-1 py-1 rounded-lg transition-all ${
                  requestsTab === 'accepted'
                    ? 'bg-[#ff2d75] text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Accepted (3)
              </button>
              <button
                onClick={() => setRequestsTab('rejected')}
                className={`flex-1 py-1 rounded-lg transition-all ${
                  requestsTab === 'rejected'
                    ? 'bg-[#ff2d75] text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Rejected (1)
              </button>
            </div>

            {/* List Row: Sneha Kapoor */}
            <div className="mt-3 p-2 rounded-2xl bg-[#240838] border border-[#ff2d75]/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
                  alt="Sneha Kapoor"
                  className="w-9 h-9 rounded-full object-cover ring-1 ring-[#ff2d75]"
                />
                <div>
                  <h5 className="text-[11px] font-bold text-white">Sneha Kapoor</h5>
                  <p className="text-[9px] text-slate-300">26 • Delhi</p>
                </div>
              </div>

              <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Pending
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('/requests')}
            className="w-full mt-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-pink-300 text-[10px] font-bold border border-[#ff2d75]/30 transition-all text-center"
          >
            View Request →
          </button>
        </div>

      </div>

      {/* ====================================================================
          ROW 4: FOOTER TRUST BAR ("Just Real Connections 💕")
          ==================================================================== */}
      <footer className="mt-4 p-3.5 rounded-2xl bg-[#150523]/95 border border-[#ff2d75]/25 flex flex-wrap items-center justify-between gap-4 text-xs">
        
        {/* Trust Badges */}
        <div className="flex flex-wrap items-center gap-5 sm:gap-8">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-pink-400" />
            <div>
              <p className="text-xs font-bold text-white">Verified Profiles</p>
              <p className="text-[10px] text-slate-400">Build Trust</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-300" />
            <div>
              <p className="text-xs font-bold text-white">Privacy First</p>
              <p className="text-[10px] text-slate-400">Your Safety Matters</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" />
            <div>
              <p className="text-xs font-bold text-white">Genuine Connections</p>
              <p className="text-[10px] text-slate-400">No Fake Profiles</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#ff2d75] fill-[#ff2d75]" />
            <div>
              <p className="text-xs font-bold text-white">Smart Matching</p>
              <p className="text-[10px] text-slate-400">Find Your Perfect Match</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-xs font-bold text-white">Secure Platform</p>
              <p className="text-[10px] text-slate-400">Your Data is Safe</p>
            </div>
          </div>
        </div>

        {/* Brand Promise in Script */}
        <div className="font-script text-xl text-pink-300 pr-2">
          Just Real Connections 💕
        </div>

      </footer>

      {/* Confidential Safety Report & Block Modal */}
      <ReportUserModal
        isOpen={isReportModalOpen}
        targetUser={currentDiscoverProfile as Profile}
        onClose={() => setIsReportModalOpen(false)}
      />

      {/* Weekly Match Summary Modal */}
      <WeeklyMatchSummaryModal
        isOpen={isWeeklySummaryOpen}
        onClose={() => setIsWeeklySummaryOpen(false)}
      />

    </div>
  );
};
