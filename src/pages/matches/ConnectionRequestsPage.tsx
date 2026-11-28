// ====================================================================
// MILANLY PLATFORM — DEDICATED CONNECTION REQUESTS WORKFLOW
// Implements Section 4 of Specification:
// Step 1: Discover -> Step 2: Send -> Step 3: Notification -> Step 4: Accept/Reject
// Step 5: Mutual Connection -> Step 6: Unlock Messaging -> Step 7: Voice/Video Call
// Separate screens for: 1. Pending (Outgoing & Incoming) | 2. Accepted | 3. Rejected
// ====================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { ConnectionRequest, Profile } from '../../types';
import { 
  Heart, 
  Check, 
  X, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MessageCircle, 
  Phone, 
  Video, 
  ShieldCheck, 
  UserX, 
  AlertTriangle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ConnectionRequestsPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    currentUser, 
    connectionRequests, 
    acceptConnectionRequest, 
    declineConnectionRequest, 
    cancelConnectionRequest,
    addNotification,
    setActiveConversationId,
    conversations
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'pending' | 'accepted' | 'rejected'>('pending');
  const [filterType, setFilterType] = useState<'all' | 'incoming' | 'outgoing'>('all');

  const incomingRequests = connectionRequests.filter(r => r.toUserId === currentUser.id);
  const outgoingRequests = connectionRequests.filter(r => r.fromUserId === currentUser.id);

  const pendingList = connectionRequests.filter(r => {
    if (r.status !== 'pending') return false;
    if (filterType === 'incoming') return r.toUserId === currentUser.id;
    if (filterType === 'outgoing') return r.fromUserId === currentUser.id;
    return true;
  });

  const acceptedList = connectionRequests.filter(r => r.status === 'accepted');
  const rejectedList = connectionRequests.filter(r => r.status === 'declined');

  const handleAccept = (req: ConnectionRequest) => {
    acceptConnectionRequest(req.id);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#ff2d75', '#e01a59', '#f59e0b'],
    });
    addNotification({
      title: '🎉 Connection Request Accepted!',
      body: `You and ${req.fromUser?.displayName || 'your match'} are now connected. Private chat is unlocked!`,
      type: 'match',
    });
  };

  const handleDecline = (req: ConnectionRequest) => {
    declineConnectionRequest(req.id);
    addNotification({
      title: 'Request Declined',
      body: `You declined the connection request from ${req.fromUser?.displayName}.`,
      type: 'system',
    });
  };

  const handleCancel = (req: ConnectionRequest) => {
    cancelConnectionRequest(req.id);
    addNotification({
      title: 'Request Cancelled',
      body: 'Your pending connection request was successfully cancelled.',
      type: 'system',
    });
  };

  const handleStartChat = (req: ConnectionRequest) => {
    const partnerId = req.fromUserId === currentUser.id ? req.toUserId : req.fromUserId;
    const conv = conversations.find(c => c.participant.id === partnerId);
    if (conv) {
      setActiveConversationId(conv.id);
    }
    navigate('/messages');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6 text-white">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#ff2d75]/20">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#ff2d75] mb-1">
            <Heart className="w-4 h-4 fill-[#ff2d75]" />
            <span>Connection Request Workflow • Facebook/Instagram Style</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Connection Requests Hub
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Private chat and HD calling unlock strictly after mutual request acceptance.
          </p>
        </div>

        {/* Tab Buttons: Pending, Accepted, Rejected */}
        <div className="flex p-1 rounded-2xl bg-[#1c072e] border border-[#ff2d75]/30 text-xs font-bold gap-1">
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
              activeTab === 'pending'
                ? 'bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Pending ({pendingList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('accepted')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
              activeTab === 'accepted'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Accepted ({acceptedList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('rejected')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
              activeTab === 'rejected'
                ? 'bg-gradient-to-r from-rose-900 to-slate-800 text-rose-300 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Rejected ({rejectedList.length})</span>
          </button>
        </div>
      </div>

      {/* ====================================================================
          TAB 1: PENDING REQUESTS
          ==================================================================== */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          
          {/* Sub-Filter: Incoming vs Outgoing */}
          <div className="flex items-center gap-2">
            {(['all', 'incoming', 'outgoing'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-colors ${
                  filterType === type 
                    ? 'bg-[#ff2d75] text-white' 
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {pendingList.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#19062a]/80 border border-[#ff2d75]/20 text-slate-400 text-xs">
              <Clock className="w-8 h-8 text-[#ff2d75] mx-auto mb-2 opacity-50" />
              <p className="font-bold text-white text-sm">No Pending Requests</p>
              <p className="mt-1">When someone sends you a connection request or you send one, it will appear here.</p>
              <button
                onClick={() => navigate('/discover')}
                className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-bold shadow-md"
              >
                Discover Profiles Now
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingList.map(req => {
                const partner = req.fromUserId === currentUser.id ? req.toUser : req.fromUser;
                const isIncoming = req.toUserId === currentUser.id;

                return (
                  <div
                    key={req.id}
                    className="p-4 sm:p-5 rounded-3xl bg-[#19062a]/95 border border-[#ff2d75]/35 shadow-lg flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={partner?.avatarUrl || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'}
                            alt={partner?.displayName || 'User'}
                            className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#ff2d75]"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h3 className="text-sm font-black text-white">{partner?.displayName}</h3>
                              {partner?.verifiedBadges?.govtId && (
                                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                              )}
                            </div>
                            <p className="text-xs text-slate-300 font-medium">
                              {partner?.age} Yrs • {partner?.city}
                            </p>
                            <span className="text-[10px] text-pink-300 block mt-0.5">
                              {partner?.occupation}
                            </span>
                          </div>
                        </div>

                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
                          isIncoming 
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        }`}>
                          {isIncoming ? 'Incoming' : 'Sent by You'}
                        </span>
                      </div>

                      {/* Intro Note */}
                      <div className="mt-3 p-3 rounded-2xl bg-[#240838] border border-white/5 text-xs text-slate-200">
                        <p className="italic">"{req.introNote || 'Sent you a connection request on Milanly.'}"</p>
                        <span className="text-[9px] text-slate-400 block mt-1">Requested {req.createdAt || 'recently'}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
                      {isIncoming ? (
                        <>
                          <button
                            onClick={() => handleAccept(req)}
                            className="flex-1 py-2 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white text-xs font-black shadow-md flex items-center justify-center gap-1.5 hover:scale-102 transition-all"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Accept 🤝</span>
                          </button>
                          <button
                            onClick={() => handleDecline(req)}
                            className="flex-1 py-2 rounded-full border border-white/20 hover:bg-white/10 text-slate-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Decline</span>
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleCancel(req)}
                          className="w-full py-2 rounded-full border border-rose-500/40 text-rose-300 hover:bg-rose-950/30 text-xs font-bold transition-all text-center"
                        >
                          Cancel Pending Request
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          TAB 2: ACCEPTED CONNECTIONS
          ==================================================================== */}
      {activeTab === 'accepted' && (
        <div className="space-y-4">
          {acceptedList.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#19062a]/80 border border-emerald-500/20 text-slate-400 text-xs">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-50" />
              <p className="font-bold text-white text-sm">No Accepted Connections Yet</p>
              <p className="mt-1">When requests are accepted, mutual connections will appear here with full chat & calling unlocked.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {acceptedList.map(req => {
                const partner = req.fromUserId === currentUser.id ? req.toUser : req.fromUser;

                return (
                  <div
                    key={req.id}
                    className="p-4 sm:p-5 rounded-3xl bg-[#19062a]/95 border border-emerald-500/35 shadow-lg flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={partner?.avatarUrl || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'}
                        alt={partner?.displayName || 'User'}
                        className="w-14 h-14 rounded-2xl object-cover ring-2 ring-emerald-400"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-black text-white">{partner?.displayName}</h3>
                          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black bg-emerald-500/20 text-emerald-300">
                            Connected ✓
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 font-medium">
                          {partner?.age} Yrs • {partner?.city}
                        </p>
                        <span className="text-[10px] text-emerald-300 block mt-0.5">
                          Private messaging & calling unlocked
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleStartChat(req)}
                        className="p-2.5 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#c2185b] text-white shadow-md hover:scale-105 transition-all"
                        title="Open Chat"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          TAB 3: REJECTED REQUESTS HISTORY
          ==================================================================== */}
      {activeTab === 'rejected' && (
        <div className="space-y-4">
          {rejectedList.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#19062a]/80 border border-white/10 text-slate-400 text-xs">
              <XCircle className="w-8 h-8 text-slate-500 mx-auto mb-2 opacity-50" />
              <p className="font-bold text-white text-sm">No Rejected Requests</p>
              <p className="mt-1">Declined requests are safely archived here with zero chat access.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/10 rounded-3xl bg-[#19062a]/90 border border-white/10 p-4">
              {rejectedList.map(req => {
                const partner = req.fromUserId === currentUser.id ? req.toUser : req.fromUser;

                return (
                  <div key={req.id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={partner?.avatarUrl || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'}
                        alt={partner?.displayName || 'User'}
                        className="w-10 h-10 rounded-full object-cover opacity-60"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-300">{partner?.displayName}</h4>
                        <p className="text-[10px] text-slate-500">{partner?.city} • Request Declined</p>
                      </div>
                    </div>

                    <span className="text-[10px] text-rose-400 font-bold px-2 py-0.5 rounded-full bg-rose-950/40 border border-rose-800/30">
                      Declined • Chat Locked
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
