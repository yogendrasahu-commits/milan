// ====================================================================
// MILANLY PLATFORM — VIRTUAL GIFTS
// Complimentary romantic gifts for every member (100% Free Forever).
// Express affection with animated roses, chocolates, diamonds, and love notes.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  Gift, 
  Sparkles, 
  Heart, 
  Send, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  MessageCircle,
  Inbox
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface GiftCatalogItem {
  id: string;
  name: string;
  emoji: string;
  category: 'romantic' | 'luxury' | 'cozy';
  meaning: string;
  animationColor: string[];
}

const GIFT_CATALOG: GiftCatalogItem[] = [
  {
    id: 'gift_rose',
    name: 'Red Velvet Rose',
    emoji: '🌹',
    category: 'romantic',
    meaning: 'A timeless expression of beauty, passion, and genuine admiration.',
    animationColor: ['#ff2d75', '#e11d48', '#f43f5e'],
  },
  {
    id: 'gift_chocolate',
    name: 'Belgian Truffles',
    emoji: '🍫',
    category: 'romantic',
    meaning: 'Artisan hand-crafted cocoa sweets for your sweetest conversations.',
    animationColor: ['#78350f', '#b45309', '#d97706'],
  },
  {
    id: 'gift_diamond',
    name: 'Diamond Sparkle',
    emoji: '💎',
    category: 'luxury',
    meaning: 'Brilliance that mirrors their shining personality and rare charm.',
    animationColor: ['#38bdf8', '#818cf8', '#e0e7ff'],
  },
  {
    id: 'gift_letter',
    name: 'Love Letter',
    emoji: '💌',
    category: 'romantic',
    meaning: 'Words straight from the heart, penned with warmth and authenticity.',
    animationColor: ['#f43f5e', '#fb7185', '#fda4af'],
  },
  {
    id: 'gift_coffee',
    name: 'Artisan Coffee',
    emoji: '☕',
    category: 'cozy',
    meaning: 'An invitation to a cozy morning chat and endless warm laughter.',
    animationColor: ['#d97706', '#92400e', '#fef3c7'],
  },
  {
    id: 'gift_guitar',
    name: 'Acoustic Serenade',
    emoji: '🎸',
    category: 'cozy',
    meaning: 'Melodies that harmonize with the cosmic rhythm of your connection.',
    animationColor: ['#a855f7', '#c084fc', '#e9d5ff'],
  },
  {
    id: 'gift_crown',
    name: 'Golden Crown',
    emoji: '👑',
    category: 'luxury',
    meaning: 'Because in your eyes, they already stand out like royalty.',
    animationColor: ['#f59e0b', '#fbbf24', '#fef08a'],
  },
  {
    id: 'gift_star',
    name: 'Cosmic Wish Star',
    emoji: '✨',
    category: 'romantic',
    meaning: 'Wishing upon a star for a lifetime of beautiful shared beginnings.',
    animationColor: ['#ec4899', '#f472b6', '#fbcfe8'],
  },
];

interface SentGiftRecord {
  id: string;
  giftName: string;
  emoji: string;
  recipientName: string;
  recipientAvatar: string;
  note: string;
  sentAt: string;
}

export const VirtualGiftsPage: React.FC = () => {
  const { conversations, matches, discoveryProfiles, sendMessage, addNotification } = useAppStore();

  const recipientCandidates = [
    ...conversations.map(c => ({
      name: c.participant.displayName,
      city: c.participant.city,
      avatarUrl: c.participant.avatarUrl,
      convId: c.id,
    })),
    ...matches.map(m => ({
      name: m.targetProfile.displayName,
      city: m.targetProfile.city,
      avatarUrl: m.targetProfile.avatarUrl,
      convId: conversations.find(c => c.participant.userId === m.targetProfile.userId)?.id,
    })),
    ...discoveryProfiles.slice(0, 4).map(p => ({
      name: p.displayName,
      city: p.city,
      avatarUrl: p.avatarUrl,
      convId: conversations.find(c => c.participant.userId === p.userId)?.id,
    })),
  ].filter((item, index, self) => index === self.findIndex(t => t.name === item.name));

  const [selectedGift, setSelectedGift] = useState<GiftCatalogItem>(GIFT_CATALOG[0]);
  const [selectedRecipient, setSelectedRecipient] = useState<string>(recipientCandidates[0]?.name || 'Rohan Mehta');
  const [customNote, setCustomNote] = useState<string>('Sending this with a smile to brighten your day!');
  const [activeTab, setActiveTab] = useState<'send' | 'history'>('send');

  const [giftHistory, setGiftHistory] = useState<SentGiftRecord[]>([
    {
      id: 'sent_1',
      giftName: 'Red Velvet Rose',
      emoji: '🌹',
      recipientName: 'Rohan Mehta',
      recipientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      note: 'Loved our conversation yesterday!',
      sentAt: '2 hours ago',
    },
    {
      id: 'sent_2',
      giftName: 'Artisan Coffee',
      emoji: '☕',
      recipientName: 'Anjali Sharma',
      recipientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      note: 'A morning cappuccino for your code marathon!',
      sentAt: 'Yesterday',
    },
  ]);

  const handleSendGift = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: selectedGift.animationColor,
    });

    const candidate = recipientCandidates.find(c => c.name === selectedRecipient);
    const recipientAvatar = candidate?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80';

    if (candidate?.convId) {
      sendMessage(candidate.convId, `🎁 [Virtual Gift: ${selectedGift.emoji} ${selectedGift.name}]\n"${customNote}"`);
    }

    const newRecord: SentGiftRecord = {
      id: `sent_${Date.now()}`,
      giftName: selectedGift.name,
      emoji: selectedGift.emoji,
      recipientName: selectedRecipient,
      recipientAvatar,
      note: customNote,
      sentAt: 'Just now',
    };

    setGiftHistory([newRecord, ...giftHistory]);
    addNotification({
      title: `✨ ${selectedGift.emoji} Gift Delivered!`,
      body: `You sent ${selectedGift.name} to ${selectedRecipient} with your personal note.`,
      type: 'like',
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#210534]/90 via-[#31094d]/85 to-[#1a0429]/90 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Gift className="w-4 h-4" />
            <span>Virtual Gifting • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Send Thoughtful Virtual Gifts
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Express admiration with animated roses, treats, and music serenades without spending a rupee.
          </p>
        </div>

        {/* Free Allowance Pill */}
        <div className="px-4 py-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center gap-2.5 self-start md:self-auto">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <div>
            <span className="text-[10px] text-emerald-300 uppercase font-bold tracking-wider block">Daily Allowance</span>
            <span className="text-xs font-black text-white">5 Free Gifts Available Today</span>
          </div>
        </div>
      </div>

      {/* 2. Mode Tabs */}
      <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-3">
        <button
          onClick={() => setActiveTab('send')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'send'
              ? 'bg-[#ff2d75] text-white shadow-[0_0_15px_rgba(255,45,117,0.4)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Send a Gift
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'history'
              ? 'bg-[#ff2d75] text-white shadow-[0_0_15px_rgba(255,45,117,0.4)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Inbox className="w-3.5 h-3.5" />
          <span>Gift History ({giftHistory.length})</span>
        </button>
      </div>

      {activeTab === 'send' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left 2 Cols: Gift Catalog Grid */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-pink-300 mb-3">
              Select a Romantic Gift
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {GIFT_CATALOG.map((item) => {
                const isSelected = selectedGift.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedGift(item)}
                    className={`p-4 rounded-3xl border text-center transition-all group flex flex-col items-center justify-between min-h-[140px] ${
                      isSelected
                        ? 'bg-[#ff2d75]/25 border-[#ff2d75] shadow-[0_0_20px_rgba(255,45,117,0.4)] scale-105'
                        : 'bg-[#1e0530]/80 border-white/5 hover:border-[#ff2d75]/40 hover:bg-[#25073c]'
                    }`}
                  >
                    <span className="text-4xl my-auto group-hover:scale-125 transition-transform duration-300">
                      {item.emoji}
                    </span>
                    <div>
                      <span className="text-xs font-bold text-white block truncate">{item.name}</span>
                      <span className="text-[10px] text-pink-300/70 capitalize block">{item.category}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Col: Personalization & Dispatch */}
          <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-[0_0_25px_rgba(0,0,0,0.4)] space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#ff2d75]" />
              <span>Personalize Your Gift</span>
            </h3>

            {/* Selected Gift Preview */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
              <span className="text-5xl block mb-2">{selectedGift.emoji}</span>
              <span className="text-sm font-bold text-white block">{selectedGift.name}</span>
              <p className="text-[11px] text-pink-200/70 mt-1 italic">
                "{selectedGift.meaning}"
              </p>
            </div>

            {/* Recipient Selector */}
            <div>
              <label className="text-xs font-bold text-pink-200 block mb-1.5">
                Send to:
              </label>
              <select
                value={selectedRecipient}
                onChange={(e) => setSelectedRecipient(e.target.value)}
                className="w-full bg-[#130321] text-white text-xs font-bold p-3 rounded-xl border border-[#ff2d75]/40 outline-none"
              >
                {recipientCandidates.map(c => (
                  <option key={c.name} value={c.name}>
                    {c.name} ({c.city})
                  </option>
                ))}
              </select>
            </div>

            {/* Personal Dedication Note */}
            <div>
              <label className="text-xs font-bold text-pink-200 block mb-1.5">
                Include a Personal Note:
              </label>
              <textarea
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                rows={3}
                className="w-full bg-[#130321] text-white text-xs p-3 rounded-xl border border-[#ff2d75]/40 outline-none resize-none focus:border-[#ff2d75]"
                placeholder="Write something romantic or thoughtful..."
              />
            </div>

            {/* Send Button */}
            <button
              onClick={handleSendGift}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-black shadow-[0_0_20px_rgba(255,45,117,0.4)] hover:shadow-[0_0_25px_rgba(255,45,117,0.6)] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send {selectedGift.name} (Free)</span>
            </button>
          </div>

        </div>
      ) : (
        /* Tab 2: Gift History */
        <div className="space-y-3">
          {giftHistory.map((rec) => (
            <div
              key={rec.id}
              className="p-4 rounded-2xl bg-[#1d052d]/90 border border-[#ff2d75]/20 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2 rounded-xl bg-white/5">{rec.emoji}</span>
                <div>
                  <h4 className="text-xs font-bold text-white">
                    Sent <span className="text-[#ff2d75]">{rec.giftName}</span> to {rec.recipientName}
                  </h4>
                  <p className="text-[11px] text-pink-200/70 italic mt-0.5">"{rec.note}"</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] text-slate-400 block">{rec.sentAt}</span>
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 justify-end mt-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Delivered</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
