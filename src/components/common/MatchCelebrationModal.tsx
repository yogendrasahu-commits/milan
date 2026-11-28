// ====================================================================
// MILAN PLATFORM — MUTUAL MATCH CELEBRATION MODAL
// Confetti animation, mutual profile display, compatibility breakdown,
// and direct chat activation.
// ====================================================================

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Profile, Match } from '../../types';
import { Heart, MessageSquare, Sparkles, X } from 'lucide-react';

interface Props {
  currentUser: Profile;
  matchedProfile: Profile | null;
  match: Match | null;
  onClose: () => void;
}

export const MatchCelebrationModal: React.FC<Props> = ({
  currentUser,
  matchedProfile,
  match,
  onClose,
}) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (matchedProfile) {
      // Fire festive burst of confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C92B50', '#801B31', '#D4AF37', '#FF6B6B'],
        });
      } catch (e) {
        // Safe fallback
      }
    }
  }, [matchedProfile]);

  if (!matchedProfile) return null;

  const handleStartChat = () => {
    onClose();
    navigate('/messages');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-burgundy-950 via-darkbg-300 to-slate-950 border border-burgundy-700/50 text-white text-center shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Heading */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>It's a Milan Match!</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-white mt-1">
          You & {matchedProfile.displayName.split(' ')[0]}
        </h2>
        <p className="text-xs text-rose-200/80 mt-1">
          You both expressed interest in each other.
        </p>

        {/* Profile Avatars Connection */}
        <div className="flex items-center justify-center gap-4 my-8 relative">
          {/* User 1 (Me) */}
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-rose-500 shadow-xl">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.displayName}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 border border-slate-700 text-white">
              You
            </span>
          </div>

          {/* Central Heart Connector */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-500 to-coral-500 flex items-center justify-center text-white shadow-lg animate-heartbeat z-10">
            <Heart className="w-6 h-6 fill-white" />
          </div>

          {/* User 2 (Match) */}
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-amber-400 shadow-xl">
              <img
                src={matchedProfile.avatarUrl}
                alt={matchedProfile.displayName}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 border border-slate-700 text-white whitespace-nowrap">
              {matchedProfile.displayName.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* Compatibility highlight */}
        <div className="p-3 rounded-2xl bg-white/5 border border-white/10 mb-6">
          <p className="text-xs text-slate-300">
            <strong className="text-rose-400">{match?.compatibilityScore || 94}% Compatibility</strong> based on shared interests in {matchedProfile.interests.slice(0, 2).join(' & ')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleStartChat}
            className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm bg-gradient-to-r from-rose-600 to-burgundy-700 hover:from-rose-500 hover:to-burgundy-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Say Hello to {matchedProfile.displayName.split(' ')[0]}</span>
          </button>

          <button
            onClick={onClose}
            className="w-full py-3 px-6 rounded-2xl font-semibold text-xs text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            Keep Exploring Profiles
          </button>
        </div>
      </div>
    </div>
  );
};
