// ====================================================================
// MILAN PLATFORM — IN-CHAT MINI GAME LAUNCH MODAL
// Lets users pick and launch "Would You Rather" or "2 Truths & 1 Lie".
// ====================================================================

import React, { useState } from 'react';
import { MiniGameSession, MiniGameType, Profile } from '../../types';
import { MiniGameService } from '../../services/miniGameService';
import { 
  Gamepad2, 
  HelpCircle, 
  Eye, 
  Sparkles, 
  X, 
  ArrowRight,
  Flame
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  partner: Profile;
  currentUser: Profile;
  onLaunchGame: (gameSession: MiniGameSession) => void;
}

export const InChatMiniGameModal: React.FC<Props> = ({
  isOpen,
  onClose,
  partner,
  currentUser,
  onLaunchGame,
}) => {
  const [selectedType, setSelectedType] = useState<MiniGameType>('would_you_rather');
  const [variationIndex, setVariationIndex] = useState(0);

  if (!isOpen) return null;

  const handleLaunch = () => {
    let session: MiniGameSession;
    if (selectedType === 'would_you_rather') {
      session = MiniGameService.createWouldYouRatherGame(currentUser.userId, variationIndex);
    } else {
      session = MiniGameService.createTwoTruthsOneLieGame(currentUser.userId, variationIndex);
    }
    onLaunchGame(session);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border border-purple-500/30 rounded-3xl p-6 shadow-2xl text-white space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-2xl bg-gradient-to-tr from-purple-600 via-rose-600 to-amber-500 text-white shadow-lg">
              <Gamepad2 className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                <span>In-Chat Mini Game</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-purple-600 text-white font-black">
                  NEW
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Break the ice & play together with {partner.displayName.split(' ')[0]}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Game Mode Selector Cards */}
        <div className="grid grid-cols-2 gap-3">
          {/* Option 1: Would You Rather */}
          <div
            onClick={() => setSelectedType('would_you_rather')}
            className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
              selectedType === 'would_you_rather'
                ? 'bg-gradient-to-b from-purple-900/60 to-slate-900 border-purple-400 shadow-lg shadow-purple-950/50 scale-102 ring-1 ring-purple-400'
                : 'bg-white/5 border-white/10 hover:bg-white/10 opacity-70'
            }`}
          >
            <div className="p-2 rounded-xl bg-purple-600/30 text-purple-300 w-fit mb-2">
              <HelpCircle className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Would You Rather?</h4>
            <p className="text-[10px] text-slate-300 mt-1">
              Pick between two spontaneous scenarios & compare answers!
            </p>
          </div>

          {/* Option 2: 2 Truths & 1 Lie */}
          <div
            onClick={() => setSelectedType('two_truths_one_lie')}
            className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
              selectedType === 'two_truths_one_lie'
                ? 'bg-gradient-to-b from-rose-900/60 to-slate-900 border-rose-400 shadow-lg shadow-rose-950/50 scale-102 ring-1 ring-rose-400'
                : 'bg-white/5 border-white/10 hover:bg-white/10 opacity-70'
            }`}
          >
            <div className="p-2 rounded-xl bg-rose-600/30 text-rose-300 w-fit mb-2">
              <Eye className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">2 Truths & 1 Lie</h4>
            <p className="text-[10px] text-slate-300 mt-1">
              3 wild confessions. Can {partner.displayName.split(' ')[0]} guess the fake one?
            </p>
          </div>
        </div>

        {/* Shuffle Topic Pill */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Shuffle Question Prompt:</span>
          </div>
          <button
            type="button"
            onClick={() => setVariationIndex((prev) => prev + 1)}
            className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-[11px] transition-colors"
          >
            🎲 Next Question
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            onClick={handleLaunch}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-rose-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white text-xs font-black shadow-lg flex items-center justify-center gap-1.5 transition-transform hover:scale-102 active:scale-95"
          >
            <span>Send Game into Chat 🎮</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
