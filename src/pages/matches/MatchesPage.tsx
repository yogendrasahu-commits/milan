// ====================================================================
// MILAN PLATFORM — MATCHES & LIKES HUB
// Displays mutual matches, admirers who liked you (blurred for free tier,
// unlocked with Milan Premium), and quick chat triggers.
// ====================================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Profile, Match } from '../../types';
import { 
  Heart, 
  Sparkles, 
  Crown, 
  MessageSquare, 
  Lock, 
  Star, 
  Flame, 
  HeartHandshake,
  UserCheck,
  CheckCircle,
  XCircle,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const MatchesPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    matches, 
    likedByAdmirers, 
    setActiveConversationId, 
    conversations,
    connectionRequests,
    acceptConnectionRequest,
    declineConnectionRequest,
    sendConnectionRequest,
    relationshipMode,
  } = useAppStore();
  const [activeTab, setActiveTab] = useState<'matches' | 'requests' | 'likes'>('matches');

  const pendingRequests = connectionRequests.filter((r) => r.status === 'pending');

  const handleOpenChat = (match: Match) => {
    const conv = conversations.find((c) => c.matchId === match.id);
    if (conv) {
      setActiveConversationId(conv.id);
      navigate('/messages');
    } else {
      navigate('/messages');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-slate-900 dark:text-white">
            Your Connections Hub
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review mutual matches and see who expressed interest in your profile
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-2xl bg-slate-100 dark:bg-darkbg-200 p-1 text-xs font-bold gap-1">
          <button
            onClick={() => setActiveTab('matches')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl transition-all ${
              activeTab === 'matches'
                ? 'bg-white dark:bg-darkbg-100 text-burgundy-900 dark:text-white shadow-xs font-black'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span>Mutual Matches ({matches.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('requests')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl transition-all ${
              activeTab === 'requests'
                ? 'bg-white dark:bg-darkbg-100 text-rose-600 dark:text-rose-400 shadow-xs font-black'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-rose-500" />
            <span>Requests</span>
            {pendingRequests.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-rose-500 text-white animate-pulse">
                {pendingRequests.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('likes')}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl transition-all ${
              activeTab === 'likes'
                ? 'bg-white dark:bg-darkbg-100 text-amber-600 dark:text-amber-400 shadow-xs font-black'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>Admirers ({likedByAdmirers.length})</span>
          </button>
        </div>
      </div>

      {/* Tab 2: Connection Requests */}
      {activeTab === 'requests' && (
        <div className="space-y-6">
          {pendingRequests.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-darkbg-200 rounded-3xl border border-slate-200 dark:border-darkbg-100">
              <UserCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Pending Connection Requests</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
                When someone wants to connect with you, their request will appear here for your review and acceptance.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-5 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-md flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={req.fromUser.avatarUrl}
                      alt={req.fromUser.displayName}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-400 shadow-sm shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-slate-900 dark:text-white truncate">
                          {req.fromUser.displayName}, {req.fromUser.age}
                        </h4>
                        <span className="text-[10px] text-slate-400">{req.createdAt}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{req.fromUser.occupation}</p>
                      <p className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>{req.fromUser.city}</span>
                      </p>
                      <span className="inline-block mt-1 text-[9px] uppercase font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 rounded-full">
                        {req.mode} intent
                      </span>
                    </div>
                  </div>

                  {req.introNote && (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-darkbg-300 border border-slate-100 dark:border-darkbg-100 text-xs text-slate-700 dark:text-slate-300 italic">
                      "{req.introNote}"
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-darkbg-100">
                    <button
                      onClick={() => {
                        acceptConnectionRequest(req.id);
                        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
                        setActiveTab('matches');
                      }}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-md transition-transform hover:scale-102 active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Accept & Connect</span>
                    </button>
                    <button
                      onClick={() => declineConnectionRequest(req.id)}
                      className="py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-darkbg-100 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Decline</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 1: Mutual Matches */}
      {activeTab === 'matches' && (
        <div className="space-y-6">
          {matches.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-darkbg-200 rounded-3xl border border-slate-200 dark:border-darkbg-100">
              <Heart className="w-12 h-12 text-rose-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Matches Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
                Keep exploring profiles in Dating, Serious, or Matrimonial modes. Mutual interest creates instant matches!
              </p>
              <Link
                to="/discover"
                className="px-6 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs"
              >
                Start Discovering
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {matches.map((m) => (
                <div
                  key={m.id}
                  onClick={() => handleOpenChat(m)}
                  className="rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                    <img
                      src={m.targetProfile.avatarUrl}
                      alt={m.targetProfile.displayName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[9px] font-bold bg-rose-600 text-white shadow-xs uppercase">
                      {m.mode}
                    </span>

                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <h4 className="text-sm font-bold truncate">
                        {m.targetProfile.displayName}, {m.targetProfile.age}
                      </h4>
                      <p className="text-[10px] text-slate-300 truncate">
                        {m.targetProfile.city}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-darkbg-100 border-t border-slate-100 dark:border-darkbg-200 flex items-center justify-between">
                    <span className="text-[10px] text-purple-600 dark:text-purple-400 font-bold">
                      {m.compatibilityScore}% Match
                    </span>
                    <button
                      className="p-1.5 rounded-full bg-rose-500 text-white shadow-xs group-hover:scale-110 transition-transform"
                      title="Open Chat"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Admirers Who Liked You (100% Free Forever - Zero Paywalls) */}
      {activeTab === 'likes' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-[#26113D] via-[#3a154d] to-[#1a0a2a] border border-[#d81783]/30 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#d81783] mb-1">
                <Crown className="w-4 h-4" />
                <span>100% Free Forever • Equal Opportunity</span>
              </div>
              <h3 className="text-xl font-serif font-black">
                {likedByAdmirers.length} genuine people have liked your profile!
              </h3>
              <p className="text-xs text-pink-200/80 mt-1 max-w-xl">
                Milanly never hides your admirers behind paywalls or blurs. Every connection is authentic, transparent, and completely free.
              </p>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-[#d81783]/20 to-purple-500/20 border border-[#d81783]/40 text-xs font-bold text-pink-200 shrink-0 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d81783]" />
              <span>Zero Blur Guarantee</span>
            </div>
          </div>

          {likedByAdmirers.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-darkbg-200 rounded-3xl border border-slate-200 dark:border-darkbg-100">
              <Heart className="w-12 h-12 text-pink-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Admirers Yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
                Boost your visibility by updating your bio, adding photos, or joining interest communities.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {likedByAdmirers.map((profile) => (
                <div
                  key={profile.id}
                  className="relative rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 overflow-hidden shadow-md group flex flex-col justify-between"
                >
                  <div className="relative h-56 w-full bg-slate-900 overflow-hidden">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.displayName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <h4 className="text-sm font-bold truncate">
                        {profile.displayName}, {profile.age}
                      </h4>
                      <p className="text-[10px] text-pink-200 truncate">
                        {profile.city} • {profile.occupation}
                      </p>
                    </div>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-darkbg-100 border-t border-slate-100 dark:border-darkbg-200">
                    <button
                      onClick={() => {
                        sendConnectionRequest(profile, 'Hey! Saw your like and would love to connect.');
                        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#d81783] to-[#c2185b] hover:from-[#e91e63] hover:to-[#ad1457] text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
                    >
                      <HeartHandshake className="w-3.5 h-3.5" />
                      <span>Connect Back</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
