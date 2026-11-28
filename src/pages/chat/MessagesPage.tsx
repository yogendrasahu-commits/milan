// ====================================================================
// MILAN PLATFORM — COMPLETE REAL-TIME CHAT & MESSAGING
// 1-on-1 messaging, photo sharing, voice notes, emoji reactions,
// typing indicators, read receipts, and direct Voice/Video calling.
// ====================================================================

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Message, Conversation, Profile, DateRecommendation } from '../../types';
import { 
  Send, 
  Image, 
  Mic, 
  Smile, 
  Phone, 
  Video, 
  MoreVertical, 
  Check, 
  CheckCheck, 
  ShieldAlert, 
  UserX, 
  Trash2, 
  Volume2, 
  Sparkles,
  ArrowLeft,
  Coffee,
  Zap,
  CalendarHeart,
  MapPin,
  CheckCircle2,
  Lock,
  UserPlus,
  UserCheck,
  CheckCircle,
  XCircle,
  Gamepad2,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AIService } from '../../services/aiService';
import { AiDateConciergeModal } from '../../components/chat/AiDateConciergeModal';
import { AiDateConciergeService } from '../../services/aiDateConciergeService';
import { AiRizzWingmanDrawer } from '../../components/chat/AiRizzWingmanDrawer';
import { InChatMiniGameModal } from '../../components/chat/InChatMiniGameModal';
import { MiniGameMessageCard } from '../../components/chat/MiniGameMessageCard';
import { FirstMeetPlannerModal } from '../../components/chat/FirstMeetPlannerModal';
import { MultilingualService, SUPPORTED_LANGUAGES, SupportedLanguage } from '../../services/multilingualService';

export const MessagesPage: React.FC = () => {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    messages,
    sendMessage,
    addMessageReaction,
    initiateCall,
    unmatchUser,
    blockUser,
    reportUser,
    currentUser,
    setMapSelectedLocation,
    addNotification,
    connectionRequests,
    connectedUserIds,
    sendConnectionRequest,
    acceptConnectionRequest,
    declineConnectionRequest,
    getConnectionStatus,
    sendMiniGame,
    answerMiniGame,
    unlockedVaults,
    unlockVault,
    requestVaultAccess
  } = useAppStore();

  const navigate = useNavigate();
  const [sidebarTab, setSidebarTab] = useState<'chats' | 'requests'>('chats');
  const [inputText, setInputText] = useState('');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [recordSec, setRecordSec] = useState(0);
  const [showEmojiMenu, setShowEmojiMenu] = useState<string | null>(null);
  const [conversationMenuOpen, setConversationMenuOpen] = useState(false);
  const [showIcebreakers, setShowIcebreakers] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isFirstMeetModalOpen, setIsFirstMeetModalOpen] = useState(false);
  const [isRizzOpen, setIsRizzOpen] = useState(false);
  const [isMiniGameModalOpen, setIsMiniGameModalOpen] = useState(false);
  const [acceptedDates, setAcceptedDates] = useState<Record<string, boolean>>({});
  const [targetTranslationLang, setTargetTranslationLang] = useState<SupportedLanguage>('hi');
  const [translatedMessages, setTranslatedMessages] = useState<Record<string, string>>({});

  const handleTranslateMessage = (msgId: string, content: string) => {
    const res = MultilingualService.translateMessage(content, targetTranslationLang);
    setTranslatedMessages((prev) => ({ ...prev, [msgId]: res.translatedText }));
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const pendingRequests = connectionRequests.filter((r) => r.status === 'pending');
  const activeConv = conversations.find((c) => c.id === activeConversationId) || conversations[0];
  const currentMessages: Message[] = activeConv ? messages[activeConv.id] || [] : [];
  const isConnected = activeConv ? connectedUserIds.includes(activeConv.participant.userId) : false;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView?.({ behavior: 'smooth' });
  }, [currentMessages.length]);

  // Voice note timer simulation
  useEffect(() => {
    let interval: any;
    if (isRecordingVoice) {
      interval = setInterval(() => setRecordSec((prev) => prev + 1), 1000);
    } else {
      setRecordSec(0);
    }
    return () => clearInterval(interval);
  }, [isRecordingVoice]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !activeConv) return;

    if (!isConnected) {
      addNotification({
        title: '🔒 Connection Request Pending',
        body: `Direct messaging unlocks once ${activeConv.participant.displayName.split(' ')[0]} accepts your connection request.`,
        type: 'system',
      });
      return;
    }

    sendMessage(activeConv.id, inputText.trim(), 'text');
    setInputText('');
    setShowIcebreakers(false);
  };

  const handleSendDateInvite = (venue: DateRecommendation) => {
    if (!activeConv) return;
    if (!isConnected) {
      addNotification({
        title: '🔒 Connection Request Pending',
        body: `Please wait for connection request acceptance before planning dates.`,
        type: 'system',
      });
      return;
    }
    const inviteText = AiDateConciergeService.generateDateInviteText(venue);
    sendMessage(activeConv.id, inviteText, 'text');
    setIsConciergeOpen(false);
    addNotification({
      title: '💌 Date Invitation Sent!',
      body: `You invited ${activeConv.participant.displayName} to ${venue.name} in ${venue.city}.`,
      type: 'match',
    });
  };

  const handleAcceptDate = (msgId: string, snippet: string) => {
    if (!activeConv) return;
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E15B7E', '#800020', '#FFD700', '#10B981'],
    });
    setAcceptedDates((prev) => ({ ...prev, [msgId]: true }));
    sendMessage(
      activeConv.id,
      `🎉 I'd love to go! It's a date! Looking forward to meeting you at ${snippet} ❤️🥂`,
      'text'
    );
  };

  const handleSendVoiceNote = () => {
    if (!activeConv) return;
    if (!isConnected) {
      addNotification({
        title: '🔒 Call/Voice Locked',
        body: `Voice notes require an accepted connection request.`,
        type: 'system',
      });
      setIsRecordingVoice(false);
      return;
    }
    setIsRecordingVoice(false);
    sendMessage(activeConv.id, `Voice message (${recordSec}s)`, 'audio');
  };

  const handleSendPhoto = () => {
    if (!activeConv) return;
    if (!isConnected) {
      addNotification({
        title: '🔒 Media Locked',
        body: `Sending photos requires an accepted connection request.`,
        type: 'system',
      });
      return;
    }
    // Simulated photo upload
    sendMessage(
      activeConv.id,
      'Sent a photo 📷',
      'image',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80'
    );
  };

  const handleIcebreakerPick = (starter: string) => {
    setInputText(starter);
    setShowIcebreakers(false);
  };

  const handleUseRizz = (text: string, sendImmediately = false) => {
    if (sendImmediately) {
      if (!isConnected || !activeConv) return;
      sendMessage(activeConv.id, text, 'text');
      setIsRizzOpen(false);
    } else {
      setInputText(text);
      setIsRizzOpen(false);
    }
  };

  const handleLaunchMiniGame = (gameSession: any) => {
    if (!activeConv || !isConnected) return;
    sendMiniGame(activeConv.id, gameSession);
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-4rem)] flex overflow-hidden bg-white dark:bg-darkbg-300">
      
      {/* 1. Conversations List Sidebar */}
      <div
        className={`w-full md:w-80 lg:w-96 border-r border-slate-200 dark:border-darkbg-100 flex flex-col shrink-0 bg-slate-50/50 dark:bg-darkbg-200 ${
          activeConv && 'hidden md:flex'
        }`}
      >
        <div className="p-4 border-b border-slate-200 dark:border-darkbg-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-serif font-black text-slate-900 dark:text-white">
              Messages & Matches
            </h2>
          </div>

          {/* Facebook / Instagram Style Connection Request Tabs */}
          <div className="flex p-1 rounded-xl bg-slate-200/70 dark:bg-darkbg-100 text-xs font-bold gap-1">
            <button
              onClick={() => setSidebarTab('chats')}
              className={`flex-1 py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                sidebarTab === 'chats'
                  ? 'bg-white dark:bg-darkbg-300 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              <span>Chats</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-100 dark:bg-darkbg-200 text-slate-600 dark:text-slate-300">
                {conversations.length}
              </span>
            </button>

            <button
              onClick={() => setSidebarTab('requests')}
              className={`flex-1 py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                sidebarTab === 'requests'
                  ? 'bg-white dark:bg-darkbg-300 text-rose-600 dark:text-rose-400 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              <span>Requests</span>
              {pendingRequests.length > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-extrabold shadow-xs animate-pulse">
                  {pendingRequests.length}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-darkbg-100">
          {sidebarTab === 'requests' ? (
            pendingRequests.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 space-y-2">
                <UserCheck className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="font-semibold text-slate-600 dark:text-slate-300">No Pending Requests</p>
                <p className="text-[11px]">When someone sends you a connection request, it will appear here for your approval.</p>
              </div>
            ) : (
              pendingRequests.map((req) => (
                <div key={req.id} className="p-4 bg-white dark:bg-darkbg-200 space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={req.fromUser.avatarUrl}
                      alt={req.fromUser.displayName}
                      className="w-12 h-12 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {req.fromUser.displayName}, {req.fromUser.age}
                        </h4>
                        <span className="text-[9px] text-slate-400">{req.createdAt}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">{req.fromUser.occupation} • {req.fromUser.city}</p>
                      <span className="inline-block mt-0.5 text-[9px] uppercase font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40 px-1.5 py-0.2 rounded">
                        {req.mode} intent
                      </span>
                    </div>
                  </div>

                  {req.introNote && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-darkbg-300 p-2.5 rounded-xl border border-slate-100 dark:border-darkbg-100 italic">
                      "{req.introNote}"
                    </p>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => {
                        acceptConnectionRequest(req.id);
                        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
                        setSidebarTab('chats');
                      }}
                      className="flex-1 py-1.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-xs transition-transform active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Accept</span>
                    </button>
                    <button
                      onClick={() => declineConnectionRequest(req.id)}
                      className="py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-darkbg-100 dark:hover:bg-darkbg-300 text-slate-600 dark:text-slate-300 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Decline</span>
                    </button>
                  </div>
                </div>
              ))
            )
          ) : conversations.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No active conversations yet. Match with profiles to start chatting!
            </div>
          ) : (
            conversations.map((conv) => {
              const isActive = conv.id === activeConv?.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveConversationId(conv.id)}
                  className={`p-4 flex items-center gap-3 cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'bg-rose-50/80 dark:bg-rose-950/30 border-l-4 border-rose-500 shadow-xs'
                      : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/40 border-l-4 border-transparent'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={conv.participant.avatarUrl}
                      alt={conv.participant.displayName}
                      className="w-12 h-12 rounded-full object-cover border border-slate-200/80 dark:border-white/10 shadow-xs"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {conv.participant.displayName}
                      </h4>
                      {conv.lastMessage && (
                        <span className="text-[10px] text-slate-400">
                          {conv.lastMessage.createdAt}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {conv.lastMessage ? conv.lastMessage.content : 'Started a conversation'}
                    </p>
                  </div>

                  {conv.unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white shadow-xs">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 2. Active Chat Conversation Window */}
      {activeConv ? (
        <div className="flex-1 flex flex-col h-full bg-white dark:bg-darkbg-300">
          
          {/* Chat Header */}
          <div className="p-3.5 sm:p-4 border-b border-slate-200 dark:border-darkbg-100 flex items-center justify-between bg-white dark:bg-darkbg-200">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveConversationId(null)}
                className="md:hidden p-1.5 text-slate-600 dark:text-slate-300"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="relative">
                <img
                  src={activeConv.participant.avatarUrl}
                  alt={activeConv.participant.displayName}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span>{activeConv.participant.displayName}</span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-semibold uppercase bg-slate-100 dark:bg-darkbg-100 text-slate-600 dark:text-slate-300">
                    {activeConv.mode}
                  </span>
                </h3>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                  Online • Matches since {activeConv.mode === 'matrimony' ? 'Matrimonial Interest' : 'Mutual Like'}
                </span>
              </div>
            </div>

            {/* Direct Audio/Video Calling Buttons */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* AI Date Concierge Quick Button */}
              <button
                onClick={() => setIsConciergeOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 via-purple-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white text-xs font-bold shadow-md hover:scale-102 active:scale-95 transition-all"
                title="AI Date Concierge (Curated Cafés & Venues)"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Plan Date</span>
              </button>

              {/* Safe First Meet Planner Quick Button */}
              <button
                onClick={() => setIsFirstMeetModalOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-md hover:scale-102 active:scale-95 transition-all"
                title="Safe First Meet Planner (Verified Public Venues & Safety Check-ins)"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Safe First Meet 🛡️</span>
              </button>

              {/* Speed Chemistry Quick Link */}
              <button
                onClick={() => navigate('/speed-chemistry')}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-darkbg-100 dark:hover:bg-darkbg-200 text-purple-700 dark:text-purple-300 text-xs font-bold transition-all border border-purple-200/50 dark:border-purple-800/40"
                title="7-Minute Night Speed Chemistry"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>Speed Chemistry</span>
              </button>

              {/* In-Chat Mini Game Header Button */}
              <button
                onClick={() => setIsMiniGameModalOpen(true)}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs font-bold transition-all border border-purple-200/60 dark:border-purple-800/40"
                title="Play 2 Truths & 1 Lie or Would You Rather"
              >
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>Play Game 🎮</span>
              </button>

              {/* Multilingual Translation Language Selector */}
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/40 border border-white/10 text-xs">
                <span className="text-[10px] text-slate-400">Translate:</span>
                <select
                  value={targetTranslationLang}
                  onChange={(e) => setTargetTranslationLang(e.target.value as any)}
                  className="bg-transparent text-xs text-white outline-none cursor-pointer"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                      {l.nativeName} ({l.code.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  if (!isConnected) {
                    addNotification({
                      title: '🔒 Call Locked',
                      body: `Direct calling requires an accepted connection request with ${activeConv.participant.displayName}.`,
                      type: 'system',
                    });
                    return;
                  }
                  initiateCall(activeConv.participant, 'audio');
                }}
                className={`p-2.5 rounded-full transition-colors ${
                  isConnected 
                    ? 'text-slate-600 hover:text-burgundy-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-darkbg-100'
                    : 'text-slate-400 opacity-60 hover:bg-slate-100'
                }`}
                title={isConnected ? "Start Voice Call" : "Locked: Requires Connection Acceptance"}
              >
                <div className="relative">
                  <Phone className="w-4 h-4 text-emerald-500" />
                  {!isConnected && (
                    <Lock className="w-2.5 h-2.5 text-amber-600 absolute -top-1 -right-1" />
                  )}
                </div>
              </button>

              <button
                onClick={() => {
                  if (!isConnected) {
                    addNotification({
                      title: '🔒 Call Locked',
                      body: `Direct video calling requires an accepted connection request with ${activeConv.participant.displayName}.`,
                      type: 'system',
                    });
                    return;
                  }
                  initiateCall(activeConv.participant, 'video');
                }}
                className={`p-2.5 rounded-full transition-colors ${
                  isConnected 
                    ? 'text-slate-600 hover:text-burgundy-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-darkbg-100'
                    : 'text-slate-400 opacity-60 hover:bg-slate-100'
                }`}
                title={isConnected ? "Start Video Call" : "Locked: Requires Connection Acceptance"}
              >
                <div className="relative">
                  <Video className="w-4 h-4 text-rose-500" />
                  {!isConnected && (
                    <Lock className="w-2.5 h-2.5 text-amber-600 absolute -top-1 -right-1" />
                  )}
                </div>
              </button>

              {/* Menu Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setConversationMenuOpen(!conversationMenuOpen)}
                  className="p-2.5 rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-darkbg-100"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {conversationMenuOpen && (
                  <div className="absolute right-0 top-10 z-40 w-44 rounded-2xl bg-white dark:bg-darkbg-100 border border-slate-200 dark:border-darkbg-100 shadow-xl p-1.5 text-xs text-slate-700 dark:text-slate-200">
                    <button
                      onClick={() => {
                        unmatchUser(activeConv.matchId || '');
                        setConversationMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-darkbg-200 flex items-center gap-2"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>Unmatch</span>
                    </button>
                    <button
                      onClick={() => {
                        blockUser(activeConv.participant.userId);
                        setConversationMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-darkbg-200 flex items-center gap-2 text-rose-600"
                    >
                      <UserX className="w-3.5 h-3.5" />
                      <span>Block User</span>
                    </button>
                    <button
                      onClick={() => {
                        reportUser(activeConv.participant.userId, 'Harassment in chat');
                        setConversationMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-darkbg-200 flex items-center gap-2 text-amber-600"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Report Chat</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Connection Acceptance Privacy Gate Notice */}
          {!isConnected && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-amber-800 dark:text-amber-200 animate-in fade-in">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  <strong>Connection Request Pending:</strong> HD voice/video calling and full direct messaging unlock once {activeConv.participant.displayName.split(' ')[0]} accepts your connection request.
                </span>
              </div>
              {/* Multilingual Translation Language Selector */}
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black/40 border border-white/10 text-xs">
                <span className="text-[10px] text-slate-400">Translate:</span>
                <select
                  value={targetTranslationLang}
                  onChange={(e) => setTargetTranslationLang(e.target.value as any)}
                  className="bg-transparent text-xs text-white outline-none cursor-pointer"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                      {l.nativeName} ({l.code.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  const req = connectionRequests.find(
                    (r) =>
                      (r.fromUserId === activeConv.participant.userId && r.toUserId === currentUser.userId) ||
                      (r.fromUserId === currentUser.userId && r.toUserId === activeConv.participant.userId)
                  );
                  if (req) {
                    acceptConnectionRequest(req.id);
                  } else {
                    sendConnectionRequest(activeConv.participant);
                  }
                  confetti({ particleCount: 70, spread: 60, origin: { y: 0.5 } });
                }}
                className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold shadow-xs whitespace-nowrap active:scale-95 transition-transform shrink-0"
              >
                Accept & Connect
              </button>
            </div>
          )}

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-ivory-50/40 dark:bg-darkbg-400">
            {currentMessages.map((msg) => {
              const isMe = msg.senderId === currentUser.userId;

              if (msg.messageType === 'icebreaker') {
                return (
                  <div key={msg.id} className="py-2 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200/50">
                      {msg.content}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} group`}
                >
                  <div
                    className={`relative max-w-xs sm:max-w-md p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                      isMe
                        ? 'bg-gradient-to-r from-rose-600 to-burgundy-700 text-white rounded-tr-xs'
                        : 'bg-white dark:bg-darkbg-200 text-slate-800 dark:text-slate-100 border border-slate-200/70 dark:border-darkbg-100 rounded-tl-xs'
                    }`}
                  >
                    {/* Image Message */}
                    {msg.messageType === 'image' && msg.mediaUrl && (
                      <div className="mb-2 rounded-xl overflow-hidden shadow-xs">
                        <img
                          src={msg.mediaUrl}
                          alt="Attachment"
                          className="w-full h-44 object-cover"
                        />
                      </div>
                    )}

                    {/* Audio Note Message */}
                    {msg.messageType === 'audio' && (
                      <div className="flex items-center gap-2 py-1">
                        <Volume2 className="w-4 h-4 text-white animate-pulse" />
                        <span className="font-semibold">{msg.content}</span>
                      </div>
                    )}

                    {/* In-Chat Interactive Mini Game Card */}
                    {msg.messageType === 'mini_game' && msg.miniGameData ? (
                      <MiniGameMessageCard
                        gameData={msg.miniGameData}
                        messageId={msg.id}
                        conversationId={activeConv.id}
                        currentUser={currentUser}
                        partner={activeConv.participant}
                        onAnswer={(optId) => answerMiniGame(activeConv.id, msg.id, optId)}
                      />
                    ) : msg.content.includes('Date Invitation:') ? (
                      <div className="p-3 my-1 rounded-xl bg-gradient-to-br from-burgundy-900/90 via-slate-900 to-slate-950 border border-rose-500/30 text-white shadow-xl">
                        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-400 mb-1.5">
                          <CalendarHeart className="w-3.5 h-3.5" />
                          <span>Milan Cupid • Date Invitation</span>
                        </div>
                        <p className="text-xs font-medium text-slate-100 leading-relaxed mb-3">
                          {msg.content}
                        </p>
                        <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                          {acceptedDates[msg.id] ? (
                            <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold flex items-center gap-1.5 text-[11px] border border-emerald-500/30">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Date Accepted! 🎉</span>
                            </span>
                          ) : (
                            <button
                              onClick={() => handleAcceptDate(msg.id, 'the venue')}
                              className="px-3 py-1 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold flex items-center gap-1.5 text-[11px] shadow-md transition-transform hover:scale-105 active:scale-95"
                            >
                              <span>Accept Date 🎉</span>
                            </button>
                          )}
                          <button
                            onClick={() => navigate('/map')}
                            className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-[10px] font-semibold flex items-center gap-1 transition-colors"
                          >
                            <MapPin className="w-3 h-3 text-rose-400" />
                            <span>Map</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      msg.messageType !== 'audio' && (
                        <div>
                          <p>{msg.content}</p>
                          {translatedMessages[msg.id] && (
                            <div className="mt-2 pt-2 border-t border-white/20 text-xs text-pink-200 italic font-sans">
                              <span className="text-[10px] uppercase font-bold not-italic opacity-90">
                                🌐 {SUPPORTED_LANGUAGES.find((l) => l.code === targetTranslationLang)?.nativeName}:
                              </span>{' '}
                              {translatedMessages[msg.id]}
                            </div>
                          )}
                        </div>
                      )
                    )}

                    {/* Time & Read Receipts */}
                    <div
                      className={`flex items-center justify-end gap-1 text-[9px] mt-1 ${
                        isMe ? 'text-rose-200' : 'text-slate-400'
                      }`}
                    >
                      <span>{msg.createdAt}</span>
                      {isMe && <CheckCheck className="w-3 h-3 text-rose-300" />}
                    </div>

                    {/* Message Reactions */}
                    {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                      <div className="absolute -bottom-2 right-2 px-1.5 py-0.5 rounded-full bg-white dark:bg-darkbg-100 border border-slate-200 dark:border-slate-700 text-[10px] shadow-xs">
                        {Object.values(msg.reactions).join(' ')}
                      </div>
                    )}
                  </div>

                  {/* Reaction & Translate Quick Bar on Hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 mt-0.5 px-1">
                    {['❤️', '😂', '🔥', '👍'].map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => addMessageReaction(activeConv.id, msg.id, emoji)}
                        className="text-xs hover:scale-125 transition-transform"
                      >
                        {emoji}
                      </button>
                    ))}
                    {msg.messageType === 'text' && (
                      <button
                        type="button"
                        onClick={() => handleTranslateMessage(msg.id, msg.content)}
                        className="text-[10px] font-semibold text-slate-300 hover:text-white px-1.5 py-0.5 rounded-md bg-black/40 hover:bg-black/60 transition-colors ml-1"
                        title="Translate message to chosen language"
                      >
                        🌐 Translate
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* AI Icebreaker Drawer */}
          {showIcebreakers && (
            <div className="p-3 bg-purple-50 dark:bg-purple-950/30 border-t border-purple-200/50 flex flex-wrap gap-2 text-xs">
              <span className="w-full font-bold text-purple-800 dark:text-purple-300 flex items-center gap-1.5 text-[11px]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Suggested Conversation Starters:</span>
              </span>
              {AIService.generateIcebreaker(currentUser, activeConv.participant).map((starter, idx) => (
                <button
                  key={idx}
                  onClick={() => handleIcebreakerPick(starter)}
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-darkbg-200 text-purple-900 dark:text-purple-200 border border-purple-200 dark:border-purple-800 shadow-xs hover:bg-purple-100 text-left text-xs"
                >
                  "{starter}"
                </button>
              ))}
            </div>
          )}

          {/* AI Rizz Wingman Drawer */}
          {isRizzOpen && activeConv && (
            <AiRizzWingmanDrawer
              isOpen={isRizzOpen}
              onClose={() => setIsRizzOpen(false)}
              partner={activeConv.participant}
              onUseRizz={handleUseRizz}
            />
          )}

          {/* Bottom Chat Input Form */}
          {!isConnected ? (
            <div className="p-4 border-t border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>
                  <strong>Private Conversation:</strong> Full messaging and audio/video calling unlock once connection request is accepted.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const req = connectionRequests.find(
                    (r) =>
                      ((r.fromUserId === activeConv.participant.userId && r.toUserId === currentUser.userId) ||
                       (r.fromUserId === currentUser.userId && r.toUserId === activeConv.participant.userId)) &&
                      r.status === 'pending'
                  );
                  if (req) {
                    acceptConnectionRequest(req.id);
                  } else {
                    sendConnectionRequest(activeConv.participant);
                  }
                  confetti({ particleCount: 70, spread: 60, origin: { y: 0.5 } });
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs shadow-md active:scale-95 transition-transform whitespace-nowrap"
              >
                Accept & Unlock Chat 🤝
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSend}
              className="p-3 border-t border-slate-200 dark:border-darkbg-100 bg-white dark:bg-darkbg-200 flex items-center gap-2"
            >
              {/* AI Prompts Button */}
              <button
                type="button"
                onClick={() => {
                  setShowIcebreakers(!showIcebreakers);
                  setIsRizzOpen(false);
                }}
                className={`p-2 rounded-full transition-colors ${
                  showIcebreakers ? 'bg-purple-100 text-purple-700 dark:bg-purple-950/50' : 'text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/30'
                }`}
                title="AI Icebreaker"
              >
                <Sparkles className="w-5 h-5" />
              </button>

              {/* AI Rizz Wingman Button */}
              <button
                type="button"
                onClick={() => {
                  setIsRizzOpen(!isRizzOpen);
                  setShowIcebreakers(false);
                }}
                className={`p-2 rounded-full transition-all ${
                  isRizzOpen
                    ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/50 shadow-inner'
                    : 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30'
                }`}
                title="AI Rizz Wingman (Witty, Flirty, Smooth Openers)"
              >
                <Flame className="w-5 h-5" />
              </button>

              {/* In-Chat Mini Game Launcher */}
              <button
                type="button"
                onClick={() => setIsMiniGameModalOpen(true)}
                className="p-2 rounded-full text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                title="In-Chat Mini Game (Would You Rather / 2 Truths & 1 Lie)"
              >
                <Gamepad2 className="w-5 h-5" />
              </button>

              {/* Photo Attachment Button */}
              <button
                type="button"
                onClick={handleSendPhoto}
                className="p-2 rounded-full text-slate-500 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-darkbg-100"
                title="Send Photo"
              >
                <Image className="w-5 h-5" />
              </button>

              {/* Voice Note Record Button */}
              {isRecordingVoice ? (
                <div className="flex-1 flex items-center justify-between px-4 py-2 bg-rose-50 text-rose-700 rounded-xl text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
                    Recording voice note: {recordSec}s
                  </span>
                  <button
                    type="button"
                    onClick={handleSendVoiceNote}
                    className="text-xs text-rose-800 font-black underline"
                  >
                    Send Audio
                  </button>
                </div>
              ) : (
                <input
                  type="text"
                  placeholder="Type a thoughtful message..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-darkbg-100 bg-slate-50 dark:bg-darkbg-100 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-rose-500"
                />
              )}

              {!isRecordingVoice && (
                <button
                  type="button"
                  onClick={() => setIsRecordingVoice(true)}
                  className="p-2 rounded-full text-slate-500 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-darkbg-100"
                  title="Record Voice Note"
                >
                  <Mic className="w-5 h-5" />
                </button>
              )}

              {/* Send Button */}
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 rounded-full bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white shadow-md transition-transform hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-center p-8 text-slate-400">
          Select a match from the left sidebar to start chatting
        </div>
      )}
      {/* AI Date Concierge Modal */}
      {activeConv && (
        <AiDateConciergeModal
          isOpen={isConciergeOpen}
          onClose={() => setIsConciergeOpen(false)}
          partner={activeConv.participant}
          onSendInvite={handleSendDateInvite}
        />
      )}

      {/* In-Chat Mini Game Modal */}
      {activeConv && (
        <InChatMiniGameModal
          isOpen={isMiniGameModalOpen}
          onClose={() => setIsMiniGameModalOpen(false)}
          partner={activeConv.participant}
          currentUser={currentUser}
          onLaunchGame={handleLaunchMiniGame}
        />
      )}

      {/* Safe First Meet Planner Modal (Section 8.C) */}
      {activeConv && (
        <FirstMeetPlannerModal
          isOpen={isFirstMeetModalOpen}
          onClose={() => setIsFirstMeetModalOpen(false)}
          partner={activeConv.participant}
          conversationId={activeConv.id}
        />
      )}
    </div>
  );
};
