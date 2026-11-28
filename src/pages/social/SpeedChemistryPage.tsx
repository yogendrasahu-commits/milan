// ====================================================================
// MILAN PLATFORM — 7-MINUTE NIGHT SPEED CHEMISTRY
// Live blind speed-dating with progressive photo unblurring,
// 3 progressive chemistry rounds, real-time chemistry gauge & match creation.
// ====================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { MOCK_PROFILES, MOCK_CHEMISTRY_QUESTIONS } from '../../data/mockData';
import { Profile, ChemistryQuestion } from '../../types';
import confetti from 'canvas-confetti';
import { 
  Flame, 
  Sparkles, 
  Clock, 
  Heart, 
  CheckCircle2, 
  ShieldCheck, 
  MessageCircle, 
  X, 
  RefreshCw, 
  Zap, 
  ArrowRight,
  Radio
} from 'lucide-react';

export const SpeedChemistryPage: React.FC = () => {
  const navigate = useNavigate();
  const { createMutualMatch, setActiveConversationId, addNotification } = useAppStore();

  const partner: Profile = MOCK_PROFILES[0]; // Ananya Roy
  const [sessionState, setSessionState] = useState<'searching' | 'active' | 'completed'>('searching');
  const [secondsRemaining, setSecondsRemaining] = useState(420); // 7 minutes
  const [currentRound, setCurrentRound] = useState<1 | 2 | 3>(1);
  const [userAnswers, setUserAnswers] = useState<Record<string, 'A' | 'B'>>({});
  const [partnerAnswers, setPartnerAnswers] = useState<Record<string, 'A' | 'B'>>({});
  const [chemistryScore, setChemistryScore] = useState(50);
  const [unblurPercent, setUnblurPercent] = useState(0); // 0% unblur = 100% blurred; 100% = clear

  // Simulated radar search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSessionState('active');
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // 7-minute countdown
  useEffect(() => {
    let interval: any;
    if (sessionState === 'active') {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setSessionState('completed');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sessionState]);

  // Format mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const roundQuestions = MOCK_CHEMISTRY_QUESTIONS.filter((q) => q.round === currentRound);
  const activeQuestion: ChemistryQuestion = roundQuestions[0] || MOCK_CHEMISTRY_QUESTIONS[0];

  const handleSelectAnswer = (option: 'A' | 'B') => {
    const nextAnswers = { ...userAnswers, [activeQuestion.id]: option };
    setUserAnswers(nextAnswers);

    // Partner simulated pick (75% mutual agreement)
    const partnerPick = Math.random() > 0.25 ? option : option === 'A' ? 'B' : 'A';
    setPartnerAnswers((prev) => ({ ...prev, [activeQuestion.id]: partnerPick }));

    // Increment chemistry score and unblur photo
    const scoreBoost = partnerPick === option ? 15 : 8;
    setChemistryScore((prev) => Math.min(98, prev + scoreBoost));
    setUnblurPercent((prev) => Math.min(100, prev + 35));

    if (currentRound < 3) {
      setTimeout(() => {
        setCurrentRound((prev) => (prev + 1) as any);
      }, 800);
    } else {
      setTimeout(() => {
        setUnblurPercent(100);
        setSessionState('completed');
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch {}
      }, 1000);
    }
  };

  const handleMatchAndChat = () => {
    createMutualMatch(partner);
    addNotification({
      title: '💖 Mutual Chemistry Match!',
      body: `You scored ${chemistryScore}% chemistry with ${partner.displayName}! Start chatting now.`,
      type: 'match',
    });
    navigate('/messages');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-950 via-burgundy-950/80 to-darkbg-400 text-white flex flex-col items-center justify-between p-4 sm:p-6 overflow-hidden">
      
      {/* Top Banner & Timer Header */}
      <div className="w-full max-w-xl flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-xl">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-gradient-to-tr from-rose-500 to-coral-500 text-white shadow-md animate-pulse">
            <Flame className="w-4 h-4" />
          </span>
          <div>
            <h1 className="text-sm font-bold leading-tight">
              7-Minute Night Speed Chemistry
            </h1>
            <span className="text-[10px] text-rose-300 flex items-center gap-1">
              <Radio className="w-3 h-3 text-emerald-400 animate-ping" />
              <span>184 singles live in Delhi NCR</span>
            </span>
          </div>
        </div>

        {/* 7-Min Countdown Clock */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/90 border border-rose-500/30 text-rose-300 font-mono font-bold text-sm shadow-inner">
          <Clock className="w-4 h-4 text-rose-400" />
          <span>{formatTime(secondsRemaining)}</span>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative w-full max-w-xl my-auto flex flex-col items-center py-4">
        
        {/* Searching Radar State */}
        {sessionState === 'searching' && (
          <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
            <div className="relative w-24 h-24 rounded-full border-2 border-rose-500/40 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-rose-400 animate-spin" />
              <span className="absolute -inset-4 rounded-full border border-rose-500/20 animate-ping" />
              <span className="absolute -inset-8 rounded-full border border-rose-500/10" />
            </div>
            <h3 className="text-lg font-bold">Matching You for Night Chemistry...</h3>
            <p className="text-xs text-slate-400 max-w-xs">
              Filtering for verified singles in Gurugram & Delhi NCR matching your lifestyle and interests.
            </p>
          </div>
        )}

        {/* Active 7-Minute Chemistry Session */}
        {(sessionState === 'active' || sessionState === 'completed') && (
          <div className="w-full flex flex-col items-center space-y-5">
            
            {/* Mystery Blind Avatar with Progressive Unblur */}
            <div className="relative flex flex-col items-center card-3d">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border-3 border-white/20 shadow-2xl ring-4 ring-rose-500/30">
                <img
                  src={partner.avatarUrl}
                  alt="Mystery Connection"
                  style={{
                    filter: `blur(${Math.max(0, (100 - unblurPercent) * 0.28)}px)`,
                    transform: unblurPercent >= 100 ? 'scale(1)' : 'scale(1.15)',
                    transition: 'filter 0.6s ease-out, transform 0.6s ease-out',
                  }}
                  className="w-full h-full object-cover"
                />

                {/* Blind Mask Overlay indicator */}
                {unblurPercent < 100 && (
                  <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center p-2 text-center">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 shadow-md">
                      {100 - unblurPercent}% Masked
                    </span>
                  </div>
                )}
              </div>

              {/* Identity & Locality Badge */}
              <div className="mt-3 text-center">
                <h3 className="text-lg font-bold flex items-center justify-center gap-1.5">
                  <span>{unblurPercent >= 100 ? partner.displayName : 'Mystery Member'}</span>
                  {unblurPercent >= 100 && partner.verifiedBadges?.govtId && (
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                  )}
                </h3>
                <span className="text-xs text-slate-300">
                  {partner.age} yrs • {partner.localityArea || partner.city}
                </span>
              </div>
            </div>

            {/* Live Chemistry Gauge */}
            <div className="w-full max-w-sm px-4">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="flex items-center gap-1 text-rose-300">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>Mutual Chemistry Gauge</span>
                </span>
                <span className="font-mono text-emerald-400 text-sm">{chemistryScore}%</span>
              </div>
              <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/10 p-0.5">
                <div
                  style={{ width: `${chemistryScore}%`, transition: 'width 0.5s ease-out' }}
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-coral-400 to-emerald-400 shadow-md"
                />
              </div>
            </div>

            {/* Round Indicator Pills */}
            <div className="flex items-center gap-2 text-xs font-bold">
              {[
                { round: 1, label: 'Round 1: Vibe Check' },
                { round: 2, label: 'Round 2: Deep Dilemma' },
                { round: 3, label: 'Round 3: Green Flag' },
              ].map((r) => (
                <span
                  key={r.round}
                  className={`px-3 py-1 rounded-xl text-[10px] transition-all ${
                    currentRound === r.round
                      ? 'bg-rose-600 text-white shadow-md scale-105'
                      : currentRound > r.round
                      ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-700/50'
                      : 'bg-slate-900/60 text-slate-500'
                  }`}
                >
                  {r.label}
                </span>
              ))}
            </div>

            {/* Active Question & Two Choice Cards */}
            {sessionState === 'active' && (
              <div className="w-full max-w-md p-5 rounded-3xl bg-slate-900/90 border border-white/10 backdrop-blur-xl shadow-2xl text-center space-y-4 animate-in fade-in zoom-in-95">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                  Select your choice to unblur photo
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {activeQuestion.prompt}
                </h4>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => handleSelectAnswer('A')}
                    className="p-4 rounded-2xl bg-slate-800/80 hover:bg-rose-900/40 border border-slate-700 hover:border-rose-500/60 text-left transition-all hover:scale-102 active:scale-95 flex flex-col justify-between group shadow-lg"
                  >
                    <span className="text-2xl mb-2">{activeQuestion.optionA.emoji}</span>
                    <span className="text-xs font-bold text-white group-hover:text-rose-200">
                      {activeQuestion.optionA.text}
                    </span>
                  </button>

                  <button
                    onClick={() => handleSelectAnswer('B')}
                    className="p-4 rounded-2xl bg-slate-800/80 hover:bg-rose-900/40 border border-slate-700 hover:border-rose-500/60 text-left transition-all hover:scale-102 active:scale-95 flex flex-col justify-between group shadow-lg"
                  >
                    <span className="text-2xl mb-2">{activeQuestion.optionB.emoji}</span>
                    <span className="text-xs font-bold text-white group-hover:text-rose-200">
                      {activeQuestion.optionB.text}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Completed Reveal State */}
            {sessionState === 'completed' && (
              <div className="w-full max-w-md p-6 rounded-3xl bg-gradient-to-b from-rose-950/80 to-slate-900 border border-rose-500/40 backdrop-blur-xl shadow-2xl text-center space-y-4 animate-in zoom-in-90 duration-300">
                <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-400 mb-1">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">100% Unmasked & Match Ready!</h3>
                <p className="text-xs text-rose-100/80 leading-relaxed">
                  You and <strong>{partner.displayName}</strong> achieved a sensational{' '}
                  <strong className="text-emerald-400">{chemistryScore}% Chemistry Score</strong> across all 3 rounds!
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handleMatchAndChat}
                    className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-burgundy-700 hover:from-rose-500 hover:to-burgundy-600 text-white font-bold text-xs shadow-xl hover:scale-102 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Match & Start Chatting</span>
                  </button>

                  <button
                    onClick={() => navigate('/discover')}
                    className="py-3.5 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
                  >
                    Explore Discover
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="text-center text-[10px] text-slate-400 max-w-md pb-safe">
        <span>7-Minute Speed Chemistry runs every evening 8:00 PM – 11:00 PM. No photos are revealed without mutual question participation.</span>
      </div>
    </div>
  );
};
