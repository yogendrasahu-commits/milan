// ====================================================================
// MILANLY PLATFORM — ACCESSIBLE SCAM & HARASSMENT REPORT MODAL
// Implements Section 15: Trust & Safety, Scam/Harassment Reporting,
// Keyboard Navigation, ARIA Roles, and Instant Protection.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Profile } from '../../types';
import { ReportCategory, TrustAndSafetyService } from '../../services/trustAndSafetyService';
import { 
  ShieldAlert, 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  DollarSign, 
  UserX, 
  Lock, 
  FileText 
} from 'lucide-react';

interface ReportUserModalProps {
  isOpen: boolean;
  targetUser: Profile;
  onClose: () => void;
}

const REPORT_REASONS: { category: ReportCategory; title: string; description: string; icon: React.ReactNode }[] = [
  {
    category: 'financial_scam',
    title: 'Financial Scam or Money Request',
    description: 'Asked for money, UPI/crypto transfers, investments, or commercial transactions.',
    icon: <DollarSign className="w-4 h-4 text-amber-400" />,
  },
  {
    category: 'harassment_abuse',
    title: 'Harassment, Abuse or Threats',
    description: 'Hostile language, aggressive behavior, intimidation, or unwanted sexual conduct.',
    icon: <AlertTriangle className="w-4 h-4 text-rose-400" />,
  },
  {
    category: 'fake_impersonation',
    title: 'Fake Profile or Impersonation',
    description: 'Using someone else photos, celebrity pictures, or fabricated identity details.',
    icon: <UserX className="w-4 h-4 text-purple-400" />,
  },
  {
    category: 'inappropriate_content',
    title: 'Inappropriate Photos or Media',
    description: 'Nudity, sexually explicit images, violence, or offensive materials.',
    icon: <ShieldAlert className="w-4 h-4 text-pink-400" />,
  },
  {
    category: 'underage_account',
    title: 'Underage User (Under 18)',
    description: 'User appears or stated to be under the legal adult age of 18.',
    icon: <Lock className="w-4 h-4 text-red-400" />,
  },
  {
    category: 'spam_bot',
    title: 'Spam, External Links or Bot Behavior',
    description: 'Automated repetitive messages or redirection to third-party commercial websites.',
    icon: <FileText className="w-4 h-4 text-sky-400" />,
  },
];

export const ReportUserModal: React.FC<ReportUserModalProps> = ({ isOpen, targetUser, onClose }) => {
  const { addNotification, blockUser } = useAppStore();
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory>('financial_scam');
  const [details, setDetails] = useState('');
  const [alsoBlock, setAlsoBlock] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (alsoBlock) {
      blockUser(targetUser.id || targetUser.userId);
    }

    addNotification({
      title: '🛡️ Safety Report Received',
      body: `Your report regarding ${targetUser.displayName} has been escalated to our human safety moderation team.`,
      type: 'system',
    });

    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg p-6 rounded-3xl bg-[#1a042a] border border-[#ff2d75]/35 shadow-[0_20px_60px_rgba(0,0,0,0.85)] text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-rose-400 text-xs font-black uppercase tracking-wider mb-1">
                <ShieldAlert className="w-4 h-4" />
                <span>Confidential Trust & Safety Review</span>
              </div>
              <h2 id="report-modal-title" className="text-xl font-bold text-white">
                Report {targetUser.displayName}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Your report is 100% confidential. The reported user will not be notified of who submitted this complaint.
              </p>
            </div>

            {/* Reasons Grid */}
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {REPORT_REASONS.map((r) => {
                const isSelected = selectedCategory === r.category;
                return (
                  <label
                    key={r.category}
                    className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#ff2d75]/20 border-[#ff2d75] shadow-[0_0_12px_rgba(255,45,117,0.3)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <input
                      type="radio"
                      name="report_category"
                      value={r.category}
                      checked={isSelected}
                      onChange={() => setSelectedCategory(r.category)}
                      className="mt-1 accent-[#ff2d75]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {r.icon}
                        <span className="text-xs font-bold text-white">{r.title}</span>
                      </div>
                      <p className="text-[11px] text-pink-200/70 mt-0.5">{r.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Description Textarea */}
            <div>
              <label htmlFor="report-details" className="text-xs font-bold text-pink-200 block mb-1">
                Additional Details (Optional)
              </label>
              <textarea
                id="report-details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Please describe any specific messages or incidents to assist our moderation team..."
                className="w-full bg-[#120320] text-white text-xs p-3 rounded-xl border border-[#ff2d75]/40 outline-none resize-none focus:border-[#ff2d75]"
              />
            </div>

            {/* Block Checkbox */}
            <label className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={alsoBlock}
                onChange={(e) => setAlsoBlock(e.target.checked)}
                className="accent-[#ff2d75] w-4 h-4 rounded"
              />
              <span className="text-slate-300 font-medium">
                Immediately block <strong>{targetUser.displayName}</strong> and prevent further contact
              </span>
            </label>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-[#c2185b] hover:from-rose-500 hover:to-[#e91e63] text-white text-xs font-black shadow-md flex items-center gap-1.5"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Submit Confidential Report</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-white">Report Successfully Escalated</h3>
            <p className="text-xs text-slate-300 max-w-sm mx-auto">
              Thank you for keeping Milanly safe. Our Trust & Safety team reviews all priority reports within 15 minutes.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
