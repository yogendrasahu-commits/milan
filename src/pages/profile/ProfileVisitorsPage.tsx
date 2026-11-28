// ====================================================================
// MILANLY PLATFORM — PROFILE VISITORS & PRIVACY CONTROLS
// Unlocked 100% Free for all Milanly members (No VIP paywalls).
// Includes: Incognito Visiting Mode, Visit History, Time Stamps & Connection Requests
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Eye, 
  ShieldCheck, 
  Sparkles, 
  Ghost, 
  Bell, 
  Lock, 
  Heart, 
  MapPin, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Filter
} from 'lucide-react';

interface VisitorEntry {
  id: string;
  userId: string;
  displayName: string;
  age: number;
  city: string;
  occupation: string;
  avatarUrl: string;
  verified: boolean;
  matchScore: number;
  visitedAt: string;
  visitCount: number;
}

const MOCK_VISITORS: VisitorEntry[] = [
  {
    id: 'vis_1',
    userId: 'prof_rohan_01',
    displayName: 'Rohan Mehta',
    age: 28,
    city: 'Mumbai',
    occupation: 'Investment Banker',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    verified: true,
    matchScore: 94,
    visitedAt: '12 minutes ago',
    visitCount: 3,
  },
  {
    id: 'vis_2',
    userId: 'prof_anjali_01',
    displayName: 'Anjali Sharma',
    age: 26,
    city: 'Delhi NCR',
    occupation: 'Software Engineer',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    verified: true,
    matchScore: 98,
    visitedAt: '1 hour ago',
    visitCount: 5,
  },
  {
    id: 'vis_3',
    userId: 'prof_sneha_01',
    displayName: 'Sneha Kapoor',
    age: 27,
    city: 'Gurgaon',
    occupation: 'Product Designer',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80',
    verified: true,
    matchScore: 91,
    visitedAt: '4 hours ago',
    visitCount: 2,
  },
  {
    id: 'vis_4',
    userId: 'prof_vikram_01',
    displayName: 'Vikram Sengupta',
    age: 31,
    city: 'Bangalore',
    occupation: 'Tech Architect',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
    verified: true,
    matchScore: 88,
    visitedAt: 'Yesterday',
    visitCount: 1,
  },
  {
    id: 'vis_5',
    userId: 'prof_priya_01',
    displayName: 'Priya Iyer',
    age: 25,
    city: 'Chennai',
    occupation: 'Architect & Artist',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&auto=format&fit=crop&q=80',
    verified: true,
    matchScore: 95,
    visitedAt: '2 days ago',
    visitCount: 4,
  },
];

export const ProfileVisitorsPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    sendConnectionRequest, 
    discoveryProfiles, 
    getConnectionStatus,
    addNotification 
  } = useAppStore();

  const [incognitoMode, setIncognitoMode] = useState<boolean>(false);
  const [notifyOnVisit, setNotifyOnVisit] = useState<boolean>(true);
  const [blurAvatars, setBlurAvatars] = useState<boolean>(false);
  const [filter, setFilter] = useState<'all' | 'today' | 'high_match'>('all');

  const filteredVisitors = MOCK_VISITORS.filter(v => {
    if (filter === 'today') return v.visitedAt.includes('ago');
    if (filter === 'high_match') return v.matchScore >= 92;
    return true;
  });

  const handleSendRequest = (visitor: VisitorEntry) => {
    const targetProfile = discoveryProfiles.find(p => p.id === visitor.userId || p.userId === visitor.userId || p.displayName === visitor.displayName) || {
      id: visitor.userId,
      userId: visitor.userId,
      displayName: visitor.displayName,
      age: visitor.age,
      city: visitor.city,
      occupation: visitor.occupation,
      avatarUrl: visitor.avatarUrl,
      photos: [{ id: `photo_${visitor.id}`, url: visitor.avatarUrl, isPrimary: true, order: 1 }],
      verifiedBadges: { email: true, phone: true, selfie: visitor.verified, govtId: visitor.verified },
      relationshipModes: { dating: true, serious: true, matrimony: true, currentActive: 'dating' },
      compatibilityScore: visitor.matchScore,
    } as any;

    sendConnectionRequest(targetProfile, `Hi ${visitor.displayName}! Noticed you visited my profile. Would love to connect.`);
    addNotification({
      title: '💌 Connection Request Sent',
      body: `Your request was delivered to ${visitor.displayName}.`,
      type: 'like',
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#200533]/90 via-[#2f084a]/80 to-[#1b052d]/90 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Eye className="w-4 h-4" />
            <span>Profile Activity • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Who's Viewing Your Profile
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Real people who discovered your Milanly profile recently. Unlike other apps, this feature is completely free for everyone.
          </p>
        </div>

        {/* 100% Free Badge */}
        <div className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 flex items-center gap-2 self-start md:self-auto">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <div className="text-left">
            <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider block">Zero Paywall</span>
            <span className="text-xs font-black text-white">Full Visitor Details Unlocked</span>
          </div>
        </div>
      </div>

      {/* 2. Privacy & Incognito Controls Bar */}
      <div className="mb-6 p-4 rounded-2xl bg-[#1b042b]/80 border border-[#ff2d75]/20 backdrop-blur-xl grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Incognito Visiting Mode Toggle */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${incognitoMode ? 'bg-[#ff2d75] text-white shadow-[0_0_12px_#ff2d75]' : 'bg-white/10 text-slate-300'}`}>
              <Ghost className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Incognito Mode</span>
              <span className="text-[10px] text-slate-400 block">Browse without leaving footprints</span>
            </div>
          </div>
          <button
            onClick={() => {
              setIncognitoMode(!incognitoMode);
              addNotification({
                title: incognitoMode ? 'Incognito Mode Off' : '👻 Incognito Mode Active',
                body: incognitoMode ? 'You will appear in visitor lists when you view others.' : 'You can now view profiles without being seen in their visitor list.',
                type: 'system',
              });
            }}
            className={`w-11 h-6 rounded-full transition-colors relative ${incognitoMode ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
          >
            <span className={`block w-4 h-4 rounded-full bg-white transition-transform ${incognitoMode ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        {/* Visit Alerts Toggle */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-pink-500/20 text-pink-300 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Visit Notifications</span>
              <span className="text-[10px] text-slate-400 block">Alert when someone opens profile</span>
            </div>
          </div>
          <button
            onClick={() => setNotifyOnVisit(!notifyOnVisit)}
            className={`w-11 h-6 rounded-full transition-colors relative ${notifyOnVisit ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
          >
            <span className={`block w-4 h-4 rounded-full bg-white transition-transform ${notifyOnVisit ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        {/* Photo Privacy Shield */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Blur Visitor Avatars</span>
              <span className="text-[10px] text-slate-400 block">Discreet viewing toggle</span>
            </div>
          </div>
          <button
            onClick={() => setBlurAvatars(!blurAvatars)}
            className={`w-11 h-6 rounded-full transition-colors relative ${blurAvatars ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
          >
            <span className={`block w-4 h-4 rounded-full bg-white transition-transform ${blurAvatars ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      {/* 3. Filter Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-pink-200">
            {filteredVisitors.length} Recent Visitors
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff2d75] animate-pulse" />
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold bg-[#1b042b] p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg transition-all ${filter === 'all' ? 'bg-[#ff2d75] text-white shadow-xs' : 'text-slate-400 hover:text-white'}`}
          >
            All Visitors
          </button>
          <button
            onClick={() => setFilter('today')}
            className={`px-3 py-1 rounded-lg transition-all ${filter === 'today' ? 'bg-[#ff2d75] text-white shadow-xs' : 'text-slate-400 hover:text-white'}`}
          >
            Today
          </button>
          <button
            onClick={() => setFilter('high_match')}
            className={`px-3 py-1 rounded-lg transition-all ${filter === 'high_match' ? 'bg-[#ff2d75] text-white shadow-xs' : 'text-slate-400 hover:text-white'}`}
          >
            90%+ Match
          </button>
        </div>
      </div>

      {/* 4. Visitors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVisitors.map((visitor) => {
          const status = getConnectionStatus(visitor.userId);
          const isPendingSent = status === 'pending_sent';
          const isConnected = status === 'connected';

          return (
            <div
              key={visitor.id}
              className="group p-4 rounded-3xl bg-gradient-to-b from-[#230638]/90 to-[#180426]/90 border border-[#ff2d75]/25 hover:border-[#ff2d75]/60 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col justify-between"
            >
              <div>
                {/* Top Visitor Row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="relative">
                    <img
                      src={visitor.avatarUrl}
                      alt={visitor.displayName}
                      className={`w-14 h-14 rounded-2xl object-cover border-2 border-[#ff2d75]/40 transition-all ${
                        blurAvatars ? 'blur-md' : ''
                      }`}
                    />
                    {visitor.verified && (
                      <div className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-[#130421]">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 fill-sky-400" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end">
                    <div className="px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-500/40 text-[10px] font-black text-[#ff2d75] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>{visitor.matchScore}% Match</span>
                    </div>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {visitor.visitedAt}
                    </span>
                  </div>
                </div>

                {/* Identity Info */}
                <div className="mb-3">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>{visitor.displayName}, {visitor.age}</span>
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-pink-200/70 mt-0.5">
                    <MapPin className="w-3 h-3 text-pink-400 shrink-0" />
                    <span>{visitor.city}</span>
                    <span className="mx-1">•</span>
                    <Briefcase className="w-3 h-3 text-pink-400 shrink-0" />
                    <span className="truncate">{visitor.occupation}</span>
                  </div>
                </div>

                {/* Visit Frequency Pill */}
                <div className="px-2.5 py-1 rounded-xl bg-white/5 border border-white/5 text-[10px] text-pink-300 font-medium mb-4 flex items-center justify-between">
                  <span>Visited your profile:</span>
                  <span className="font-bold text-white">{visitor.visitCount} times</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                {isConnected ? (
                  <button
                    onClick={() => navigate('/messages')}
                    className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)] hover:opacity-90 flex items-center justify-center gap-1.5"
                  >
                    <span>Chat Connected</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : isPendingSent ? (
                  <button
                    disabled
                    className="flex-1 py-2 rounded-xl bg-white/10 text-slate-400 text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1.5"
                  >
                    <span>Request Pending</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleSendRequest(visitor)}
                    className="flex-1 py-2 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-bold shadow-[0_0_15px_rgba(255,45,117,0.4)] hover:shadow-[0_0_20px_rgba(255,45,117,0.6)] transition-all flex items-center justify-center gap-1.5"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    <span>Send Request</span>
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
