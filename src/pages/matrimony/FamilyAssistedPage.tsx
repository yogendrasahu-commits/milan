// ====================================================================
// MILAN PLATFORM — FAMILY-ASSISTED MATRIMONIAL CENTER
// Delegated family permissions, candidate consent governance,
// audit logs, and strict chat/call privacy safeguards.
// ====================================================================

import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { FamilyDelegation } from '../../types';
import { 
  Users, 
  ShieldCheck, 
  Lock, 
  UserPlus, 
  Trash2, 
  CheckCircle, 
  Clock, 
  AlertCircle 
} from 'lucide-react';

export const FamilyAssistedPage: React.FC = () => {
  const {
    familyDelegations,
    inviteFamilyMember,
    updateFamilyPermission,
    revokeFamilyMember,
  } = useAppStore();

  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteRelation, setInviteRelation] = useState<FamilyDelegation['relation']>('Parent');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !inviteName.trim()) return;

    inviteFamilyMember(inviteEmail.trim(), inviteName.trim(), inviteRelation);
    setInviteEmail('');
    setInviteName('');
    setIsInviteModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-4rem)]">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-burgundy-950 via-burgundy-900 to-amber-950 text-white mb-8 border border-gold-600/30 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>Candidate-Centric Delegation</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight">
              Family-Assisted Matrimony
            </h1>
            <p className="text-xs text-amber-100/80 mt-1 max-w-xl leading-relaxed">
              Empower parents or guardians to shortlist potential matrimonial matches while maintaining absolute candidate privacy.
            </p>
          </div>

          <button
            onClick={() => setIsInviteModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-gold-600 text-slate-950 font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <UserPlus className="w-4 h-4" />
            <span>Invite Family Member</span>
          </button>
        </div>
      </div>

      {/* Strict Privacy Guarantee Box */}
      <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200 text-xs flex items-start gap-3 mb-8">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <strong className="block text-sm font-bold mb-0.5">
            Non-Negotiable Privacy Shield
          </strong>
          <p className="leading-relaxed text-[11px] text-emerald-800 dark:text-emerald-300">
            Family delegates are strictly prohibited from viewing private 1-on-1 chat logs, voice notes, or incoming video calls. Only profile browsing and shortlist assistance can be delegated with your explicit consent.
          </p>
        </div>
      </div>

      {/* Delegations List */}
      <div className="space-y-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Active Delegates ({familyDelegations.length})
        </h3>

        {familyDelegations.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-darkbg-200 rounded-3xl border border-slate-200 dark:border-darkbg-100 text-xs text-slate-400">
            No family members currently invited. Tap "Invite Family Member" above to set up a trusted co-pilot.
          </div>
        ) : (
          familyDelegations.map((del) => (
            <div
              key={del.id}
              className="p-6 rounded-3xl bg-white dark:bg-darkbg-200 border border-slate-200 dark:border-darkbg-100 shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-darkbg-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {del.delegateName}
                    </h4>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
                      {del.relation}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{del.delegateEmail}</span>
                </div>

                <button
                  onClick={() => revokeFamilyMember(del.id)}
                  className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Revoke Access</span>
                </button>
              </div>

              {/* Granular Permission Controls */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Delegated Candidate Permissions
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200 cursor-pointer">
                    <span>Can view matrimonial profiles</span>
                    <input
                      type="checkbox"
                      checked={del.permissions.canViewProfiles}
                      onChange={(e) =>
                        updateFamilyPermission(del.id, { canViewProfiles: e.target.checked })
                      }
                      className="accent-rose-600 rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200 cursor-pointer">
                    <span>Can express interest on candidate's behalf</span>
                    <input
                      type="checkbox"
                      checked={del.permissions.canExpressInterest}
                      onChange={(e) =>
                        updateFamilyPermission(del.id, { canExpressInterest: e.target.checked })
                      }
                      className="accent-rose-600 rounded"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-darkbg-100 border border-slate-100 dark:border-darkbg-200 opacity-60 cursor-not-allowed">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Read private candidate chats (Locked)</span>
                    </span>
                    <input
                      type="checkbox"
                      disabled
                      checked={false}
                      className="rounded"
                    />
                  </label>
                </div>
              </div>

              {/* Access Audit Trail */}
              {del.auditLogs && del.auditLogs.length > 0 && (
                <div className="pt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    Recent Activity History
                  </span>
                  <div className="space-y-1">
                    {del.auditLogs.map((log, idx) => (
                      <div
                        key={idx}
                        className="text-[11px] text-slate-500 flex items-center justify-between"
                      >
                        <span>• {log.action}</span>
                        <span className="text-[10px] text-slate-400">{log.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Invite Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white dark:bg-darkbg-200 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-darkbg-100">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
              Invite Family Representative
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              They will receive a secure registration invite to co-manage matrimonial matching with read-only defaults.
            </p>

            <form onSubmit={handleSendInvite} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Representative Name
                </label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Ramesh Sharma"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Representative Email
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="family@example.com"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Relationship to You
                </label>
                <select
                  value={inviteRelation}
                  onChange={(e) => setInviteRelation(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-darkbg-100 bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white"
                >
                  <option value="Parent">Parent (Father / Mother)</option>
                  <option value="Sibling">Sibling (Brother / Sister)</option>
                  <option value="Guardian">Guardian</option>
                  <option value="Relative">Relative / Uncle / Aunt</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-burgundy-800 text-white font-bold shadow-md hover:bg-burgundy-700"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
