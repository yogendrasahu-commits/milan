// ====================================================================
// MILANLY V4.0 — WEEKLY MATCH SUMMARY MODAL (Section 7)
// Meaningful connection metrics, profile velocity, and tailored weekend matches
// ====================================================================

import React from 'react';
import { 
  Award, 
  X, 
  TrendingUp, 
  Heart, 
  MessageCircle, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useNavigate } from 'react-router-dom';

interface WeeklyMatchSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WeeklyMatchSummaryModal: React.FC<WeeklyMatchSummaryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const { registeredUsers } = useAppStore();

  if (!isOpen) return null;

  const topMatches = registeredUsers.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl rounded-3xl bg-[#26113d] border border-[#d81783]/40 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] space-y-6 text-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#d81783] to-[#ad1457] flex items-center justify-center text-white shadow-[0_0_15px_rgba(216,23,131,0.6)]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white tracking-tight">Your Weekly Match Summary</h3>
              <p className="text-xs text-slate-300">Week of Nov 12 - Nov 19, 2026 • Curated for You</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Growth & Quality Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Profile Views</span>
              <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5" /> +48%
              </span>
            </div>
            <p className="text-2xl font-black text-white">142</p>
            <p className="text-[10px] text-slate-400">Verified members viewed you</p>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Mutual Matches</span>
              <span className="text-[#ff6699] font-bold">94% Accepted</span>
            </div>
            <p className="text-2xl font-black text-[#ff6699]">4</p>
            <p className="text-[10px] text-slate-400">New mutual connections</p>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Quality Chats</span>
              <span className="text-violet-400 font-bold">High Intent</span>
            </div>
            <p className="text-2xl font-black text-violet-300">12</p>
            <p className="text-[10px] text-slate-400">&gt; 5 meaningful exchanges</p>
          </div>
        </div>

        {/* Top 3 Curated Weekend Matches */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#d81783]" /> Recommended Weekend Matches
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {topMatches.map((match) => (
              <div
                key={match.id}
                onClick={() => {
                  onClose();
                  navigate(`/profile/${match.id}`);
                }}
                className="p-3.5 rounded-2xl bg-black/40 border border-white/10 hover:border-[#d81783]/50 transition-all cursor-pointer group space-y-2 text-center"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-[#d81783] group-hover:scale-105 transition-transform">
                  <img src={match.avatarUrl} alt={match.displayName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-xs group-hover:text-pink-300 transition-colors">
                    {match.displayName}, {match.age}
                  </h5>
                  <p className="text-[10px] text-slate-400 truncate">{match.city} • {match.occupation}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#d81783]/20 text-[#ff6699] text-[9px] font-bold">
                    {match.cosmicMatchPercent || 94}% Compatibility
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Relationship Health & Safety Tip */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-950/40 to-pink-950/40 border border-[#d81783]/30 flex items-start gap-3 text-xs">
          <Calendar className="w-5 h-5 text-[#d81783] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <h5 className="font-bold text-white">Weekend Connection Tip</h5>
            <p className="text-slate-300 leading-relaxed">
              Plan virtual or daytime coffee meetups centered around a shared activity (such as an art exhibition or weekend walk) rather than interrogation-style dinners. Authentic shared laughter creates the deepest bonds!
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/discover');
            }}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_15px_rgba(216,23,131,0.5)] transition-all flex items-center justify-center gap-2"
          >
            <span>Explore All Matches Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
