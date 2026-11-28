// ====================================================================
// MILAN PLATFORM — AI RIZZ WINGMAN DRAWER
// High-EQ conversation assistant for Gen-Z & Gen-Alpha.
// Offers Witty, Smooth, Casual, and Deep response starters with 1-click insertion.
// ====================================================================

import React, { useState } from 'react';
import { Profile, RizzCategory } from '../../types';
import { AiRizzService } from '../../services/aiRizzService';
import { 
  Sparkles, 
  Flame, 
  Heart, 
  Coffee, 
  Brain, 
  X, 
  Copy, 
  Check, 
  SendHorizontal 
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  partner: Profile;
  onUseRizz: (text: string, sendImmediately?: boolean) => void;
}

export const AiRizzWingmanDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  partner,
  onUseRizz,
}) => {
  const [activeCategory, setActiveCategory] = useState<RizzCategory>('witty');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const suggestions = AiRizzService.generateRizzSuggestions(partner);
  const currentList = suggestions[activeCategory] || [];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const categories = [
    { id: 'witty' as const, label: 'Witty & Banter', icon: <Flame className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'flirty' as const, label: 'Smooth & Flirty', icon: <Heart className="w-3.5 h-3.5 text-rose-400" /> },
    { id: 'casual' as const, label: 'Chill & Vibe', icon: <Coffee className="w-3.5 h-3.5 text-sky-400" /> },
    { id: 'deep' as const, label: 'Deep & Soulful', icon: <Brain className="w-3.5 h-3.5 text-purple-400" /> },
  ];

  return (
    <div className="p-4 bg-slate-900/95 backdrop-blur-2xl border-t border-rose-500/30 text-white animate-in slide-in-from-bottom-5 duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xl bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500 text-white shadow-md">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
          </div>
          <div>
            <h4 className="text-xs font-black tracking-wide uppercase text-white flex items-center gap-1.5">
              <span>AI Rizz Wingman</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-rose-600 text-white font-extrabold">
                GEN-Z VIBE
              </span>
            </h4>
            <span className="text-[10px] text-slate-400">
              Personalized openers for {partner.displayName.split(' ')[0]}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 py-3 overflow-x-auto scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-md scale-102 ring-1 ring-white/20'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Suggestion Cards */}
      <div className="space-y-2 pt-1 max-h-56 overflow-y-auto">
        {currentList.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 group"
          >
            <div className="flex-1">
              <span className="inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 mb-1">
                {item.vibeBadge}
              </span>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                "{item.text}"
              </p>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
              <button
                onClick={() => handleCopy(item.id, item.text)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white text-xs transition-colors"
                title="Copy to clipboard"
              >
                {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  onUseRizz(item.text, false);
                  onClose();
                }}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white text-xs font-bold shadow-md flex items-center gap-1 transition-transform hover:scale-105 active:scale-95"
              >
                <SendHorizontal className="w-3.5 h-3.5" />
                <span>Use Rizz</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
