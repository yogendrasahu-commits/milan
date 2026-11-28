// ====================================================================
// MILANLY V4.0 — AI BIO ASSISTANT MODAL (Section 7)
// Intelligent bio writer crafting authentic, culturally warm profiles with 1-click apply
// ====================================================================

import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Check, 
  Copy, 
  RefreshCw, 
  Wand2, 
  Heart, 
  Briefcase, 
  Smile, 
  Feather
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface AiBioAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBio: (newBio: string) => void;
}

export const AiBioAssistantModal: React.FC<AiBioAssistantModalProps> = ({
  isOpen,
  onClose,
  onApplyBio,
}) => {
  const { currentUser } = useAppStore();

  const [tone, setTone] = useState<'romantic' | 'professional' | 'cultural' | 'creative'>('romantic');
  const [selectedBioIdx, setSelectedBioIdx] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  if (!isOpen) return null;

  const generatedBios = {
    romantic: [
      `A believer in slow conversations, Sunday pour-overs, and building a partnership rooted in mutual respect and emotional depth. Outside of ${currentUser.occupation || 'work'}, you'll find me exploring quiet cafes, curating playlists, or watching indie cinema. Looking for someone who values authenticity, laughter, and lifelong partnership.`,
      `Rooted in kindness and passionate about personal growth. I value deep conversations over surface chatter and believe the best relationships are built on shared laughter, open communication, and steady support. Excited to connect with someone genuine who dreams big.`,
      `Looking for a partner in adventure and everyday quiet moments. Love road trips, experimenting with recipes, and discussing architecture and philosophy over chai. Ready to build a meaningful, joyful chapter together.`,
    ],
    professional: [
      `${currentUser.occupation || 'Creative professional'} based in ${currentUser.city}. Ambitious about work, yet intentional about slowing down to appreciate art, fitness, and weekend escapes. Looking for an accomplished, driven partner with whom I can share both career milestones and cozy evenings.`,
      `Blending a sharp analytical mindset with a passion for creative pursuits. Grounded, focused, and always curious. Seeking a thoughtful, independent partner who appreciates intellectual banter, good books, and mutual ambition.`,
      `Design enthusiast and strategist who values clarity, discipline, and warmth. Excited about lifelong learning and conscious living. Seeking an authentic companion to celebrate wins and navigate life with mutual respect.`,
    ],
    cultural: [
      `Deeply connected to family values while embracing a contemporary, forward-looking lifestyle. Enjoy festive family gatherings, regional Indian culinary traditions, and travel. Seeking a respectful, warm-hearted partner who cherishes both cultural roots and personal freedom.`,
      `Raised with strong ethics and a joyful outlook on life. Values honesty, togetherness, and cultural harmony. Looking for someone who enjoys spending time with family and believes in building a harmonious, lifelong home.`,
      `Balancing modern aspirations with traditional Indian warmth. Love celebrating festivals, listening to classical fusion, and weekend brunches. Ready for a beautiful, family-blessed matrimonial journey.`,
    ],
    creative: [
      `Curator of good vibes, indie vinyl records, and spontaneous city walks. An architect of ideas who believes humor and creativity make life magical. Looking for a partner who loves live gigs, design exhibitions, and unhurried weekend brunches.`,
      `Storyteller at heart with an eye for aesthetics and design. When I'm not creating, I'm cycling through green parks or testing specialty coffees. Seeking a witty, passionate soul to share spontaneous road trips and great stories.`,
      `Free-spirited yet deeply grounded. Inspired by street photography, world literature, and soulful music. Looking for someone genuine to create memories, laugh uncontrollably, and explore the world with.`,
    ],
  };

  const currentBios = generatedBios[tone];

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleApply = (text: string) => {
    onApplyBio(text);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl rounded-3xl bg-[#26113d] border border-[#d81783]/40 p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] space-y-6 text-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#d81783] to-[#ad1457] flex items-center justify-center text-white shadow-[0_0_15px_rgba(216,23,131,0.6)]">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white tracking-tight">AI Profile Bio Assistant</h3>
              <p className="text-xs text-slate-300">Generates authentic, high-converting bios tailored to your genuine personality.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tone Selector */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            Select Your Bio Personality Tone
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'romantic', label: 'Soulful & Romantic', icon: <Heart className="w-3.5 h-3.5" /> },
              { id: 'professional', label: 'Driven & Modern', icon: <Briefcase className="w-3.5 h-3.5" /> },
              { id: 'cultural', label: 'Culturally Warm', icon: <Smile className="w-3.5 h-3.5" /> },
              { id: 'creative', label: 'Artistic & Witty', icon: <Feather className="w-3.5 h-3.5" /> },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTone(t.id as any);
                  setSelectedBioIdx(null);
                }}
                className={`p-3 rounded-2xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1.5 ${
                  tone === t.id
                    ? 'bg-[#d81783] border-[#d81783] text-white shadow-[0_0_15px_rgba(216,23,131,0.4)]'
                    : 'bg-black/40 border-white/10 text-slate-400 hover:text-white hover:bg-black/60'
                }`}
              >
                {t.icon}
                <span className="text-[11px]">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Generated Bio Cards */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Tailored Bio Options ({currentBios.length})</span>
            <span className="text-[10px] text-emerald-400 font-semibold">100% Free Forever</span>
          </h4>

          <div className="space-y-3">
            {currentBios.map((bio, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-black/40 border border-white/15 hover:border-[#d81783]/50 transition-all space-y-3"
              >
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  {bio}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                  <button
                    type="button"
                    onClick={() => handleCopy(bio, idx)}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Bio</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApply(bio)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_12px_rgba(216,23,131,0.5)] transition-all flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" /> Apply to My Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
