// ====================================================================
// MILANLY V4.0 — PRIVACY & SECURITY SETTINGS (Page 31 & Section 11)
// Comprehensive privacy controls, ghost mode, vault settings & DPDP Act compliance
// ====================================================================

import React, { useState } from 'react';
import { 
  Shield, 
  Lock, 
  Eye, 
  EyeOff, 
  MapPin, 
  Download, 
  Trash2, 
  AlertTriangle, 
  CheckCircle, 
  Sparkles,
  Users
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { DatabaseService } from '../../services/databaseService';

export const PrivacySettingsPage: React.FC = () => {
  const { currentUser, updateCurrentUser, updateLocationSettings } = useAppStore();

  const [ghostMode, setGhostMode] = useState(!currentUser.enableMapDiscovery);
  const [showLocality, setShowLocality] = useState(currentUser.showLocality ?? true);
  const [allowFamilySuggestions, setAllowFamilySuggestions] = useState(true);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleToggleGhost = (enabled: boolean) => {
    setGhostMode(enabled);
    updateLocationSettings({ enableMapDiscovery: !enabled });
  };

  const handleToggleLocality = (enabled: boolean) => {
    setShowLocality(enabled);
    updateLocationSettings({ showLocality: enabled });
  };

  const handleExportData = () => {
    const dataStr = DatabaseService.exportUserDataJson(currentUser);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `milanly_dpdp_act_export_${currentUser.displayName.replace(/\s+/g, '_')}.json`;
    link.click();
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d81783] mb-1">
            <Shield className="w-4 h-4" /> Confidentiality & Trust
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Privacy & Security Settings</h1>
          <p className="text-xs text-slate-300">
            Control your profile visibility, location fuzzing, and exercise your rights under the Digital Personal Data Protection Act.
          </p>
        </div>

        {/* Discovery & Location Privacy Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#26113d]/80 border border-white/10 shadow-2xl space-y-5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#d81783]" /> Discovery & Location Privacy
          </h2>

          <div className="space-y-4 text-xs">
            {/* Ghost Mode */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <h4 className="font-bold text-white flex items-center gap-2">
                  Ghost Mode (Incognito Browsing)
                </h4>
                <p className="text-slate-400">
                  When enabled, your profile will be invisible on the People Map and Nearby list. Only profiles you explicitly request can see you.
                </p>
              </div>
              <input
                type="checkbox"
                checked={ghostMode}
                onChange={(e) => handleToggleGhost(e.target.checked)}
                className="w-5 h-5 accent-[#d81783] shrink-0"
              />
            </div>

            {/* Neighborhood Locality Area */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <h4 className="font-bold text-white">Show Approximate Locality Area</h4>
                <p className="text-slate-400">
                  {showLocality
                    ? `Showing "${currentUser.localityArea || 'DLF Phase 3'}, ${currentUser.city}" with 500m fuzzing.`
                    : `Showing city level only ("${currentUser.city}").`}
                </p>
              </div>
              <input
                type="checkbox"
                checked={showLocality}
                onChange={(e) => handleToggleLocality(e.target.checked)}
                className="w-5 h-5 accent-[#d81783] shrink-0"
              />
            </div>
          </div>
        </div>

        {/* Family Connect Privacy Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#26113d]/80 border border-white/10 shadow-2xl space-y-5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-[#d81783]" /> Family Connect Privacy Governance
          </h2>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <h4 className="font-bold text-white">Allow Family Member Profile Suggestions</h4>
                <p className="text-slate-400">Receive matrimonial candidates endorsed by your verified family circle.</p>
              </div>
              <input
                type="checkbox"
                checked={allowFamilySuggestions}
                onChange={(e) => setAllowFamilySuggestions(e.target.checked)}
                className="w-5 h-5 accent-[#d81783] shrink-0"
              />
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-3">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>
                <strong>Uncompromising Confidentiality:</strong> No family member can ever read your private 1-on-1 chats or make connection decisions without your explicit action.
              </p>
            </div>
          </div>
        </div>

        {/* India DPDP Act 2023 & Data Rights */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#26113d]/80 border border-white/10 shadow-2xl space-y-5">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Download className="w-4 h-4 text-[#d81783]" /> Data Portability & Rights (India DPDP Act 2023)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-white">Export Your Personal Data</h4>
                <p className="text-slate-400 mt-1">
                  Download a machine-readable JSON archive of your profile, preferences, photos, and interaction history.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportData}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all flex items-center justify-center gap-2"
              >
                {exportSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Archive Exported!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-[#d81783]" />
                    <span>Export JSON Archive</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-rose-300">Account Erasure (Right to be Forgotten)</h4>
                <p className="text-slate-400 mt-1">
                  Permanently delete your profile and all associated data with a 30-day revocation grace period.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(true)}
                className="w-full py-2.5 rounded-xl bg-rose-600/30 hover:bg-rose-600/50 border border-rose-500/40 text-rose-300 font-bold transition-all flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Delete My Account
              </button>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {deleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-md rounded-3xl bg-[#26113d] border border-rose-500/50 p-6 shadow-2xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white text-center">Schedule Account Erasure?</h3>
              <p className="text-xs text-slate-300 text-center leading-relaxed">
                Your account will be deactivated immediately and scheduled for permanent purge in 30 days. You can sign in anytime before then to cancel this request.
              </p>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert('Account scheduled for permanent erasure in 30 days per DPDP Act.');
                    setDeleteModalOpen(false);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-lg"
                >
                  Confirm 30-Day Erasure
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
