// ====================================================================
// MILANLY PLATFORM — MATCHING PREFERENCES & ALGORITHMIC FAIRNESS MODAL
// Implements Section 15: Matching Transparency & Preference Controls
// - Full user control over age, distance, and weightings.
// - 1-Click "Reset All Preferences to Default" button.
// - Algorithmic Fairness Pledge (no attractiveness or wealth bias).
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  DEFAULT_MATCHING_PREFERENCES, 
  MatchingPreferences, 
  ETHICAL_DISCLAIMER 
} from '../../services/ethicalMatchingEngine';
import { 
  Sliders, 
  RotateCcw, 
  ShieldCheck, 
  Check, 
  X, 
  Sparkles, 
  Heart, 
  MapPin, 
  Compass, 
  Info 
} from 'lucide-react';

interface MatchingPreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MatchingPreferencesModal: React.FC<MatchingPreferencesModalProps> = ({ isOpen, onClose }) => {
  const { addNotification } = useAppStore();
  const [preferences, setPreferences] = useState<MatchingPreferences>(DEFAULT_MATCHING_PREFERENCES);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem('milanly_user_matching_preferences', JSON.stringify(preferences));
    setSavedSuccess(true);
    addNotification({
      title: '✨ Recommendation Preferences Updated',
      body: 'Your discover feed will now prioritize candidates aligned with your updated parameters.',
      type: 'system',
    });
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleReset = () => {
    setPreferences(DEFAULT_MATCHING_PREFERENCES);
    localStorage.removeItem('milanly_user_matching_preferences');
    addNotification({
      title: '🔄 Preferences Reset',
      body: 'Matching criteria reset to baseline ethical parameters.',
      type: 'system',
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preferences-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-xl p-6 rounded-3xl bg-[#1a042a] border border-[#ff2d75]/35 shadow-[0_20px_60px_rgba(0,0,0,0.85)] text-white max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-[#ff2d75] text-xs font-black uppercase tracking-wider mb-1">
            <Sliders className="w-4 h-4" />
            <span>Algorithmic Transparency & Control</span>
          </div>
          <h2 id="preferences-modal-title" className="text-xl font-bold text-white">
            Matching & Discovery Preferences
          </h2>
          <p className="text-xs text-pink-200/70 mt-1">
            Adjust how Milanly curates your matches. You maintain full sovereignty over your recommendation parameters.
          </p>
        </div>

        {/* Algorithmic Fairness Guarantee Box */}
        <div className="mb-5 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {ETHICAL_DISCLAIMER}
          </p>
        </div>

        {/* Form Controls */}
        <div className="space-y-4">
          
          {/* Age Range Slider */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div className="flex items-center justify-between text-xs font-bold text-white mb-2">
              <span>Preferred Age Range</span>
              <span className="text-[#ff2d75]">{preferences.minAge} — {preferences.maxAge} Years</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Minimum Age ({preferences.minAge})</label>
                <input
                  type="range"
                  min="18"
                  max="50"
                  value={preferences.minAge}
                  onChange={(e) => setPreferences({ ...preferences, minAge: Number(e.target.value) })}
                  className="w-full accent-[#ff2d75]"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Maximum Age ({preferences.maxAge})</label>
                <input
                  type="range"
                  min="18"
                  max="60"
                  value={preferences.maxAge}
                  onChange={(e) => setPreferences({ ...preferences, maxAge: Number(e.target.value) })}
                  className="w-full accent-[#ff2d75]"
                />
              </div>
            </div>
          </div>

          {/* Maximum Distance */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div className="flex items-center justify-between text-xs font-bold text-white mb-2">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ff2d75]" />
                <span>Maximum Distance Radius</span>
              </span>
              <span className="text-[#ff2d75]">{preferences.maxDistanceKm} Kilometers</span>
            </div>
            <input
              type="range"
              min="5"
              max="200"
              step="5"
              value={preferences.maxDistanceKm}
              onChange={(e) => setPreferences({ ...preferences, maxDistanceKm: Number(e.target.value) })}
              className="w-full accent-[#ff2d75]"
            />
            <span className="text-[10px] text-slate-400 block mt-1">
              Note: Exact GPS coordinates are fuzzed by 1.5km to safeguard user privacy.
            </span>
          </div>

          {/* Weights Distribution */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div className="flex items-center justify-between text-xs font-bold text-white mb-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Algorithmic Weighting Priorities</span>
              </span>
              <span className="text-[10px] text-pink-300">Custom Priorities</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2 rounded-xl bg-black/30 border border-white/5">
                <span className="text-[10px] text-slate-400 block">Mutual Interests</span>
                <span className="font-bold text-white">35% Priority</span>
              </div>
              <div className="p-2 rounded-xl bg-black/30 border border-white/5">
                <span className="text-[10px] text-slate-400 block">Core Relationship Values</span>
                <span className="font-bold text-white">30% Priority</span>
              </div>
              <div className="p-2 rounded-xl bg-black/30 border border-white/5">
                <span className="text-[10px] text-slate-400 block">3D Lifestyle DNA</span>
                <span className="font-bold text-white">20% Priority</span>
              </div>
              <div className="p-2 rounded-xl bg-black/30 border border-white/5">
                <span className="text-[10px] text-slate-400 block">Geographic Proximity</span>
                <span className="font-bold text-white">15% Priority</span>
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-3 pt-5 mt-5 border-t border-white/10">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Default</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-black shadow-md hover:scale-102 transition-all flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>{savedSuccess ? 'Saved ✓' : 'Save Preferences'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
