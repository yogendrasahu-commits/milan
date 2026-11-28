// ====================================================================
// MILAN PLATFORM — MODE A: DATING MODE (Tinder-Style)
// Swipe cards, Like, Pass, Super Like, Undo, Match Celebration,
// Boost, and Filter controls.
// ====================================================================

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Profile, Match } from '../../types';
import { SwipeCard } from '../../components/discovery/SwipeCard';
import { ProfileDetailsModal } from '../../components/discovery/ProfileDetailsModal';
import { MatchCelebrationModal } from '../../components/common/MatchCelebrationModal';
import { FilterDrawer } from '../../components/discovery/FilterDrawer';
import { 
  Heart, 
  X, 
  Star, 
  RotateCcw, 
  Zap, 
  SlidersHorizontal, 
  Flame, 
  ShieldCheck, 
  Compass, 
  Sparkles,
  MapPin,
  Radio,
  Music,
  Crown,
  Eye,
  ArrowRight
} from 'lucide-react';

export const DatingModePage: React.FC = () => {
  const {
    discoveryProfiles,
    swipedIds,
    likeProfile,
    passProfile,
    undoLastSwipe,
    resetSwipes,
    currentUser,
    boostProfile,
    isBoosted,
  } = useAppStore();

  const [activeProfileForModal, setActiveProfileForModal] = useState<Profile | null>(null);
  const [celebrationMatch, setCelebrationMatch] = useState<{ profile: Profile; match: Match } | null>(null);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Available profiles excluding already swiped profiles
  const availableProfiles = discoveryProfiles.filter(
    (p) => !swipedIds.includes(p.id) && p.userId !== currentUser.userId
  );

  const topProfile = availableProfiles[0];

  const handleLike = (isSuperLike = false) => {
    if (!topProfile) return;
    const { isMatch, match } = likeProfile(topProfile, isSuperLike);
    if (isMatch && match) {
      setCelebrationMatch({ profile: topProfile, match });
    }
  };

  const handlePass = () => {
    if (!topProfile) return;
    passProfile(topProfile);
  };

  const handleSuperLike = () => {
    handleLike(true);
  };

  const handleUndo = () => {
    undoLastSwipe();
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] p-3 sm:p-5 bg-mesh-dark overflow-hidden flex flex-col justify-between">
      {/* Ambient background glowing orbs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-rose-500/15 blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full bg-purple-500/15 blur-3xl pointer-events-none animate-float-slow" />
      
      {/* Grand 3-Column Luxury Desktop Stage */}
      <div className="max-w-7xl mx-auto w-full flex items-start justify-center gap-6 my-auto">
        
        {/* Left Column: 3D Aura Profile & Radar Hub (Desktop only) */}
        <div className="hidden xl:flex flex-col w-72 shrink-0 gap-3.5">
          {/* User's 3D Aura Card */}
          <div className="p-4 rounded-3xl bg-slate-900/85 backdrop-blur-2xl border border-white/15 shadow-2xl relative overflow-hidden group">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.displayName}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-rose-500/60 shadow-lg"
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-slate-900" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-white truncate flex items-center gap-1.5">
                  <span>{currentUser.displayName}</span>
                  <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </h4>
                <span className="text-[11px] text-slate-300 block truncate">
                  {currentUser.occupation}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 mt-1">
                  <span>Aura: Crimson Wine ✨</span>
                </span>
              </div>
            </div>

            <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{currentUser.localityArea || currentUser.city}</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ● Radar Active
              </span>
            </div>
          </div>

          {/* 3D Geographic Radar Pulse Widget */}
          <div className="p-4 rounded-3xl bg-slate-900/85 backdrop-blur-2xl border border-white/15 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                <span>Cyber Hub 3D Radar</span>
              </span>
              <span className="text-[10px] font-bold text-rose-400">
                {availableProfiles.length} Singles
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
              Radar scanning verified singles within 15 km of DLF Cyber City & Gurugram.
            </p>
            <Link
              to="/map"
              className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all border border-white/15"
            >
              <Compass className="w-3.5 h-3.5 text-rose-400" />
              <span>Explore 3D People Map →</span>
            </Link>
          </div>
        </div>

        {/* Center Column: Viewport-Fitted 3D Swipe Deck & Compact Controls */}
        <div className="flex-1 max-w-sm sm:max-w-md flex flex-col items-center">
          
          {/* Streamlined Top Control Pill */}
          <div className="w-full flex items-center justify-between mb-2.5 px-3 py-1.5 rounded-2xl bg-slate-900/85 backdrop-blur-2xl border border-white/15 shadow-xl text-white">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white shadow-md shadow-rose-900/20">
                <Flame className="w-3.5 h-3.5" />
              </span>
              <div>
                <span className="text-[11px] font-black tracking-wide uppercase text-white block leading-tight">
                  Dating Discovery
                </span>
                <span className="text-[10px] font-bold text-rose-400 block leading-tight">
                  {availableProfiles.length} verified singles nearby
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Speed Chemistry Quick Badge */}
              <Link
                to="/speed-chemistry"
                className="px-2.5 py-1 rounded-xl bg-purple-950/80 hover:bg-purple-900/80 border border-purple-500/40 text-[10px] font-black text-purple-200 flex items-center gap-1 transition-all"
                title="7-Minute Night Speed Chemistry"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                <span>7M LIVE</span>
              </Link>

              {/* Boost Trigger */}
              <button
                onClick={boostProfile}
                className={`p-1.5 rounded-xl border transition-all ${
                  isBoosted
                    ? 'bg-purple-600 text-white border-purple-600 animate-pulse glow-purple'
                    : 'bg-white/10 hover:bg-white/20 text-purple-300 border-white/10'
                }`}
                title="Boost Profile (5x visibility)"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
              </button>

              {/* Filter Drawer Trigger */}
              <button
                onClick={() => setFilterDrawerOpen(true)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-colors"
                title="Filter discovery"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3D Swipe Deck (Viewport-Calibrated Height: Fits Completely Without Scrolling!) */}
          <div className="relative w-full h-[470px] sm:h-[510px] my-auto perspective-1000">
            {topProfile ? (
              <>
                {/* Background stack shadow card with 3D perspective */}
                {availableProfiles.length > 1 && (
                  <div className="absolute inset-0 w-full h-full max-w-sm sm:max-w-md mx-auto rounded-3xl bg-slate-900/90 scale-95 translate-y-2 opacity-60 border border-white/10 pointer-events-none shadow-2xl" />
                )}

                {/* Active Swipe Card with Parallax Tilt, Cosmic Badges, and Music Anthem */}
                <SwipeCard
                  key={topProfile.id}
                  profile={topProfile}
                  onLike={() => handleLike(false)}
                  onPass={handlePass}
                  onSuperLike={handleSuperLike}
                  onViewDetails={() => setActiveProfileForModal(topProfile)}
                />
              </>
            ) : (
              /* Empty State when all candidates viewed */
              <div className="w-full h-full rounded-3xl bg-slate-900/85 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mb-4 shadow-inner border border-rose-500/30">
                  <Compass className="w-8 h-8 animate-spin" />
                </div>
                <h3 className="text-xl font-serif font-black text-white mb-2">
                  Queue Complete!
                </h3>
                <p className="text-xs text-slate-300 max-w-xs mb-6 leading-relaxed">
                  You've reviewed all candidates matching your current filters. Reset to explore again!
                </p>
                <button
                  onClick={resetSwipes}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-burgundy-800 hover:from-rose-500 hover:to-burgundy-700 text-white font-bold text-xs shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Discovery Queue</span>
                </button>
              </div>
            )}
          </div>

          {/* 3D Tactile Controller Dock with Jewel Halos (Always In-View) */}
          <div className="w-full flex items-center justify-center gap-4 sm:gap-5 mt-2.5">
            {/* Undo Swipe */}
            <button
              onClick={handleUndo}
              className="w-11 h-11 rounded-full bg-slate-900/90 border border-amber-400/50 text-amber-400 shadow-lg hover:shadow-amber-500/30 flex items-center justify-center hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all"
              title="Rewind / Undo Last Swipe"
            >
              <RotateCcw className="w-4 h-4 stroke-2" />
            </button>

            {/* Pass (X) */}
            <button
              onClick={handlePass}
              className="w-13 h-13 rounded-full bg-slate-900/90 border border-rose-500/50 text-rose-400 shadow-xl hover:shadow-rose-600/30 flex items-center justify-center hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all"
              title="Pass"
            >
              <X className="w-6 h-6 stroke-3" />
            </button>

            {/* Super Like (Star) */}
            <button
              onClick={handleSuperLike}
              className="w-11 h-11 rounded-full bg-slate-900/90 border border-sky-400/50 text-sky-400 shadow-lg hover:shadow-sky-500/30 flex items-center justify-center hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all"
              title="Super Like"
            >
              <Star className="w-4 h-4 fill-sky-400" />
            </button>

            {/* Like & Connect (Heart) */}
            <button
              onClick={() => handleLike(false)}
              className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-500 via-pink-600 to-amber-500 text-white shadow-xl shadow-rose-900/50 flex items-center justify-center hover:-translate-y-1.5 hover:scale-110 active:scale-95 transition-all glow-rose"
              title="Like & Connect"
            >
              <Heart className="w-7 h-7 fill-white" />
            </button>
          </div>
        </div>

        {/* Right Column: Cosmic Picks & Live Speed Chemistry (Desktop only) */}
        <div className="hidden xl:flex flex-col w-80 shrink-0 gap-3.5">
          {/* Live Speed Chemistry Event Banner */}
          <Link
            to="/speed-chemistry"
            className="p-4 rounded-3xl bg-gradient-to-br from-rose-950/80 via-purple-950/80 to-slate-900/90 border border-rose-500/40 backdrop-blur-2xl shadow-2xl block hover:border-rose-400 hover:scale-102 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                <span className="text-xs font-black text-white tracking-wide uppercase">
                  Speed Chemistry
                </span>
              </div>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-rose-600 text-white shadow-xs">
                LIVE NOW
              </span>
            </div>
            <p className="text-[11px] text-rose-100/90 leading-relaxed mb-3">
              184 verified singles blind-matching right now in NCR. 7-minute timed icebreaker chat!
            </p>
            <div className="flex items-center justify-between text-xs font-bold text-rose-300 group-hover:text-white">
              <span>Join Live Blind Session</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Today's Cosmic Chemistry Picks */}
          <div className="p-4 rounded-3xl bg-slate-900/85 backdrop-blur-2xl border border-white/15 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Cosmic Chemistry Picks</span>
              </span>
              <span className="text-[10px] text-slate-400 font-semibold">90%+ match</span>
            </div>

            <div className="space-y-2.5">
              {availableProfiles.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  onClick={() => setActiveProfileForModal(p)}
                  className="p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer flex items-center justify-between transition-all hover:scale-102"
                >
                  <div className="flex items-center gap-2.5">
                    <img
                      src={p.avatarUrl}
                      alt={p.displayName}
                      className="w-10 h-10 rounded-xl object-cover ring-1 ring-white/20"
                    />
                    <div>
                      <span className="text-xs font-bold text-white block">
                        {p.displayName.split(' ')[0]}, {p.age}
                      </span>
                      <span className="text-[10px] text-rose-300 block">
                        {p.zodiacSign || 'Scorpio ♏'} · {p.occupation.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    {p.cosmicMatchPercent || 94}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Modals */}
      <ProfileDetailsModal
        profile={activeProfileForModal}
        onClose={() => setActiveProfileForModal(null)}
        onLike={() => handleLike(false)}
        onPass={handlePass}
        onSuperLike={handleSuperLike}
      />

      <MatchCelebrationModal
        currentUser={currentUser}
        matchedProfile={celebrationMatch?.profile || null}
        match={celebrationMatch?.match || null}
        onClose={() => setCelebrationMatch(null)}
      />

      <FilterDrawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
      />
    </div>
  );
};
