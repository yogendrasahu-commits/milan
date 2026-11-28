// ====================================================================
// MILAN PLATFORM — IN-CHAT MINI GAME MESSAGE CARD
// Interactive game card embedded in chat messages with live choices,
// lie reveal, celebration confetti, and side-by-side agreement badges.
// ====================================================================

import React from 'react';
import confetti from 'canvas-confetti';
import { MiniGameSession, Profile } from '../../types';
import { 
  Gamepad2, 
  Sparkles, 
  CheckCircle2, 
  HelpCircle, 
  Trophy,
  AlertCircle
} from 'lucide-react';

interface Props {
  gameData: MiniGameSession;
  messageId: string;
  conversationId: string;
  currentUser: Profile;
  partner: Profile;
  onAnswer: (optionId: string) => void;
}

export const MiniGameMessageCard: React.FC<Props> = ({
  gameData,
  currentUser,
  partner,
  onAnswer,
}) => {
  const mySelection = gameData.selectedOptionByUserId?.[currentUser.userId];
  const partnerSelection = gameData.selectedOptionByUserId?.[partner.userId];
  const hasAnswered = Boolean(mySelection);

  const handlePickOption = (optionId: string) => {
    if (hasAnswered && gameData.isRevealed) return;

    onAnswer(optionId);

    const chosen = gameData.options.find((o) => o.id === optionId);
    if (chosen?.isLie || gameData.gameType === 'would_you_rather') {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#E15B7E', '#A855F7', '#F59E0B', '#10B981'],
      });
    }
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-purple-950/60 border border-purple-500/30 p-4 text-white shadow-xl animate-in zoom-in-95 duration-200">
      
      {/* Header Badge */}
      <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-purple-600 to-rose-600 text-white shadow-xs">
            <Gamepad2 className="w-3.5 h-3.5" />
          </div>
          <span className="text-[11px] font-black uppercase tracking-wider text-rose-300">
            {gameData.title}
          </span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-bold border border-white/10">
          {gameData.gameType === 'would_you_rather' ? 'Vibe Check' : 'Lie Hunter'}
        </span>
      </div>

      {/* Prompt Question */}
      <p className="text-xs font-bold text-slate-100 my-3 leading-relaxed">
        {gameData.prompt}
      </p>

      {/* Interactive Options */}
      <div className="space-y-2">
        {gameData.options.map((option, idx) => {
          const isSelectedByMe = mySelection === option.id;
          const isSelectedByPartner = partnerSelection === option.id;
          const isLie = option.isLie;

          return (
            <button
              key={option.id}
              onClick={() => handlePickOption(option.id)}
              disabled={hasAnswered && gameData.isRevealed}
              className={`w-full text-left p-3 rounded-xl text-xs font-medium transition-all flex items-start justify-between gap-2.5 ${
                gameData.isRevealed && isLie
                  ? 'bg-rose-950/80 border-2 border-rose-500 text-rose-200 shadow-lg shadow-rose-950/50'
                  : isSelectedByMe
                  ? 'bg-purple-600/40 border-2 border-purple-400 text-white shadow-md'
                  : 'bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200'
              }`}
            >
              <div className="flex items-start gap-2">
                <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-white/10 text-slate-400 shrink-0">
                  {idx + 1}
                </span>
                <span className="leading-snug">{option.text}</span>
              </div>

              {/* Status Tags */}
              <div className="flex flex-col items-end gap-1 shrink-0">
                {gameData.isRevealed && isLie && (
                  <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-600 text-white flex items-center gap-1 shadow-xs animate-bounce">
                    <AlertCircle className="w-2.5 h-2.5" />
                    <span>THE LIE! 🚨</span>
                  </span>
                )}
                {isSelectedByMe && (
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-purple-500/30 text-purple-200 border border-purple-400/40">
                    Your Pick ✨
                  </span>
                )}
                {isSelectedByPartner && (
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-rose-500/30 text-rose-200 border border-rose-400/40">
                    {partner.displayName.split(' ')[0]}'s Pick
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Result Footer if revealed */}
      {gameData.resultMessage && (
        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-amber-300 font-bold">
          <div className="flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{gameData.resultMessage}</span>
          </div>
          <span className="text-[10px] text-slate-400 font-normal">Game completed</span>
        </div>
      )}
    </div>
  );
};
