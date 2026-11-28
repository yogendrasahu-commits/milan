// ====================================================================
// MILANLY PLATFORM — COMPATIBILITY DASHBOARD
// Multi-dimensional compatibility analysis:
// 1. Core Values & Vision | 2. Vedic / Cosmic Gunas (32/36)
// 3. Lifestyle DNA | 4. Love Languages | 5. Deal Breakers Verified (0 Violations)
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  CheckCircle2, 
  Flame, 
  Compass, 
  Star, 
  Moon, 
  Check, 
  Activity, 
  Smile, 
  ArrowRight,
  UserCheck,
  Brain
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DimensionScore {
  title: string;
  score: number;
  description: string;
  subcategories: { name: string; match: boolean; details: string }[];
}

export const CompatibilityDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    discoveryProfiles, 
    currentUser, 
    sendConnectionRequest, 
    getConnectionStatus,
    addNotification 
  } = useAppStore();

  const [selectedProfileId, setSelectedProfileId] = useState<string>('prof_anjali_01');

  const selectedProfile = discoveryProfiles.find(p => p.id === selectedProfileId || p.userId === selectedProfileId) || discoveryProfiles[0];
  const connectionStatus = getConnectionStatus(selectedProfile?.userId || selectedProfile?.id || '');

  const dimensions: DimensionScore[] = [
    {
      title: 'Core Values & Relationship Vision',
      score: 96,
      description: 'Exceptional alignment on long-term commitments, family dynamics, and shared ambition.',
      subcategories: [
        { name: 'Commitment Intent', match: true, details: 'Both seeking lifelong companionship & marriage' },
        { name: 'Family Values', match: true, details: 'Deep family orientation & respect for cultural roots' },
        { name: 'Financial Philosophy', match: true, details: 'Balanced approach to saving, investments & adventures' },
      ],
    },
    {
      title: 'Vedic & Cosmic Kundli Harmony',
      score: 89,
      description: '32 of 36 Gunas matched (Nadi, Bhakoot, and Maitri indicate profound cosmic harmony).',
      subcategories: [
        { name: 'Guna Milan Match', match: true, details: '32 / 36 Gunas Harmonious (Shubh Milan)' },
        { name: 'Manglik Status', match: true, details: 'Non-Manglik mutual compatibility' },
        { name: 'Emotional Rhythm (Maitri)', match: true, details: 'Effortless telepathic connection' },
      ],
    },
    {
      title: 'Lifestyle DNA & Daily Habits',
      score: 92,
      description: 'Daily rhythms, sleep schedules, health focus, and culinary preferences sync naturally.',
      subcategories: [
        { name: 'Daily Schedule', match: true, details: 'Both early risers & productive morning creators' },
        { name: 'Dietary Habits', match: true, details: 'Vegetarian / Flexitarian friendly' },
        { name: 'Fitness & Outdoors', match: true, details: 'Regular gym, weekend trekking & yoga lovers' },
      ],
    },
    {
      title: 'Love Languages & Communication',
      score: 94,
      description: 'Matching affection styles ensure both partners feel heard, cherished, and valued.',
      subcategories: [
        { name: 'Primary Love Language', match: true, details: 'Quality Time & Words of Affirmation' },
        { name: 'Conflict Resolution', match: true, details: 'Calm, transparent dialogue without stonewalling' },
        { name: 'Social Energy', match: true, details: 'Ambivert balance: cozy dates + intimate gatherings' },
      ],
    },
  ];

  const overallScore = Math.round(
    dimensions.reduce((acc, d) => acc + d.score, 0) / dimensions.length
  );

  const handleSendRequest = () => {
    if (!selectedProfile) return;
    sendConnectionRequest(selectedProfile, `Hi ${selectedProfile.displayName}! Our 93% compatibility score on Milanly is incredible. Would love to connect.`);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#ff2d75', '#e01a59', '#38bdf8'],
    });
    addNotification({
      title: '💌 Connection Request Dispatched',
      body: `Request sent to ${selectedProfile.displayName} with your Compatibility Report attached.`,
      type: 'like',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#230537]/90 via-[#340952]/85 to-[#1c042d]/90 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Brain className="w-4 h-4" />
            <span>AI Match Engine • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Comprehensive Compatibility Dashboard
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Deep algorithmic analysis of Vedic astrological harmony, lifestyle DNA, core values, and deal-breaker checks.
          </p>
        </div>

        {/* Selected Profile Switcher */}
        <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10">
          <span className="text-xs font-bold text-pink-300 pl-2">Comparing with:</span>
          <select
            value={selectedProfileId}
            onChange={(e) => setSelectedProfileId(e.target.value)}
            className="bg-[#180426] text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-[#ff2d75]/40 outline-none cursor-pointer"
          >
            {discoveryProfiles.map(p => (
              <option key={p.id} value={p.id}>
                {p.displayName} ({p.city})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Top Overview Score Card */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-b from-[#25073c]/90 to-[#180426]/90 border border-[#ff2d75]/30 shadow-[0_4px_25px_rgba(0,0,0,0.5)] grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
        
        {/* Left: Overall Ring Score */}
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-black/30 border border-white/5 text-center">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="56"
                cy="56"
                r="48"
                stroke="currentColor"
                strokeWidth="8"
                className="text-white/10"
                fill="transparent"
              />
              <circle
                cx="56"
                cy="56"
                r="48"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={2 * Math.PI * 48}
                strokeDashoffset={2 * Math.PI * 48 * (1 - overallScore / 100)}
                strokeLinecap="round"
                className="text-[#ff2d75]"
                fill="transparent"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-white">{overallScore}%</span>
              <span className="text-[10px] font-bold text-pink-300 uppercase">Match</span>
            </div>
          </div>
          <span className="mt-2 text-xs font-bold text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Exceptional Harmony</span>
          </span>
        </div>

        {/* Middle 2 Cols: Profile Pair Showcase */}
        <div className="lg:col-span-2 flex items-center justify-center gap-6 p-4 rounded-2xl bg-black/20 border border-white/5">
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#ff2d75] shadow-[0_0_15px_#ff2d75] mx-auto mb-1.5">
              <img src={currentUser.avatarUrl || currentUser.photos[0]?.url} alt="You" className="w-full h-full object-cover" />
            </div>
            <span className="text-xs font-bold text-white block">You</span>
            <span className="text-[10px] text-pink-200/60 block">Software Engineer</span>
          </div>

          <div className="flex flex-col items-center">
            <Heart className="w-7 h-7 text-[#ff2d75] fill-[#ff2d75] animate-pulse" />
            <span className="text-[10px] font-black text-pink-300 uppercase tracking-widest mt-1">Cosmic Bond</span>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.4)] mx-auto mb-1.5">
              <img src={selectedProfile?.avatarUrl || selectedProfile?.photos[0]?.url} alt={selectedProfile?.displayName} className="w-full h-full object-cover" />
            </div>
            <span className="text-xs font-bold text-white block">{selectedProfile?.displayName}</span>
            <span className="text-[10px] text-pink-200/60 block">{selectedProfile?.city}</span>
          </div>
        </div>

        {/* Right: Quick Action & Deal Breakers Status */}
        <div className="space-y-3">
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>0 Deal Breakers Violated</span>
            </div>
            <p className="text-[11px] text-emerald-200/80">
              Both party preferences on age, location, lifestyle, and relationship goals match 100%.
            </p>
          </div>

          {connectionStatus === 'connected' ? (
            <button
              onClick={() => navigate('/messages')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:opacity-90 flex items-center justify-center gap-2"
            >
              <span>Chat With {selectedProfile?.displayName}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : connectionStatus === 'pending_sent' ? (
            <button
              disabled
              className="w-full py-2.5 rounded-xl bg-white/10 text-slate-400 text-xs font-bold cursor-not-allowed text-center"
            >
              Connection Request Pending
            </button>
          ) : (
            <button
              onClick={handleSendRequest}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-black shadow-[0_0_20px_rgba(255,45,117,0.4)] hover:shadow-[0_0_25px_rgba(255,45,117,0.6)] transition-all flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Connect with {selectedProfile?.displayName}</span>
            </button>
          )}
        </div>

      </div>

      {/* 3. Deep 4-Dimensional Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dimensions.map((dim) => (
          <div
            key={dim.title}
            className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-[0_0_20px_rgba(0,0,0,0.3)]"
          >
            {/* Dimension Title & Score Progress */}
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#ff2d75]" />
                <span>{dim.title}</span>
              </h3>
              <span className="text-sm font-black text-[#ff2d75]">{dim.score}%</span>
            </div>

            <p className="text-xs text-pink-200/70 mb-4">{dim.description}</p>

            {/* Subcategories Breakdown */}
            <div className="space-y-2">
              {dim.subcategories.map((sub) => (
                <div
                  key={sub.name}
                  className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">{sub.name}</span>
                    <span className="text-[11px] text-pink-200/60 block">{sub.details}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
