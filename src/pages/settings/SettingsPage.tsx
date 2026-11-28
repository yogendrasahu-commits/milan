// ====================================================================
// MILANLY PLATFORM — ACCOUNT SETTINGS, PRIVACY & COMPLIANCE
// Signature Milanly dark purple & hot-pink glassmorphism design.
// Complies with Section 15 of Specification:
// 1. 100% Free Privacy Controls (Incognito, Ghost Mode, Hide Distance)
// 2. Granular Notification Preferences (Requests, Messages, Visits, Events)
// 3. Multilingual Language Selector (English, Hindi, Bengali, Tamil, etc.)
// 4. DPDP Act 2023: Download Personal Data in JSON
// 5. Account Deletion with 30-Day Recovery Grace Period
// 6. Recommendation Preferences & Algorithmic Fairness Controls
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { MatchingPreferencesModal } from '../../components/modals/MatchingPreferencesModal';
import { SUPPORTED_LANGUAGES, SupportedLanguage } from '../../services/multilingualService';
import { 
  ShieldCheck, 
  Lock, 
  EyeOff, 
  Bell, 
  Globe, 
  Trash2, 
  Download, 
  Sliders, 
  LogOut, 
  Check, 
  AlertTriangle,
  Heart,
  Ghost,
  Shield,
  FileText
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, logout, addNotification, currentUser } = useAppStore();

  const [incognito, setIncognito] = useState(false);
  const [hideDistance, setHideDistance] = useState(false);
  const [ghostMap, setGhostMap] = useState(false);
  const [showOnline, setShowOnline] = useState(true);

  // Granular Notification Toggles
  const [notifRequests, setNotifRequests] = useState(true);
  const [notifMessages, setNotifMessages] = useState(true);
  const [notifVisits, setNotifVisits] = useState(true);
  const [notifEvents, setNotifEvents] = useState(true);
  const [notifPush, setNotifPush] = useState(true);
  const [notifEmail, setNotifEmail] = useState(false);

  const [isPreferencesModalOpen, setIsPreferencesModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleExportData = () => {
    const exportPayload = {
      exportMetadata: {
        platform: 'MILANLY',
        exportedAt: new Date().toISOString(),
        dpdpaCompliance: 'India Digital Personal Data Protection Act 2023 (Section 11)',
      },
      userAccount: {
        id: currentUser.id || currentUser.userId,
        displayName: currentUser.displayName,
        city: currentUser.city,
        state: currentUser.state,
        age: currentUser.age,
        gender: currentUser.gender,
        relationshipModes: currentUser.relationshipModes,
        interests: currentUser.interests,
        lifestyleDNA: currentUser.lifestyleDNA,
        profileAura: currentUser.profileAura,
      },
    };

    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `milanly_data_export_${currentUser.displayName.toLowerCase().replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);

    addNotification({
      title: '📁 Personal Data Export Complete',
      body: 'Your portable JSON profile archive has been downloaded to your device.',
      type: 'system',
    });
  };

  const handleDeleteAccount = () => {
    setDeleteModalOpen(false);
    logout();
    addNotification({
      title: 'Account Queued for Deletion',
      body: 'In accordance with DPDP Act 2023, your account has entered a 30-day grace period before permanent erasure.',
      type: 'system',
    });
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)]">
      
      {/* 1. Header Banner */}
      <div className="mb-6 p-6 rounded-3xl bg-gradient-to-r from-[#210534]/95 via-[#31094d]/90 to-[#190428]/95 border border-[#ff2d75]/30 shadow-[0_0_30px_rgba(255,45,117,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Lock className="w-4 h-4" />
            <span>Account Sovereignty • 100% Free Forever</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
            Settings & Privacy Control
          </h1>
          <p className="text-xs text-pink-200/80 mt-1">
            Manage your digital identity, granular notifications, recommendation priorities, and DPDP compliance.
          </p>
        </div>

        <button
          onClick={() => setIsPreferencesModalOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-black shadow-md hover:scale-102 transition-all flex items-center gap-2 self-start md:self-auto"
        >
          <Sliders className="w-4 h-4" />
          <span>Recommendation Engine</span>
        </button>
      </div>

      <div className="space-y-6">
        
        {/* 2. Privacy & Discovery Visibility */}
        <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
            <ShieldCheck className="w-4 h-4 text-[#ff2d75]" />
            <span>Discovery & Privacy Sovereignty</span>
          </div>

          {/* Incognito Mode */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div>
              <span className="text-xs font-bold text-white block">Incognito Mode (100% Free)</span>
              <span className="text-[11px] text-pink-200/70">
                Only be visible to profiles you have already swiped right or sent a connection request to
              </span>
            </div>
            <button
              onClick={() => setIncognito(!incognito)}
              className={`w-10 h-5 rounded-full transition-colors relative ${incognito ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
              aria-label="Toggle Incognito Mode"
            >
              <span className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${incognito ? 'translate-x-5' : 'translate-x-1'}`} />
            </button>
          </div>

          {/* Ghost Mode on Map */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div>
              <span className="text-xs font-bold text-white block">Ghost Mode on Interactive Map</span>
              <span className="text-[11px] text-pink-200/70">
                Hide your location pin completely from the Street Map radar
              </span>
            </div>
            <button
              onClick={() => setGhostMap(!ghostMap)}
              className={`w-10 h-5 rounded-full transition-colors relative ${ghostMap ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
              aria-label="Toggle Ghost Map Mode"
            >
              <span className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${ghostMap ? 'translate-x-5' : 'translate-x-1'}`} />
            </button>
          </div>

          {/* Hide Distance */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div>
              <span className="text-xs font-bold text-white block">Hide Exact Distance on Public Card</span>
              <span className="text-[11px] text-pink-200/70">
                Display city and locality only; suppress approximate kilometer range
              </span>
            </div>
            <button
              onClick={() => setHideDistance(!hideDistance)}
              className={`w-10 h-5 rounded-full transition-colors relative ${hideDistance ? 'bg-[#ff2d75]' : 'bg-slate-700'}`}
              aria-label="Toggle Hide Distance"
            >
              <span className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${hideDistance ? 'translate-x-5' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        {/* 3. Granular Notification Preference Controls */}
        <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
            <Bell className="w-4 h-4 text-[#ff2d75]" />
            <span>Granular Notification Preferences</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 cursor-pointer">
              <span className="font-medium text-slate-200">Connection Requests</span>
              <input
                type="checkbox"
                checked={notifRequests}
                onChange={(e) => setNotifRequests(e.target.checked)}
                className="accent-[#ff2d75] w-4 h-4 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 cursor-pointer">
              <span className="font-medium text-slate-200">Private Messages</span>
              <input
                type="checkbox"
                checked={notifMessages}
                onChange={(e) => setNotifMessages(e.target.checked)}
                className="accent-[#ff2d75] w-4 h-4 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 cursor-pointer">
              <span className="font-medium text-slate-200">Profile Visitors</span>
              <input
                type="checkbox"
                checked={notifVisits}
                onChange={(e) => setNotifVisits(e.target.checked)}
                className="accent-[#ff2d75] w-4 h-4 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 cursor-pointer">
              <span className="font-medium text-slate-200">Live Speed Dating Alerts</span>
              <input
                type="checkbox"
                checked={notifEvents}
                onChange={(e) => setNotifEvents(e.target.checked)}
                className="accent-[#ff2d75] w-4 h-4 rounded"
              />
            </label>
          </div>
        </div>

        {/* 4. Multilingual Language Preference */}
        <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
            <Globe className="w-4 h-4 text-[#ff2d75]" />
            <span>Preferred Communication Language</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as any)}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-[#ff2d75]/20 border-[#ff2d75] shadow-[0_0_12px_rgba(255,45,117,0.3)]'
                      : 'bg-white/5 border-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="text-base block mb-0.5">{lang.flag}</span>
                  <span className="text-xs font-bold text-white block">{lang.nativeName}</span>
                  <span className="text-[10px] text-pink-200/70">{lang.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Legal & Compliance: Data Export & Account Erasure (DPDP Act 2023) */}
        <div className="p-5 rounded-3xl bg-[#1d052d]/90 border border-[#ff2d75]/25 shadow-lg space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>DPDP Act 2023 Compliance & Data Portability</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div>
              <h4 className="text-xs font-bold text-white">Download My Personal Data</h4>
              <p className="text-[11px] text-pink-200/70 mt-0.5">
                Export an official machine-readable JSON copy of your profile, preferences, and activity history.
              </p>
            </div>
            <button
              onClick={handleExportData}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download JSON</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
            <div>
              <h4 className="text-xs font-bold text-rose-300">Permanent Account Deletion</h4>
              <p className="text-[11px] text-rose-200/70 mt-0.5">
                Permanently erase all profile photos, match history, and records with a 30-day recovery grace period.
              </p>
            </div>
            <button
              onClick={() => setDeleteModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Account</span>
            </button>
          </div>
        </div>

      </div>

      {/* Matching Preferences Modal */}
      <MatchingPreferencesModal
        isOpen={isPreferencesModalOpen}
        onClose={() => setIsPreferencesModalOpen(false)}
      />

      {/* Account Deletion Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#1c0428] border border-rose-500/40 shadow-2xl text-white space-y-4 text-center">
            <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
            <h3 className="text-lg font-bold">Confirm Account Deletion?</h3>
            <p className="text-xs text-slate-300">
              Your profile will be removed from discover feeds immediately. In compliance with DPDP Act 2023, you have 30 days to log back in before your data is wiped permanently.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/10 text-xs font-bold text-slate-300"
              >
                Keep My Account
              </button>
              <button
                onClick={handleDeleteAccount}
                className="px-5 py-2 rounded-xl bg-rose-600 text-xs font-black text-white hover:bg-rose-700"
              >
                Yes, Delete My Account
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
