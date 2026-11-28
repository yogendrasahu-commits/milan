// ====================================================================
// MILANLY PLATFORM — COOKIE & DATA PRIVACY CONSENT BANNER
// Implements Section 15: Legal & Compliance, India DPDP Act 2023,
// Intermediary Guidelines & Granular Consent for Location & Processing.
// ====================================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Check, Settings2, X } from 'lucide-react';

interface ConsentPreferences {
  essential: boolean; // Always true
  preferences: boolean; // Location, language, UI theme
  analytics: boolean; // Privacy-preserving telemetry
}

export const CookieConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [consent, setConsent] = useState<ConsentPreferences>({
    essential: true,
    preferences: true,
    analytics: true,
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem('milanly_dpdp_consent');
    if (!savedConsent) {
      // Delay showing banner slightly for smooth initial page paint
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const fullConsent: ConsentPreferences = { essential: true, preferences: true, analytics: true };
    localStorage.setItem('milanly_dpdp_consent', JSON.stringify(fullConsent));
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('milanly_dpdp_consent', JSON.stringify(consent));
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    const minimalConsent: ConsentPreferences = { essential: true, preferences: false, analytics: false };
    localStorage.setItem('milanly_dpdp_consent', JSON.stringify(minimalConsent));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Privacy and Consent Settings"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-lg z-50 p-5 rounded-3xl bg-[#140420]/95 backdrop-blur-2xl border border-[#ff2d75]/40 shadow-[0_10px_40px_rgba(0,0,0,0.8)] text-white text-xs animate-in slide-in-from-bottom-5 duration-300"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 text-pink-300 font-black">
          <ShieldCheck className="w-5 h-5 text-[#ff2d75]" />
          <span>India DPDP Act 2023 • Privacy & Consent Notice</span>
        </div>
        <button
          onClick={handleRejectNonEssential}
          className="text-slate-400 hover:text-white p-1 rounded-lg"
          aria-label="Dismiss and accept essentials only"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-slate-300 text-[11px] leading-relaxed mb-3">
        Milanly respects your digital autonomy. In accordance with the <strong>Digital Personal Data Protection Act 2023 (India)</strong> and IT Rules 2021, we require your explicit consent to process approximate location (fuzzed by 1.5km for safety) and declared preferences. We never sell personal data or private messages.
      </p>

      {showPreferences && (
        <div className="mb-4 p-3 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold text-white block">Essential Processing</span>
              <span className="text-slate-400 text-[10px]">Account authentication and core safety</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
              Required
            </span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <div>
              <span className="font-bold text-white block">Location & Vibe Personalization</span>
              <span className="text-slate-400 text-[10px]">Approximate radar discovery</span>
            </div>
            <button
              onClick={() => setConsent((prev) => ({ ...prev, preferences: !prev.preferences }))}
              className={`w-9 h-5 rounded-full transition-colors relative ${consent.preferences ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
              aria-label="Toggle location personalization"
            >
              <span className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${consent.preferences ? 'translate-x-4' : 'translate-x-1'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <div>
              <span className="font-bold text-white block">Anonymous Quality Telemetry</span>
              <span className="text-slate-400 text-[10px]">Crash monitoring and platform health</span>
            </div>
            <button
              onClick={() => setConsent((prev) => ({ ...prev, analytics: !prev.analytics }))}
              className={`w-9 h-5 rounded-full transition-colors relative ${consent.analytics ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
              aria-label="Toggle telemetry"
            >
              <span className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${consent.analytics ? 'translate-x-4' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          onClick={handleAcceptAll}
          className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white font-bold text-xs shadow-md hover:scale-102 transition-all flex items-center justify-center gap-1.5"
        >
          <Check className="w-3.5 h-3.5 stroke-[3]" />
          <span>Accept & Proceed</span>
        </button>

        <button
          onClick={() => {
            if (showPreferences) {
              handleSavePreferences();
            } else {
              setShowPreferences(true);
            }
          }}
          className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-bold text-xs border border-white/10 transition-all flex items-center gap-1.5"
        >
          <Settings2 className="w-3.5 h-3.5" />
          <span>{showPreferences ? 'Save Custom' : 'Customize'}</span>
        </button>
      </div>

      <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/10 text-[10px] text-slate-400">
        <div className="flex items-center gap-2">
          <Link to="/privacy" className="hover:text-pink-300 underline">Privacy Policy</Link>
          <span>•</span>
          <Link to="/terms" className="hover:text-pink-300 underline">Terms of Service</Link>
          <span>•</span>
          <Link to="/guidelines" className="hover:text-pink-300 underline">Community Guidelines</Link>
        </div>
        <span className="text-emerald-400 font-bold">18+ Only</span>
      </div>
    </div>
  );
};
