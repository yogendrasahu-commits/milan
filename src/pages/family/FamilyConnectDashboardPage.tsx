// ====================================================================
// MILANLY V4.0 — FAMILY CONNECT DASHBOARD (Page 11 & Section 6)
// World-Class Collaborative Matrimony with Dual Personal & Family View
// Differentiating Feature: Strict privacy invariants, no private chat access,
// no independent accept/reject, full audit trail, and zero paywalls.
// ====================================================================

import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  ShieldCheck, 
  Heart, 
  Calendar, 
  MessageSquare, 
  Lock, 
  Eye, 
  CheckCircle, 
  XCircle, 
  ThumbsUp, 
  Smile, 
  Clock, 
  Settings, 
  Trash2, 
  Share2, 
  Sparkles,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Coffee,
  Check
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { FamilyMemberType, Profile } from '../../types';

export const FamilyConnectDashboardPage: React.FC = () => {
  const { 
    currentUser,
    familyMembers, 
    familyInvitations, 
    familySuggestions, 
    sharedShortlist, 
    familyActivityLogs,
    familyIntroductions,
    familyViewMode,
    toggleFamilyViewMode,
    inviteFamilyMemberV4,
    revokeFamilyInvitation,
    revokeFamilyMemberV4,
    updateFamilyPermissionsV4,
    reviewFamilySuggestion,
    reactToShortlistItem,
    addNoteToShortlistItem,
    sendConnectionRequest
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'members' | 'suggestions' | 'shortlist' | 'activity' | 'intros'>('suggestions');
  const [activityFilter, setActivityFilter] = useState<'all' | 'permissions' | 'suggestions' | 'invites'>('all');
  
  // Invite Modal State
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteContact, setInviteContact] = useState('');
  const [inviteRelation, setInviteRelation] = useState<FamilyMemberType>('sister');
  const [inviteSuccessMsg, setInviteSuccessMsg] = useState('');

  // Comment on Shortlist state
  const [selectedShortlistId, setSelectedShortlistId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Permission settings drawer
  const [managingMemberId, setManagingMemberId] = useState<string | null>(null);

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteContact.trim()) return;

    inviteFamilyMemberV4(inviteName.trim(), inviteContact.trim(), inviteRelation);
    setInviteSuccessMsg(`Secure invitation sent to ${inviteName} via link and SMS!`);
    setInviteName('');
    setInviteContact('');
    setTimeout(() => {
      setInviteSuccessMsg('');
      setIsInviteModalOpen(false);
    }, 1800);
  };

  const handleAddComment = (shortlistId: string) => {
    if (!newCommentText.trim()) return;
    const authorName = familyViewMode === 'personal' ? `${currentUser.displayName} (You)` : 'Family Member';
    const relType = familyViewMode === 'personal' ? 'Candidate' : 'Family Member';
    addNoteToShortlistItem(shortlistId, authorName, relType, newCommentText.trim());
    setNewCommentText('');
    setSelectedShortlistId(null);
  };

  const activeManagingMember = familyMembers.find((m) => m.id === managingMemberId);

  return (
    <div className="min-h-screen milanly-bg py-8 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Family Banner & View Toggle */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#26113d]/95 via-[#1a072b]/95 to-[#26113d]/95 border border-[#d81783]/30 shadow-[0_15px_45px_rgba(0,0,0,0.7)] backdrop-blur-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d81783]/20 border border-[#d81783]/40 text-[#d81783] text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" /> Matrimony Mode • Family Connect
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-3">
                Collaborative Family Sanctuary 👨‍👩‍👧
              </h1>
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                Invite trusted parents, siblings, and guardians to suggest profiles, build shared shortlists, and discuss matrimonial prospects while retaining 100% control over private conversations and mutual requests.
              </p>
            </div>

            {/* View Mode Switcher: Personal View vs Family View */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="p-1 rounded-2xl bg-black/60 border border-white/15 flex items-center">
                <button
                  type="button"
                  onClick={() => toggleFamilyViewMode('personal')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    familyViewMode === 'personal'
                      ? 'bg-gradient-to-r from-[#d81783] to-[#ad1457] text-white shadow-[0_0_15px_rgba(216,23,131,0.5)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> Personal View
                </button>
                <button
                  type="button"
                  onClick={() => toggleFamilyViewMode('family')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    familyViewMode === 'family'
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" /> Family View
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsInviteModalOpen(true)}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-105 text-white font-bold text-xs shadow-[0_0_20px_rgba(216,23,131,0.5)] transition-all flex items-center justify-center gap-2"
              >
                <UserPlus className="w-4 h-4" /> Invite Family Member
              </button>
            </div>

          </div>

          {/* Privacy Guarantee Banner */}
          <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span><strong>Primary Ownership:</strong> You retain sole power to send or accept requests.</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#d81783] shrink-0" />
              <span><strong>Zero Chat Access:</strong> Private messages remain 100% confidential.</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-violet-400 shrink-0" />
              <span><strong>Instant Revocation:</strong> Revoke member permissions anytime with 1 click.</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'suggestions', label: 'Family Suggestions', count: familySuggestions.filter(s => s.status === 'pending_review').length, icon: <Sparkles className="w-4 h-4" /> },
            { id: 'shortlist', label: 'Shared Shortlist', count: sharedShortlist.length, icon: <Heart className="w-4 h-4" /> },
            { id: 'members', label: 'Family Circle', count: familyMembers.length, icon: <Users className="w-4 h-4" /> },
            { id: 'intros', label: 'Coordinated Intros', count: familyIntroductions.length, icon: <Coffee className="w-4 h-4" /> },
            { id: 'activity', label: 'Activity Audit Log', icon: <Clock className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#d81783] text-white shadow-[0_0_15px_rgba(216,23,131,0.4)]'
                  : 'bg-black/30 text-slate-400 hover:text-white hover:bg-black/50 border border-white/10'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-[#d81783]/20 text-[#d81783]'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab 1: Family Suggestions */}
        {activeTab === 'suggestions' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#d81783]" /> Recommended by Family Members
                </h2>
                <p className="text-xs text-slate-400">Profiles discovered and endorsed by your parents and siblings.</p>
              </div>
            </div>

            {familySuggestions.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-black/40 border border-white/10">
                <Users className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                <h3 className="text-base font-bold text-white">No Pending Suggestions</h3>
                <p className="text-xs text-slate-400 mt-1">Your family members haven't suggested any new profiles yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {familySuggestions.map((sugg) => (
                  <div key={sugg.id} className="p-6 rounded-3xl bg-[#26113d]/80 border border-white/15 hover:border-[#d81783]/50 transition-all shadow-xl space-y-4">
                    
                    {/* Endorser Badge */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#d81783]/20 border border-[#d81783] flex items-center justify-center text-[#d81783] font-bold text-xs">
                          {sugg.relationshipType.slice(0, 1).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{sugg.familyMemberName}</p>
                          <p className="text-[10px] text-slate-400">{new Date(sugg.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        sugg.status === 'accepted' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                        sugg.status === 'declined' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                        'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}>
                        {sugg.status === 'pending_review' ? 'Pending Your Review' : sugg.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Candidate Preview Card */}
                    <div className="flex gap-4">
                      <img
                        src={sugg.suggestedProfile.avatarUrl}
                        alt={sugg.suggestedProfile.displayName}
                        className="w-24 h-28 rounded-2xl object-cover shrink-0 border border-white/15"
                      />
                      <div className="space-y-1">
                        <h4 className="text-lg font-bold text-white flex items-center gap-1.5">
                          {sugg.suggestedProfile.displayName}, {sugg.suggestedProfile.age}
                          <span className="text-xs text-blue-400">✓</span>
                        </h4>
                        <p className="text-xs text-slate-300">{sugg.suggestedProfile.occupation}</p>
                        <p className="text-xs text-slate-400">{sugg.suggestedProfile.city} • {sugg.suggestedProfile.education}</p>
                        <p className="text-[11px] text-[#ff6699] font-semibold mt-1">
                          {sugg.suggestedProfile.matrimonialDetails?.familyType || 'Nuclear Family'} • {sugg.suggestedProfile.religion || 'Hindu'}
                        </p>
                      </div>
                    </div>

                    {/* Family Note */}
                    <div className="p-3 rounded-2xl bg-black/40 border border-white/10 text-xs text-slate-200 italic">
                      "{sugg.note}"
                    </div>

                    {/* Actions */}
                    {sugg.status === 'pending_review' ? (
                      <div className="flex items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            reviewFamilySuggestion(sugg.id, 'accept');
                            sendConnectionRequest(sugg.suggestedProfile);
                          }}
                          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_12px_rgba(216,23,131,0.5)] transition-all flex items-center justify-center gap-1.5"
                        >
                          <Heart className="w-3.5 h-3.5" /> Accept & Send Request
                        </button>
                        <button
                          type="button"
                          onClick={() => reviewFamilySuggestion(sugg.id, 'decline')}
                          className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 font-semibold text-xs transition-all"
                        >
                          Pass
                        </button>
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-white/5 text-center text-xs text-slate-400">
                        {sugg.status === 'accepted' ? 'Connection Request Sent to candidate.' : 'Suggestion dismissed.'}
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Shared Shortlist */}
        {activeTab === 'shortlist' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#d81783]" /> Shared Family Shortlist
              </h2>
              <p className="text-xs text-slate-400">Collaboratively review profiles, leave family notes, and react together.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sharedShortlist.map((item) => (
                <div key={item.id} className="p-6 rounded-3xl bg-[#26113d]/80 border border-white/15 space-y-4 shadow-xl">
                  
                  {/* Candidate Header */}
                  <div className="flex gap-4">
                    <img
                      src={item.profile.avatarUrl}
                      alt={item.profile.displayName}
                      className="w-24 h-28 rounded-2xl object-cover shrink-0 border border-white/15"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold text-white">{item.profile.displayName}, {item.profile.age}</h4>
                        <span className="text-[10px] text-slate-400">Added by {item.addedByName}</span>
                      </div>
                      <p className="text-xs text-slate-300">{item.profile.occupation}</p>
                      <p className="text-xs text-slate-400">{item.profile.city} • {item.profile.education}</p>
                      
                      {/* Family Reactions */}
                      <div className="flex items-center gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => reactToShortlistItem(item.id, 'fam_mem_01', 'love')}
                          className="px-2.5 py-1 rounded-full bg-[#d81783]/20 hover:bg-[#d81783]/40 border border-[#d81783]/40 text-xs flex items-center gap-1 transition-all"
                        >
                          ❤️ Love ({Object.values(item.familyReactions).filter(r => r === 'love').length})
                        </button>
                        <button
                          type="button"
                          onClick={() => reactToShortlistItem(item.id, 'fam_mem_01', 'thumbs_up')}
                          className="px-2.5 py-1 rounded-full bg-blue-500/20 hover:bg-blue-500/40 border border-blue-500/40 text-xs flex items-center gap-1 transition-all"
                        >
                          👍 Thumbs Up ({Object.values(item.familyReactions).filter(r => r === 'thumbs_up').length})
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Discussion Thread */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <h5 className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#d81783]" /> Family Discussion Notes
                    </h5>
                    {item.familyNotes.length === 0 ? (
                      <p className="text-[11px] text-slate-400 italic">No notes posted yet. Start the conversation!</p>
                    ) : (
                      <div className="space-y-2">
                        {item.familyNotes.map((note, idx) => (
                          <div key={idx} className="p-3 rounded-2xl bg-black/40 border border-white/10 text-xs">
                            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                              <span className="font-bold text-violet-300">{note.authorName}</span>
                              <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-slate-200">{note.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Add Note Form */}
                  <div className="pt-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add a family note or perspective..."
                        value={selectedShortlistId === item.id ? newCommentText : ''}
                        onChange={(e) => {
                          setSelectedShortlistId(item.id);
                          setNewCommentText(e.target.value);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddComment(item.id);
                        }}
                        className="flex-1 px-3 py-2 rounded-xl bg-black/50 border border-white/20 text-xs text-white focus:outline-none focus:border-[#d81783]"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddComment(item.id)}
                        className="px-4 py-2 rounded-xl bg-[#d81783] hover:bg-[#ad1457] text-white font-bold text-xs transition-all"
                      >
                        Post Note
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Family Circle & Permissions */}
        {activeTab === 'members' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#d81783]" /> Active Family Members ({familyMembers.length})
                </h2>
                <p className="text-xs text-slate-400">Manage permissions, invite links, and individual access controls.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsInviteModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-[#d81783] hover:bg-[#ad1457] text-white font-bold text-xs flex items-center gap-1.5"
              >
                <UserPlus className="w-4 h-4" /> Add Member
              </button>
            </div>

            {/* Active Members Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {familyMembers.map((member) => (
                <div key={member.id} className="p-6 rounded-3xl bg-[#26113d]/80 border border-white/15 space-y-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <img
                      src={member.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'}
                      alt={member.displayName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#d81783]"
                    />
                    <div>
                      <h4 className="font-bold text-white text-sm">{member.displayName}</h4>
                      <p className="text-xs text-[#ff6699] font-semibold capitalize">{member.relationshipType}</p>
                      <p className="text-[10px] text-slate-400">{member.email || member.phone}</p>
                    </div>
                  </div>

                  {/* Summary of Permissions */}
                  <div className="p-3 rounded-2xl bg-black/40 border border-white/10 text-[11px] space-y-1.5">
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Suggest Matches:</span>
                      <strong className="text-emerald-400">Allowed ✓</strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Shared Shortlist:</span>
                      <strong className="text-emerald-400">Allowed ✓</strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Private Messaging:</span>
                      <strong className="text-rose-400 font-bold">Strictly Blocked 🔒</strong>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setManagingMemberId(member.id)}
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 text-slate-300"
                    >
                      <Settings className="w-3.5 h-3.5" /> Permissions
                    </button>
                    <button
                      type="button"
                      onClick={() => revokeFamilyMemberV4(member.id)}
                      className="p-2 rounded-xl hover:bg-rose-500/20 text-rose-400 transition-colors"
                      title="Revoke Access"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pending Invitations */}
            {familyInvitations.length > 0 && (
              <div className="mt-8 space-y-4">
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Pending Family Invitations</h3>
                <div className="space-y-3">
                  {familyInvitations.map((inv) => (
                    <div key={inv.id} className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">{inv.inviteeName} ({inv.relationshipType})</p>
                        <p className="text-[11px] text-slate-400">Sent to {inv.inviteePhoneOrEmail} • Expires in 7 days</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                          {inv.status.toUpperCase()}
                        </span>
                        {inv.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => revokeFamilyInvitation(inv.id)}
                            className="text-xs text-rose-400 hover:underline font-semibold"
                          >
                            Revoke
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Coordinated Family Introductions */}
        {activeTab === 'intros' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Coffee className="w-5 h-5 text-[#d81783]" /> Coordinated Family Introductions
              </h2>
              <p className="text-xs text-slate-400">Scheduled family meetups, virtual video tea dates, and coordinated matrimonial meetings.</p>
            </div>

            <div className="space-y-4">
              {familyIntroductions.map((intro) => (
                <div key={intro.id} className="p-6 rounded-3xl bg-[#26113d]/80 border border-white/15 space-y-4 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={intro.candidateAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                        alt={intro.candidateName}
                        className="w-16 h-16 rounded-2xl object-cover border border-white/20"
                      />
                      <div>
                        <h4 className="text-lg font-bold text-white">{intro.candidateName}</h4>
                        <p className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                          <Calendar className="w-3.5 h-3.5 text-[#d81783]" />
                          {new Date(intro.scheduledDateTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                        </p>
                        <p className="text-xs text-[#ff6699] font-semibold mt-0.5">{intro.venueOrLink}</p>
                      </div>
                    </div>

                    <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold self-start sm:self-center">
                      {intro.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 text-xs text-slate-200">
                    <strong>Agenda:</strong> {intro.agenda}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span>Participating Members:</span>
                    {intro.participatingFamilyMembers.map((m, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-full bg-white/10 text-slate-200 text-[11px]">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Activity Audit Log */}
        {activeTab === 'activity' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#d81783]" /> Family Activity & Permission Audit Trail
                </h2>
                <p className="text-xs text-slate-400">Transparent timeline of member permissions, invitations, and collaborative actions.</p>
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {[
                  { id: 'all', label: 'All Events', count: familyActivityLogs.length },
                  { id: 'permissions', label: '🔒 Permissions & Security', count: familyActivityLogs.filter(l => l.activityType.includes('permission') || l.activityType.includes('revoked')).length },
                  { id: 'suggestions', label: '💌 Suggestions', count: familyActivityLogs.filter(l => l.activityType.includes('suggest') || l.activityType.includes('shortlist') || l.activityType.includes('discussion')).length },
                  { id: 'invites', label: '📨 Invites & Meetups', count: familyActivityLogs.filter(l => l.activityType.includes('invite') || l.activityType.includes('intro')).length },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActivityFilter(f.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      activityFilter === f.id
                        ? 'bg-[#d81783] text-white shadow-sm'
                        : 'bg-black/40 text-slate-400 hover:text-white border border-white/10'
                    }`}
                  >
                    <span>{f.label}</span>
                    <span className="text-[10px] opacity-75">({f.count})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {familyActivityLogs
                .filter((log) => {
                  if (activityFilter === 'permissions') {
                    return log.activityType.includes('permission') || log.activityType.includes('revoked');
                  }
                  if (activityFilter === 'suggestions') {
                    return log.activityType.includes('suggest') || log.activityType.includes('shortlist') || log.activityType.includes('discussion');
                  }
                  if (activityFilter === 'invites') {
                    return log.activityType.includes('invite') || log.activityType.includes('intro');
                  }
                  return true;
                })
                .map((log) => {
                  const isPermissionEvent = log.activityType.includes('permission') || log.activityType.includes('revoked');
                  return (
                    <div
                      key={log.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between text-xs transition-colors ${
                        isPermissionEvent
                          ? 'bg-purple-950/30 border-purple-500/40 shadow-sm'
                          : 'bg-black/40 border-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          isPermissionEvent
                            ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                            : 'bg-violet-600/20 border border-violet-500 text-violet-300'
                        }`}>
                          {isPermissionEvent ? '🔒' : '✓'}
                        </div>
                        <div>
                          <p className="font-semibold text-white">
                            <strong className={isPermissionEvent ? 'text-pink-300' : 'text-violet-300'}>
                              {log.familyMemberName}
                            </strong>: {log.description}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            {new Date(log.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded ${
                        isPermissionEvent
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold'
                          : 'bg-white/5 text-slate-400'
                      }`}>
                        {log.activityType.replace(/_/g, ' ')}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Invite Family Member Modal */}
        {isInviteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-md rounded-3xl bg-[#26113d] border border-[#d81783]/40 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-[#d81783]" /> Invite Family Member
                </h3>
                <button onClick={() => setIsInviteModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              {inviteSuccessMsg ? (
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 text-xs font-semibold text-center">
                  {inviteSuccessMsg}
                </div>
              ) : (
                <form onSubmit={handleSendInvite} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={inviteName}
                      onChange={(e) => setInviteName(e.target.value)}
                      placeholder="e.g. Aman Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/20 text-xs text-white focus:outline-none focus:border-[#d81783]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Relationship</label>
                    <select
                      value={inviteRelation}
                      onChange={(e) => setInviteRelation(e.target.value as any)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/20 text-xs text-white"
                    >
                      <option value="father">Father</option>
                      <option value="mother">Mother</option>
                      <option value="brother">Brother</option>
                      <option value="sister">Sister</option>
                      <option value="guardian">Guardian</option>
                      <option value="other">Other Trusted Relative</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number or Email</label>
                    <input
                      type="text"
                      required
                      value={inviteContact}
                      onChange={(e) => setInviteContact(e.target.value)}
                      placeholder="e.g. +91 98765 43210 or email@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/20 text-xs text-white focus:outline-none focus:border-[#d81783]"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-[11px] text-slate-300 space-y-1">
                    <p className="font-semibold text-white flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#d81783]" /> Privacy Assured
                    </p>
                    <p>They will only view public profile details and suggest candidates. Private chats are permanently blocked.</p>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsInviteModalOpen(false)}
                      className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] hover:scale-102 text-white font-bold text-xs shadow-[0_0_15px_rgba(216,23,131,0.5)]"
                    >
                      Send Secure Invite
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Member Permissions Drawer / Modal */}
        {activeManagingMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-md rounded-3xl bg-[#26113d] border border-[#d81783]/40 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Settings className="w-5 h-5 text-[#d81783]" /> Permissions: {activeManagingMember.displayName}
                </h3>
                <button onClick={() => setManagingMemberId(null)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <div className="space-y-3 text-xs">
                <label className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 cursor-pointer">
                  <span>Suggest Matrimony Profiles</span>
                  <input
                    type="checkbox"
                    checked={activeManagingMember.permissions.canSuggestMatches}
                    onChange={(e) => updateFamilyPermissionsV4(activeManagingMember.id, { canSuggestMatches: e.target.checked })}
                    className="w-4 h-4 accent-[#d81783]"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 cursor-pointer">
                  <span>Collaborate on Shared Shortlists</span>
                  <input
                    type="checkbox"
                    checked={activeManagingMember.permissions.canCreateShortlist}
                    onChange={(e) => updateFamilyPermissionsV4(activeManagingMember.id, { canCreateShortlist: e.target.checked })}
                    className="w-4 h-4 accent-[#d81783]"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 cursor-pointer">
                  <span>Coordinate Family Introductions</span>
                  <input
                    type="checkbox"
                    checked={activeManagingMember.permissions.canCoordinateIntroductions}
                    onChange={(e) => updateFamilyPermissionsV4(activeManagingMember.id, { canCoordinateIntroductions: e.target.checked })}
                    className="w-4 h-4 accent-[#d81783]"
                  />
                </label>

                {/* Permanent Locked Security Invariant */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 opacity-70">
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-rose-400" />
                    <span className="text-slate-300">Read Private Messages</span>
                  </div>
                  <strong className="text-rose-400 text-[10px] uppercase font-bold">Never Permitted</strong>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 opacity-70">
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-rose-400" />
                    <span className="text-slate-300">Accept / Reject Connection Requests</span>
                  </div>
                  <strong className="text-rose-400 text-[10px] uppercase font-bold">Primary Only</strong>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setManagingMemberId(null)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#d81783] to-[#ad1457] text-white font-bold text-xs"
                >
                  Save & Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
