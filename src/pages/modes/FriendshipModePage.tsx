// ====================================================================
// MILANLY PLATFORM — FRIENDSHIP & COMMUNITY DISCOVERY MODE
// Implements Section 2: Friendship Mode
// Features: Interest-based connections, Activity Buddies (Gym, Travel, Food, Books),
// Local community groups, and zero-pressure platonic friendship requests.
// 100% Free Forever (No Paywalls).
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Users, 
  Sparkles, 
  Heart, 
  MapPin, 
  Search, 
  Filter, 
  CheckCircle2, 
  ArrowRight, 
  Plus, 
  Compass, 
  Dumbbell, 
  Coffee, 
  Plane, 
  BookOpen, 
  Gamepad2, 
  Utensils 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ActivityCategory {
  id: string;
  name: string;
  emoji: string;
  icon: React.ReactNode;
  activeBuddiesCount: number;
}

const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  { id: 'all', name: 'All Friends', emoji: '🌟', icon: <Sparkles className="w-4 h-4 text-pink-400" />, activeBuddiesCount: 42 },
  { id: 'fitness', name: 'Gym & Fitness Buddy', emoji: '🏋️', icon: <Dumbbell className="w-4 h-4 text-emerald-400" />, activeBuddiesCount: 16 },
  { id: 'coffee', name: 'Coffee & Banter', emoji: '☕', icon: <Coffee className="w-4 h-4 text-amber-400" />, activeBuddiesCount: 24 },
  { id: 'travel', name: 'Travel & Roadtrips', emoji: '✈️', icon: <Plane className="w-4 h-4 text-sky-400" />, activeBuddiesCount: 19 },
  { id: 'books', name: 'Books & Literature', emoji: '📚', icon: <BookOpen className="w-4 h-4 text-purple-400" />, activeBuddiesCount: 11 },
  { id: 'gaming', name: 'Gaming & Tech', emoji: '🎮', icon: <Gamepad2 className="w-4 h-4 text-indigo-400" />, activeBuddiesCount: 14 },
  { id: 'food', name: 'Foodie & Cafes', emoji: '🍜', icon: <Utensils className="w-4 h-4 text-rose-400" />, activeBuddiesCount: 28 },
];

export const FriendshipModePage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    discoveryProfiles, 
    sendConnectionRequest, 
    getConnectionStatus,
    addNotification,
    setRelationshipMode 
  } = useAppStore();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredFriends = discoveryProfiles.filter((p) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.displayName.toLowerCase().includes(q);
      const matchCity = p.city.toLowerCase().includes(q);
      const matchInterests = p.interests.some(i => i.toLowerCase().includes(q));
      if (!matchName && !matchCity && !matchInterests) return false;
    }
    if (activeCategory === 'fitness') return p.interests.some(i => i.toLowerCase().includes('fitness') || i.toLowerCase().includes('gym'));
    if (activeCategory === 'coffee') return p.interests.some(i => i.toLowerCase().includes('coffee') || i.toLowerCase().includes('music'));
    if (activeCategory === 'travel') return p.interests.some(i => i.toLowerCase().includes('travel') || i.toLowerCase().includes('trek'));
    if (activeCategory === 'books') return p.interests.some(i => i.toLowerCase().includes('book') || i.toLowerCase().includes('art'));
    if (activeCategory === 'gaming') return p.interests.some(i => i.toLowerCase().includes('tech') || i.toLowerCase().includes('coding') || i.toLowerCase().includes('game'));
    if (activeCategory === 'food') return p.interests.some(i => i.toLowerCase().includes('food') || i.toLowerCase().includes('cook'));
    return true;
  });

  const handleSendFriendRequest = (profile: any) => {
    sendConnectionRequest(profile, `Hey ${profile.displayName}! Loved your shared interests on Milanly. Let's connect as activity buddies!`);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#ec4899', '#38bdf8'],
    });
    addNotification({
      title: '🤝 Friend Connection Request Sent',
      body: `Your friend invitation was delivered to ${profile.displayName}.`,
      type: 'like',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#210534]/95 via-[#2b0844]/90 to-[#180426]/95 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-pink-300 mb-1">
            <Users className="w-4 h-4 text-[#ff2d75]" />
            <span>Platonic Discovery • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Friendship & Activity Partners
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Connect with local gym buddies, weekend roadtrip explorers, coffee conversationalists, and book clubs.
          </p>
        </div>

        {/* Mode Switcher Shortcut */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => {
              setRelationshipMode('dating');
              navigate('/dating');
            }}
            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-pink-200 border border-white/10 transition-all"
          >
            Switch to Dating Mode →
          </button>
          <button
            onClick={() => {
              setRelationshipMode('matrimony');
              navigate('/matrimony');
            }}
            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-amber-200 border border-white/10 transition-all"
          >
            Switch to Matrimony →
          </button>
        </div>
      </div>

      {/* 2. Activity Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {ACTIVITY_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                isActive
                  ? 'bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white border-transparent shadow-[0_0_15px_rgba(255,45,117,0.4)] scale-102'
                  : 'bg-[#1b0429]/80 border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-white/5 text-pink-300'}`}>
                {cat.activeBuddiesCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Search & Quick Filter Bar */}
      <div className="mb-6 flex flex-col sm:flex-row items-center gap-3">
        <div className="w-full sm:flex-1 relative flex items-center rounded-2xl bg-[#1b0429] border border-[#ff2d75]/30 px-3.5 py-2.5">
          <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, hobby (e.g. trekking, marathon, books), or city..."
            className="w-full bg-transparent text-xs text-white placeholder-slate-400 outline-none"
          />
        </div>

        <button
          onClick={() => navigate('/community')}
          className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-2 shrink-0"
        >
          <Users className="w-4 h-4 text-purple-400" />
          <span>Explore 40+ Communities</span>
        </button>
      </div>

      {/* 4. Friends Discovery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredFriends.map((friend) => {
          const status = getConnectionStatus(friend.id || friend.userId);
          const isConnected = status === 'connected';
          const isPending = status === 'pending_sent';

          return (
            <div
              key={friend.id || friend.userId}
              className="rounded-3xl overflow-hidden bg-gradient-to-b from-[#220635]/90 to-[#180426]/90 border border-[#ff2d75]/25 hover:border-[#ff2d75]/60 transition-all duration-300 shadow-lg flex flex-col justify-between group"
            >
              <div>
                {/* Photo Stage */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={friend.avatarUrl || friend.photos?.[0]?.url || (typeof friend.photos?.[0] === 'string' ? friend.photos?.[0] : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80')}
                    alt={friend.displayName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#180426] via-transparent to-black/30" />

                  {/* Mode Badge */}
                  <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-black text-pink-300 border border-white/10">
                    🤝 Friendship Mode
                  </span>

                  {/* Verification Crest */}
                  {friend.verifiedBadges?.govtId && (
                    <div className="absolute top-2 right-2 p-1 rounded-full bg-black/60 backdrop-blur-md">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 fill-sky-400" />
                    </div>
                  )}

                  {/* Name overlay */}
                  <div className="absolute bottom-2 left-3 right-3">
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <span>{friend.displayName}, {friend.age}</span>
                    </h3>
                    <p className="text-[11px] text-pink-200/80 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#ff2d75]" />
                      <span>{friend.city}</span>
                      <span>•</span>
                      <span>{friend.occupation}</span>
                    </p>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-4 space-y-3">
                  {/* Shared Hobbies Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {(friend.interests || ['Fitness', 'Travel', 'Music']).map((tag: string) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[10px] text-pink-200/90 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Activity Pitch */}
                  <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed italic">
                    "{friend.datingBio || `Looking to connect with energetic folks in ${friend.city} for weekend activities and great conversations!`}"
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 pt-0">
                {isConnected ? (
                  <button
                    onClick={() => navigate('/messages')}
                    className="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-md hover:opacity-90 flex items-center justify-center gap-1.5"
                  >
                    <span>Connected • Message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : isPending ? (
                  <button
                    disabled
                    className="w-full py-2 rounded-xl bg-white/10 text-slate-400 text-xs font-bold cursor-not-allowed text-center"
                  >
                    Friend Request Pending
                  </button>
                ) : (
                  <button
                    onClick={() => handleSendFriendRequest(friend)}
                    className="w-full py-2 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>Connect as Friend</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
