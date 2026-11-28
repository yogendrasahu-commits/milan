// ====================================================================
// MILANLY PLATFORM — DAILY MATCHES
// Handpicked daily matches refreshed every midnight.
// Features: Match reason, Vedic compatibility, conversation starters,
// and connection request workflow (100% Free Forever).
// ====================================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Sparkles, 
  Heart, 
  MapPin, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  MessageCircle,
  Lightbulb,
  ShieldCheck,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QuestionOfTheDayCard } from '../../components/common/QuestionOfTheDayCard';

interface DailyMatchProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  profession: string;
  matchScore: number;
  photoUrl: string;
  matchReason: string;
  icebreaker: string;
  interests: string[];
}

const DAILY_PICKS: DailyMatchProfile[] = [
  {
    id: 'prof_anjali_01',
    name: 'Anjali Sharma',
    age: 26,
    city: 'Delhi NCR',
    profession: 'Software Engineer',
    matchScore: 98,
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
    matchReason: 'Shares your passion for engineering, indie rock music, weekend mountain hiking, and serious relationship intentions.',
    icebreaker: 'What was the last book or podcast that completely changed how you see the world?',
    interests: ['Travel', 'Music', 'Fitness', 'Books', 'Coding'],
  },
  {
    id: 'prof_rohan_01',
    name: 'Rohan Mehta',
    age: 28,
    city: 'Mumbai',
    profession: 'Investment Banker',
    matchScore: 94,
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
    matchReason: 'Vedic Kundli 32/36 harmony. Both seek family-oriented marriage, mutual growth, and passion for culinary adventures.',
    icebreaker: 'Are you a street food explorer in Mumbai or cozy fine-dining connoisseur?',
    interests: ['Finance', 'Marathon', 'Italian Food', 'Architecture'],
  },
  {
    id: 'prof_sneha_01',
    name: 'Sneha Kapoor',
    age: 27,
    city: 'Gurgaon',
    profession: 'Product Designer',
    matchScore: 91,
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80',
    matchReason: 'Aligned aesthetic taste, high emotional quotient, and shared love for contemporary art and morning yoga.',
    icebreaker: 'If you had a weekend with zero plans and unlimited budget, where would we head?',
    interests: ['Design', 'Yoga', 'Art Galleries', 'Coffee Tasting'],
  },
];

export const DailyMatchesPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    sendConnectionRequest, 
    discoveryProfiles, 
    getConnectionStatus,
    addNotification 
  } = useAppStore();

  const handleSendRequest = (profile: DailyMatchProfile) => {
    const target = discoveryProfiles.find(p => p.id === profile.id || p.userId === profile.id || p.displayName === profile.name) || {
      id: profile.id,
      userId: profile.id,
      displayName: profile.name,
      age: profile.age,
      city: profile.city,
      occupation: profile.profession,
      avatarUrl: profile.photoUrl,
      photos: [{ id: `photo_${profile.id}`, url: profile.photoUrl, isPrimary: true, order: 1 }],
      verifiedBadges: { email: true, phone: true, selfie: true, govtId: true },
      relationshipModes: { dating: true, serious: true, matrimony: true, currentActive: 'dating' },
      compatibilityScore: profile.matchScore,
    } as any;

    sendConnectionRequest(target, `Hi ${profile.name}! You were my top Milanly Daily Match today with a ${profile.matchScore}% score. Would love to connect.`);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#ff2d75', '#ec4899', '#38bdf8'],
    });
    addNotification({
      title: '💌 Daily Match Request Sent',
      body: `Connection request delivered to ${profile.name}.`,
      type: 'like',
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#220636]/90 via-[#320a4e]/85 to-[#1a042a]/90 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Curated Daily • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Today's Handpicked Matches
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Our AI matchmaker refreshed your 3 highest-compatibility recommendations at midnight.
          </p>
        </div>

        {/* Refresh Timer */}
        <div className="px-4 py-2.5 rounded-2xl bg-black/40 border border-white/10 flex items-center gap-2.5 self-start md:self-auto">
          <Clock className="w-4 h-4 text-pink-300" />
          <div>
            <span className="text-[10px] text-pink-300 uppercase font-bold tracking-wider block">Refreshes In</span>
            <span className="text-xs font-black text-white">07h 42m 18s</span>
          </div>
        </div>
      </div>

      {/* 1.5. Interactive Question of the Day */}
      <div className="mb-6">
        <QuestionOfTheDayCard />
      </div>

      {/* 2. Daily Matches Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DAILY_PICKS.map((pick, idx) => {
          const status = getConnectionStatus(pick.id);
          const isPending = status === 'pending_sent';
          const isConnected = status === 'connected';

          return (
            <div
              key={pick.id}
              className="group rounded-3xl overflow-hidden bg-gradient-to-b from-[#25073c]/90 to-[#180426]/90 border border-[#ff2d75]/25 hover:border-[#ff2d75]/60 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    src={pick.photoUrl}
                    alt={pick.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#180426] via-transparent to-black/30" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-black text-white flex items-center gap-1.5">
                    <span>Rank #{idx + 1}</span>
                  </div>

                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#ff2d75] shadow-[0_0_15px_#ff2d75] text-[10px] font-black text-white flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{pick.matchScore}% Match</span>
                  </div>

                  {/* Name on Photo */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                      <span>{pick.name}, {pick.age}</span>
                      <CheckCircle2 className="w-4 h-4 text-sky-400 fill-sky-400" />
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-pink-200/80 mt-0.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#ff2d75]" />
                        {pick.city}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3 text-[#ff2d75]" />
                        {pick.profession}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-4 space-y-3">
                  {/* Match Reason Callout */}
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-pink-300 mb-1">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
                      <span>Why Milanly Matched You</span>
                    </div>
                    <p className="text-[11px] text-pink-100/70 leading-relaxed">
                      {pick.matchReason}
                    </p>
                  </div>

                  {/* Icebreaker Starter */}
                  <div className="p-3 rounded-2xl bg-[#ff2d75]/10 border border-[#ff2d75]/20">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff2d75] block mb-0.5">
                      Recommended Icebreaker
                    </span>
                    <p className="text-[11px] text-white italic">
                      "{pick.icebreaker}"
                    </p>
                  </div>

                  {/* Interests Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pick.interests.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[10px] text-pink-200/80 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 pt-0">
                {isConnected ? (
                  <button
                    onClick={() => navigate('/messages')}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)] hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open Conversation</span>
                  </button>
                ) : isPending ? (
                  <button
                    disabled
                    className="w-full py-2.5 rounded-xl bg-white/10 text-slate-400 text-xs font-bold cursor-not-allowed text-center"
                  >
                    Connection Request Pending
                  </button>
                ) : (
                  <button
                    onClick={() => handleSendRequest(pick)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-black shadow-[0_0_15px_rgba(255,45,117,0.4)] hover:shadow-[0_0_20px_rgba(255,45,117,0.6)] transition-all flex items-center justify-center gap-2"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Send Connection Request</span>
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
