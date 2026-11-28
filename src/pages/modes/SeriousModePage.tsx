// ====================================================================
// MILAN PLATFORM — MODE B: SERIOUS RELATIONSHIP MODE
// Personality alignment, deep compatibility insights, future goals,
// core values breakdown, and intentional relationship matchmaking.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Profile } from '../../types';
import { AIService, CompatibilityAnalysis } from '../../services/aiService';
import { ProfileDetailsModal } from '../../components/discovery/ProfileDetailsModal';
import { 
  Sparkles, 
  Heart, 
  CheckCircle2, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  ShieldCheck, 
  MessageSquare, 
  HelpCircle, 
  Layers, 
  Star 
} from 'lucide-react';

export const SeriousModePage: React.FC = () => {
  const { discoveryProfiles, currentUser, createMutualMatch } = useAppStore();
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [activeAnalysis, setActiveAnalysis] = useState<{ profile: Profile; analysis: CompatibilityAnalysis } | null>(null);

  const eligibleProfiles = discoveryProfiles.filter(
    (p) => p.userId !== currentUser.userId && p.relationshipModes?.serious
  );

  const handleOpenAnalysis = (profile: Profile) => {
    const analysis = AIService.calculateCompatibility(currentUser, profile);
    setActiveAnalysis({ profile, analysis });
  };

  const handleConnect = (profile: Profile) => {
    createMutualMatch(profile, 'serious');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Mode Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-burgundy-950 via-darkbg-200 to-purple-950 text-white mb-8 border border-purple-900/30 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Meaningful & Long-Term Connections</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight">
              Compatibility-First Matching
            </h1>
            <p className="text-xs text-purple-200/80 mt-1 max-w-xl">
              We score profiles across 4 core dimensions: Core Values, Lifestyle Habits, Mutual Ambition, and Communication Style.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center shrink-0">
            <span className="block text-2xl font-black text-amber-300">92%</span>
            <span className="text-[10px] uppercase font-bold text-slate-300">Avg. Harmony Score</span>
          </div>
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eligibleProfiles.map((profile) => {
          const comp = AIService.calculateCompatibility(currentUser, profile);

          return (
            <div
              key={profile.id}
              className="rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 overflow-hidden shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Image & Compatibility Badge */}
                <div className="relative h-64 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={profile.photos[0]?.url || profile.avatarUrl}
                    alt={profile.displayName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Harmony Score Pill */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-purple-900/90 text-white border border-purple-400/40 backdrop-blur-md shadow-md flex items-center gap-1.5 text-xs font-black">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>{comp.overallScore}% Compatible</span>
                  </div>

                  {profile.verifiedBadges?.govtId && (
                    <div className="absolute top-4 right-4 p-1.5 rounded-full bg-blue-500 text-white shadow-md">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  )}

                  {/* Name & Basic Line */}
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h3 className="text-xl font-serif font-black tracking-tight">
                      {profile.displayName}, {profile.age}
                    </h3>
                    <p className="text-xs text-slate-200 truncate mt-0.5">
                      {profile.occupation} • {profile.city}
                    </p>
                  </div>
                </div>

                {/* Compatibility Dimension Bars */}
                <div className="p-5 space-y-4">
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Compatibility Alignment
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-xl bg-slate-50 dark:bg-darkbg-100">
                        <span className="text-[10px] text-slate-400 block">Values</span>
                        <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                          <span>{comp.breakdown.values}%</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        </div>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-50 dark:bg-darkbg-100">
                        <span className="text-[10px] text-slate-400 block">Lifestyle</span>
                        <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                          <span>{comp.breakdown.lifestyle}%</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Serious Intentions & Goals */}
                  {profile.seriousGoals && profile.seriousGoals.length > 0 && (
                    <div className="p-3 rounded-2xl bg-purple-50/60 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/30">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 block mb-1">
                        Relationship Vision
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2 italic">
                        "{profile.seriousGoals[0]}"
                      </p>
                    </div>
                  )}

                  {/* Personality Snippet */}
                  {profile.personalityAnswers && profile.personalityAnswers.length > 0 && (
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-bold text-slate-900 dark:text-white block text-[11px]">
                        {profile.personalityAnswers[0].question}
                      </span>
                      <p className="mt-0.5 text-slate-500 dark:text-slate-400 line-clamp-2">
                        {profile.personalityAnswers[0].answer}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-slate-50 dark:bg-darkbg-100 border-t border-slate-100 dark:border-darkbg-200 flex items-center gap-2">
                <button
                  onClick={() => handleOpenAnalysis(profile)}
                  className="flex-1 py-2.5 px-3 rounded-xl border border-purple-200 dark:border-purple-900 text-purple-700 dark:text-purple-300 text-xs font-bold hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Deep Insights</span>
                </button>

                <button
                  onClick={() => handleConnect(profile)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-700 to-burgundy-800 text-white text-xs font-bold shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                >
                  <Heart className="w-3.5 h-3.5 fill-white" />
                  <span>Connect</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep Compatibility Analysis Modal */}
      {activeAnalysis && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white dark:bg-darkbg-200 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-darkbg-100 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-darkbg-100">
              <div className="flex items-center gap-3">
                <img
                  src={activeAnalysis.profile.avatarUrl}
                  alt={activeAnalysis.profile.displayName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-purple-500"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Compatibility with {activeAnalysis.profile.displayName}
                  </h3>
                  <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold">
                    Overall Score: {activeAnalysis.analysis.overallScore}%
                  </span>
                </div>
              </div>
              <button
                onClick={() => setActiveAnalysis(null)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 my-6 text-xs">
              <div>
                <h4 className="font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Key Strengths
                </h4>
                <div className="space-y-2">
                  {activeAnalysis.analysis.keyStrengths.map((str, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{str}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold uppercase tracking-wider text-slate-400 mb-2">
                  AI Icebreaker Starters
                </h4>
                <div className="space-y-2">
                  {activeAnalysis.analysis.conversationStarters.map((starter, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/40 text-purple-900 dark:text-purple-200 italic"
                    >
                      "{starter}"
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-darkbg-100 flex gap-3">
              <button
                onClick={() => setActiveAnalysis(null)}
                className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-darkbg-100 font-bold text-xs text-slate-600 dark:text-slate-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleConnect(activeAnalysis.profile);
                  setActiveAnalysis(null);
                }}
                className="flex-1 py-3 rounded-xl bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs shadow-md"
              >
                Send Meaningful Connect
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Details Modal */}
      <ProfileDetailsModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
        onLike={() => selectedProfile && handleConnect(selectedProfile)}
        onPass={() => setSelectedProfile(null)}
        onSuperLike={() => selectedProfile && handleConnect(selectedProfile)}
      />
    </div>
  );
};
