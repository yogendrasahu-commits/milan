// ====================================================================
// MILANLY V4.0 — DISCOVER PEOPLE PAGE (Page 12)
// Multi-mode discovery grid with filters, AI compatibility scores & connection engine
// ====================================================================

import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  Filter, 
  MapPin, 
  Briefcase, 
  Sparkles, 
  Heart, 
  X, 
  Send, 
  CheckCircle, 
  SlidersHorizontal,
  Search,
  Lock,
  Volume2
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Profile, RelationshipMode } from '../../types';

export const DiscoverPeoplePage: React.FC = () => {
  const { 
    currentUser, 
    registeredUsers, 
    relationshipMode, 
    setRelationshipMode,
    sendConnectionRequest,
    connectionRequests,
    connectedUserIds,
    addToSharedShortlist
  } = useAppStore();

  const [selectedMode, setSelectedMode] = useState<RelationshipMode>(relationshipMode || 'matrimony');
  const [cityFilter, setCityFilter] = useState('All');
  const [minAge, setMinAge] = useState(21);
  const [maxAge, setMaxAge] = useState(36);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [introNoteModalProfile, setIntroNoteModalProfile] = useState<Profile | null>(null);
  const [introNoteText, setIntroNoteText] = useState('');

  // Profiles list filtering
  const filteredProfiles = useMemo(() => {
    return registeredUsers.filter((p) => {
      if (p.id === currentUser.id || p.userId === currentUser.userId) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.displayName.toLowerCase().includes(q);
        const matchesCity = p.city?.toLowerCase().includes(q);
        const matchesInterests = p.interests?.some((i) => i.toLowerCase().includes(q));
        if (!matchesName && !matchesCity && !matchesInterests) return false;
      }
      if (cityFilter !== 'All' && p.city !== cityFilter) return false;
      if (p.age < minAge || p.age > maxAge) return false;
      
      // Filter by mode
      if (selectedMode === 'matrimony' && p.relationshipModes && !p.relationshipModes.matrimony) return false;
      if (selectedMode === 'dating' && p.relationshipModes && !p.relationshipModes.dating) return false;
      if (selectedMode === 'friendship' && p.relationshipModes && !p.relationshipModes.friendship) return false;

      return true;
    });
  }, [registeredUsers, currentUser.id, searchQuery, cityFilter, minAge, maxAge, selectedMode]);

  const handleSendRequest = (profile: Profile) => {
    sendConnectionRequest(profile, introNoteText.trim() || undefined);
    setIntroNoteModalProfile(null);
    setIntroNoteText('');
  };

  const isRequestPending = (targetId: string) => {
    return connectionRequests.some(
      (r) => (r.fromUserId === currentUser.userId || r.fromUserId === currentUser.id) &&
             (r.toUserId === targetId) &&
             r.status === 'pending'
    );
  };

  const isConnected = (targetId: string) => {
    return connectedUserIds.includes(targetId);
  };

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d81783] mb-1">
              <Compass className="w-4 h-4" /> Global Discovery
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Discover Genuine People</h1>
            <p className="text-xs text-slate-300">Browse verified profiles across Matrimony, Dating, and Friendship with 100% zero paywalls.</p>
          </div>

          {/* Mode Tabs */}
          <div className="p-1 rounded-2xl bg-black/50 border border-white/10 flex items-center shrink-0">
            {(['matrimony', 'dating', 'friendship'] as RelationshipMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setSelectedMode(mode);
                  setRelationshipMode(mode);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                  selectedMode === mode
                    ? 'bg-gradient-to-r from-[#d81783] to-[#ad1457] text-white shadow-[0_0_15px_rgba(216,23,131,0.5)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mode === 'matrimony' ? '💍 Matrimony' : mode === 'dating' ? '💖 Dating' : '☕ Friendship'}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 rounded-2xl bg-[#26113d]/80 border border-white/10 flex flex-wrap items-center justify-between gap-4 backdrop-blur-xl">
          <div className="flex items-center gap-3 flex-1 min-w-[240px]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, city, hobbies, or occupation..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#d81783]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white"
            >
              <option value="All">All Cities (India)</option>
              <option value="Delhi">Delhi NCR</option>
              <option value="Gurugram">Gurugram</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Pune">Pune</option>
            </select>

            <button
              type="button"
              onClick={() => setShowFiltersModal(!showFiltersModal)}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#d81783]" /> Filters
            </button>
          </div>
        </div>

        {/* Filter Slider Dropdown */}
        {showFiltersModal && (
          <div className="p-6 rounded-2xl bg-black/70 border border-white/15 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Age Preference Range</h4>
            <div className="flex items-center gap-4 text-xs">
              <span>Min Age: <strong className="text-white">{minAge}</strong></span>
              <input
                type="range"
                min={18}
                max={50}
                value={minAge}
                onChange={(e) => setMinAge(Number(e.target.value))}
                className="accent-[#d81783]"
              />
              <span>Max Age: <strong className="text-white">{maxAge}</strong></span>
              <input
                type="range"
                min={18}
                max={60}
                value={maxAge}
                onChange={(e) => setMaxAge(Number(e.target.value))}
                className="accent-[#d81783]"
              />
            </div>
          </div>
        )}

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProfiles.map((profile) => {
            const hasPending = isRequestPending(profile.userId) || isRequestPending(profile.id);
            const isMutual = isConnected(profile.userId) || isConnected(profile.id);

            return (
              <div 
                key={profile.id}
                className="rounded-3xl bg-[#26113d]/85 border border-white/15 hover:border-[#d81783]/50 transition-all shadow-xl overflow-hidden flex flex-col justify-between group"
              >
                {/* Image & Badges */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.displayName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#26113d] via-black/20 to-transparent" />

                  {/* Compatibility Score */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#d81783]/50 text-[#ff6699] text-[11px] font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#d81783]" />
                    {profile.cosmicMatchPercent || 94}% Match
                  </div>

                  {/* Mode Badge */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[10px] font-semibold">
                    {profile.city}
                  </div>

                  {/* Voice bio audio indicator */}
                  {profile.voiceBioUrl && (
                    <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full bg-[#d81783]/80 backdrop-blur-md text-white text-[10px] font-bold flex items-center gap-1">
                      <Volume2 className="w-3 h-3" /> Voice Bio
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-bold text-white flex items-center gap-1">
                        {profile.displayName}, {profile.age}
                        <span className="text-xs text-blue-400">✓</span>
                      </h3>
                      <span className="text-[10px] text-emerald-400 font-semibold">Online</span>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-1">{profile.occupation || 'Professional'}</p>
                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{profile.bio}</p>

                    {/* Interests pills */}
                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {profile.interests?.slice(0, 3).map((tag, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                    {isMutual ? (
                      <a
                        href="/messages"
                        className="w-full py-2.5 rounded-xl bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 text-xs font-bold text-center hover:bg-emerald-600/50 transition-all"
                      >
                        Connected • Start Chat
                      </a>
                    ) : hasPending ? (
                      <div className="w-full py-2.5 rounded-xl bg-white/10 text-slate-400 text-xs font-bold text-center">
                        Request Pending ⏳
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setIntroNoteModalProfile(profile)}
                          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_12px_rgba(216,23,131,0.5)] transition-all flex items-center justify-center gap-1.5"
                        >
                          <Heart className="w-3.5 h-3.5 fill-white" /> Connect
                        </button>
                        <button
                          type="button"
                          onClick={() => addToSharedShortlist(profile)}
                          title="Add to Family Shortlist"
                          className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#d81783] transition-all"
                        >
                          ⭐
                        </button>
                      </>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Intro Note Modal */}
        {introNoteModalProfile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-md rounded-3xl bg-[#26113d] border border-[#d81783]/40 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#d81783]" /> Connect with {introNoteModalProfile.displayName}
                </h3>
                <button onClick={() => setIntroNoteModalProfile(null)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <p className="text-xs text-slate-300">
                Connection requests require recipient acceptance before private messaging and video calls unlock.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Add an Optional Warm Intro Note</label>
                <textarea
                  rows={3}
                  value={introNoteText}
                  onChange={(e) => setIntroNoteText(e.target.value)}
                  placeholder="Hi! I loved your thoughts on design and travel. Would be wonderful to connect..."
                  className="w-full p-3 rounded-2xl bg-black/60 border border-white/20 text-xs text-white focus:outline-none focus:border-[#d81783]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIntroNoteModalProfile(null)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleSendRequest(introNoteModalProfile)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] text-white font-bold text-xs shadow-[0_0_15px_rgba(216,23,131,0.5)] flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Send Request
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
