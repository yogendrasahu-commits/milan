// ====================================================================
// MILANLY PLATFORM — PROFILE STRENGTH & COMPLETION METER
// Implements Section 15: User Experience & Profile Completion Suggestions
// Dynamic calculation with actionable milestones to reach 100%
// ====================================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { CheckCircle2, Circle, Sparkles, ArrowRight, Camera, Mic, Heart, ShieldCheck } from 'lucide-react';

interface CompletionMilestone {
  id: string;
  title: string;
  points: number;
  isComplete: boolean;
  actionRoute: string;
  icon: React.ReactNode;
}

export const ProfileStrengthMeter: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAppStore();

  const milestones: CompletionMilestone[] = [
    {
      id: 'photos',
      title: 'Add at least 3 high-quality photos',
      points: 25,
      isComplete: (currentUser.photos?.length || 0) >= 3,
      actionRoute: '/profile',
      icon: <Camera className="w-3.5 h-3.5 text-sky-400" />,
    },
    {
      id: 'voice',
      title: 'Record a 15-second Voice Introduction',
      points: 20,
      isComplete: Boolean(currentUser.voiceBioUrl),
      actionRoute: '/profile',
      icon: <Mic className="w-3.5 h-3.5 text-[#ff2d75]" />,
    },
    {
      id: 'verification',
      title: 'Verify Govt ID & Biometric Selfie',
      points: 20,
      isComplete: Boolean(currentUser.verifiedBadges?.govtId),
      actionRoute: '/verification',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />,
    },
    {
      id: 'lifestyle',
      title: 'Select your 3D Lifestyle & Vibe DNA',
      points: 15,
      isComplete: (currentUser.lifestyleDNA?.length || 0) >= 3,
      actionRoute: '/profile',
      icon: <Heart className="w-3.5 h-3.5 text-purple-400" />,
    },
    {
      id: 'values',
      title: 'Declare Relationship Goals & Intentions',
      points: 20,
      isComplete: Boolean(currentUser.relationshipValues?.length || currentUser.seriousGoals?.length),
      actionRoute: '/profile',
      icon: <Sparkles className="w-3.5 h-3.5 text-amber-300" />,
    },
  ];

  const currentScore = milestones.reduce((sum, m) => sum + (m.isComplete ? m.points : 0), 0);
  const nextIncomplete = milestones.find((m) => !m.isComplete);

  return (
    <div className="p-4 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/30 shadow-lg text-white">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#ff2d75]" />
          <h3 className="text-xs font-black uppercase tracking-wider text-pink-200">
            Profile Strength
          </h3>
        </div>
        <span className="text-sm font-black text-[#ff2d75]">{currentScore}% Complete</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-to-r from-[#ff2d75] via-[#ff6699] to-emerald-400 rounded-full transition-all duration-700 shadow-[0_0_12px_#ff2d75]"
          style={{ width: `${currentScore}%` }}
        />
      </div>

      {/* Actionable Next Step Callout */}
      {nextIncomplete ? (
        <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 border border-white/5 text-xs mb-3">
          <div className="flex items-center gap-2">
            {nextIncomplete.icon}
            <div>
              <span className="text-[10px] text-pink-300 font-bold uppercase block">Recommended Next Step</span>
              <span className="text-xs font-medium text-white">{nextIncomplete.title}</span>
            </div>
          </div>
          <button
            onClick={() => navigate(nextIncomplete.actionRoute)}
            className="px-3 py-1 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-[11px] font-bold shadow-xs flex items-center gap-1 hover:opacity-90"
          >
            <span>Complete</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div className="p-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold text-center mb-3">
          🎉 Exceptional! Your profile is 100% complete and verified.
        </div>
      )}

      {/* Checklist items */}
      <div className="space-y-1.5 text-[11px]">
        {milestones.map((m) => (
          <div key={m.id} className="flex items-center justify-between py-0.5">
            <div className="flex items-center gap-2 text-slate-300">
              {m.isComplete ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Circle className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              )}
              <span className={m.isComplete ? 'text-slate-400 line-through' : 'text-slate-200'}>
                {m.title}
              </span>
            </div>
            <span className="text-[10px] text-pink-400/80 font-mono">+{m.points}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
