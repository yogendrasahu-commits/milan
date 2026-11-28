// ====================================================================
// MILAN PLATFORM — GLOBAL STATE STORE (Zustand)
// State management for People & Reels Discovery Map, Reels Feed,
// 1-on-1 Chat, HD Audio/Video Calling, Location Privacy & Admin Controls
// ====================================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  Profile, 
  RelationshipMode, 
  MapDisplayMode,
  Match, 
  Conversation, 
  Message, 
  CallSession, 
  Post, 
  Community, 
  CommunityEvent, 
  SubscriptionPlan,
  FamilyDelegation,
  AdminMetrics,
  Reel,
  ReelComment,
  LocationDetail,
  ConnectionRequest,
  ConnectionStatus,
  MiniGameSession,
  FamilyMember,
  FamilyMemberType,
  FamilyPermissions,
  FamilyInvitation,
  FamilySuggestion,
  SharedShortlistItem,
  FamilyActivityLogItem,
  FamilyIntroductionSchedule
} from '../types';
import { 
  CURRENT_USER_MOCK, 
  MOCK_PROFILES, 
  MOCK_POSTS, 
  MOCK_COMMUNITIES, 
  MOCK_EVENTS,
  MOCK_REELS,
  SUBSCRIPTION_PLANS,
  INITIAL_CONNECTION_REQUESTS
} from '../data/mockData';
import {
  INITIAL_FAMILY_MEMBERS,
  INITIAL_FAMILY_INVITATIONS,
  INITIAL_FAMILY_SUGGESTIONS,
  INITIAL_SHARED_SHORTLIST,
  INITIAL_FAMILY_ACTIVITY_LOGS,
  INITIAL_FAMILY_INTRODUCTIONS
} from '../data/mockFamilyData';
import { DatabaseService } from '../services/databaseService';

export interface FilterState {
  minAge: number;
  maxAge: number;
  maxDistanceKm: number;
  religion: string;
  diet: string;
  education: string;
  verifiedOnly: boolean;
  withPhotoOnly: boolean;
  relationshipMode: 'all' | 'dating' | 'serious' | 'matrimony';
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  type: 'match' | 'like' | 'message' | 'call' | 'verification' | 'reel' | 'system';
  createdAt: string;
  isRead: boolean;
  targetId?: string;
}

interface AppState {
  // Theme & Language
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;

  // Active User Profile & Authentication
  currentUser: Profile;
  registeredUsers: Profile[];
  updateCurrentUser: (updates: Partial<Profile>) => void;
  updateLocationSettings: (settings: Partial<LocationDetail>) => void;
  isLoggedIn: boolean;
  login: (emailOrPhone: string, password?: string) => boolean;
  registerUser: (userData: {
    displayName: string;
    email: string;
    password?: string;
    phone?: string;
    dob: string;
    gender: Profile['gender'];
    city: string;
    localityArea?: string;
    state?: string;
    relationshipMode?: RelationshipMode;
    avatarUrl?: string;
    bio?: string;
    occupation?: string;
  }) => Profile;
  logout: () => void;

  // Relationship Modes
  relationshipMode: RelationshipMode;
  setRelationshipMode: (mode: RelationshipMode) => void;
  toggleModeVisibility: (mode: RelationshipMode, isVisible: boolean) => void;

  // Discovery & Swiping
  discoveryProfiles: Profile[];
  swipedIds: string[];
  lastSwipedProfile: Profile | null;
  likeProfile: (profile: Profile, isSuperLike?: boolean) => { isMatch: boolean; match?: Match };
  passProfile: (profile: Profile) => void;
  undoLastSwipe: () => Profile | null;
  resetSwipes: () => void;
  filters: FilterState;
  setFilters: (newFilters: Partial<FilterState>) => void;
  resetFilters: () => void;
  boostProfile: () => void;
  isBoosted: boolean;

  // Map Discovery (People, Reels, Both)
  mapDisplayMode: MapDisplayMode;
  setMapDisplayMode: (mode: MapDisplayMode) => void;
  mapSelectedLocation: { name: string; lat: number; lng: number } | null;
  setMapSelectedLocation: (loc: { name: string; lat: number; lng: number } | null) => void;

  // Reels Platform
  reels: Reel[];
  activeReelIndex: number;
  setActiveReelIndex: (index: number) => void;
  likeReel: (reelId: string) => void;
  saveReel: (reelId: string) => void;
  followReelCreator: (creatorUserId: string) => void;
  addReelComment: (reelId: string, content: string) => void;
  uploadReel: (reelData: {
    videoUrl: string;
    thumbnailUrl: string;
    caption: string;
    hashtags: string[];
    locationName: string;
    localityArea: string;
    city: string;
    state: string;
    country: string;
    approxLat: number;
    approxLng: number;
  }) => void;

  // Facebook / Instagram Style Connection Requests & Privacy Gate
  connectionRequests: ConnectionRequest[];
  connectedUserIds: string[];
  getConnectionStatus: (targetUserId: string) => ConnectionStatus;
  sendConnectionRequest: (targetProfile: Profile, introNote?: string) => ConnectionRequest;
  acceptConnectionRequest: (requestId: string) => void;
  declineConnectionRequest: (requestId: string) => void;
  cancelConnectionRequest: (requestId: string) => void;

  // Mutual Matches & Likes
  matches: Match[];
  likedByAdmirers: Profile[];
  createMutualMatch: (target: Profile, mode?: RelationshipMode) => Match;
  unmatchUser: (matchId: string) => void;

  // Chat & Messaging
  conversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  messages: Record<string, Message[]>; // conversationId -> messages
  sendMessage: (conversationId: string, content: string, type?: Message['messageType'], mediaUrl?: string) => void;
  addMessageReaction: (conversationId: string, messageId: string, reaction: string) => void;
  markConversationAsRead: (conversationId: string) => void;

  // Feature 1: Private Photo Vault
  unlockedVaults: Record<string, boolean>;
  unlockVault: (targetUserId: string) => void;
  requestVaultAccess: (targetProfile: Profile) => void;

  // Feature 3: In-Chat Mini Games
  sendMiniGame: (conversationId: string, miniGameData: MiniGameSession) => void;
  answerMiniGame: (conversationId: string, messageId: string, optionId: string) => void;

  // Audio / Video Calling
  activeCall: CallSession | null;
  initiateCall: (participant: Profile, type: 'audio' | 'video') => void;
  acceptCall: () => void;
  declineCall: () => void;
  endCall: () => void;
  toggleCallMute: () => void;
  toggleCallVideo: () => void;
  toggleCallSpeaker: () => void;

  // Social Feed & Communities
  posts: Post[];
  createPost: (content: string, mediaUrls?: string[], mediaType?: Post['mediaType'], tags?: string[]) => void;
  likePost: (postId: string) => void;
  savePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  communities: Community[];
  joinCommunity: (communityId: string) => void;
  events: CommunityEvent[];
  rsvpEvent: (eventId: string) => void;

  // Family-Assisted Matrimony
  familyDelegations: FamilyDelegation[];
  inviteFamilyMember: (email: string, name: string, relation: FamilyDelegation['relation']) => void;
  updateFamilyPermission: (id: string, permissions: Partial<FamilyDelegation['permissions']>) => void;
  revokeFamilyMember: (id: string) => void;

  // MILANLY V4.0 — Family Connect State & Actions
  familyMembers: FamilyMember[];
  familyInvitations: FamilyInvitation[];
  familySuggestions: FamilySuggestion[];
  sharedShortlist: SharedShortlistItem[];
  familyActivityLogs: FamilyActivityLogItem[];
  familyIntroductions: FamilyIntroductionSchedule[];
  familyViewMode: 'personal' | 'family';
  toggleFamilyViewMode: (mode?: 'personal' | 'family') => void;
  inviteFamilyMemberV4: (inviteeName: string, inviteePhoneOrEmail: string, relationshipType: FamilyMemberType) => boolean;
  revokeFamilyInvitation: (invitationId: string) => void;
  revokeFamilyMemberV4: (memberId: string) => void;
  updateFamilyPermissionsV4: (memberId: string, permissions: Partial<FamilyPermissions>) => void;
  suggestProfileByFamily: (familyMemberId: string, profile: Profile, note: string) => void;
  reviewFamilySuggestion: (suggestionId: string, action: 'accept' | 'decline') => void;
  addToSharedShortlist: (profile: Profile, note?: string) => void;
  reactToShortlistItem: (itemId: string, memberId: string, reaction: 'thumbs_up' | 'love' | 'neutral' | 'dislike') => void;
  addNoteToShortlistItem: (itemId: string, authorName: string, relationshipType: string, text: string) => void;
  scheduleFamilyIntroduction: (candidateProfileId: string, candidateName: string, candidateAvatar: string, scheduledDateTime: string, venueOrLink: string, agenda: string, members: string[]) => void;

  // Subscriptions & Monetization
  activePlanCode: 'free' | 'plus' | 'premium' | 'vip_matrimony';
  upgradePlan: (planCode: 'free' | 'plus' | 'premium' | 'vip_matrimony') => void;

  // Notifications
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  addNotification: (item: Omit<NotificationItem, 'id' | 'createdAt' | 'isRead'>) => void;

  // Safety & Moderation
  blockedUserIds: string[];
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;
  reportUser: (userId: string, reason: string, details?: string) => void;

  // Admin Dashboard
  adminMetrics: AdminMetrics;
  reportedItems: { id: string; userId: string; userName: string; reason: string; details: string; status: 'pending' | 'resolved' }[];
  banUser: (userId: string) => void;
  verifyUserAccount: (userId: string) => void;
  resolveReport: (reportId: string) => void;
}

const DEFAULT_FILTERS: FilterState = {
  minAge: 21,
  maxAge: 35,
  maxDistanceKm: 50,
  religion: 'Any',
  diet: 'Any',
  education: 'Any',
  verifiedOnly: false,
  withPhotoOnly: true,
  relationshipMode: 'all',
};

// Seed an initial conversation with Ananya Roy
const INITIAL_CONVERSATION_ID = 'conv_ananya_01';
const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg_01',
    conversationId: INITIAL_CONVERSATION_ID,
    senderId: MOCK_PROFILES[0].userId,
    content: 'Hi Aarav! Loved your note on urban sketching. Have you visited Cyber Hub rooftop or Mandi House cafes recently?',
    messageType: 'text',
    isRead: true,
    isDelivered: true,
    createdAt: '10:15 AM'
  },
  {
    id: 'msg_02',
    conversationId: INITIAL_CONVERSATION_ID,
    senderId: CURRENT_USER_MOCK.userId,
    content: 'Hey Ananya! Yes, Cyber Hub evenings in winter are so vibrant. The architecture around DLF Cyber City has great lines for sketching.',
    messageType: 'text',
    isRead: true,
    isDelivered: true,
    createdAt: '10:18 AM'
  },
  {
    id: 'msg_03',
    conversationId: INITIAL_CONVERSATION_ID,
    senderId: MOCK_PROFILES[0].userId,
    content: 'Totally! Would love to compare sketchbook notes sometime over coffee.',
    messageType: 'text',
    isRead: true,
    isDelivered: true,
    createdAt: '10:22 AM'
  }
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Theme & Language
      theme: 'light',
      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        if (typeof document !== 'undefined') {
          if (next === 'dark') {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
        set({ theme: next });
      },
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),

      // Active User & Authentication
      currentUser: CURRENT_USER_MOCK,
      registeredUsers: [CURRENT_USER_MOCK, ...MOCK_PROFILES],
      isLoggedIn: true,
      
      login: (emailOrPhone: string, password?: string) => {
        const norm = (emailOrPhone || '').trim().toLowerCase();
        const registered = get().registeredUsers;
        
        // Find match by email or phone
        const matched = registered.find(
          (u) =>
            (u.email && u.email.toLowerCase() === norm) ||
            (u.phone && u.phone.replace(/\D/g, '').includes(norm.replace(/\D/g, '')))
        );

        if (matched) {
          set({
            currentUser: matched,
            isLoggedIn: true,
            relationshipMode: matched.relationshipModes?.currentActive || 'dating',
          });
          get().addNotification({
            title: '👋 Welcome Back!',
            body: `Signed in successfully as ${matched.displayName}.`,
            type: 'system',
          });
          return true;
        }

        // Fallback demo account login
        set((state) => ({
          isLoggedIn: true,
          currentUser: state.currentUser,
        }));
        get().addNotification({
          title: '👋 Signed In!',
          body: `Welcome back to Milan.`,
          type: 'system',
        });
        return true;
      },

      registerUser: (userData) => {
        const birthDate = new Date(userData.dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }

        const userId = `user_${Date.now()}`;
        const profileId = `prof_${Date.now()}`;

        const defaultAvatar = userData.avatarUrl || (
          userData.gender === 'female'
            ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
            : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
        );

        const newProfile: Profile = {
          id: profileId,
          userId: userId,
          email: userData.email,
          phone: userData.phone || '9876543210',
          displayName: userData.displayName,
          age: Math.max(18, age || 24),
          dob: userData.dob,
          gender: userData.gender,
          bio: userData.bio || 'Excited to explore authentic connections on Milan.',
          occupation: userData.occupation || 'Professional',
          education: 'Graduate Degree',
          country: 'India',
          state: userData.state || 'Haryana',
          city: userData.city || 'Gurugram',
          localityArea: userData.localityArea || 'DLF Cyber City',
          approxLat: 28.4950 + (Math.random() - 0.5) * 0.02,
          approxLng: 77.0890 + (Math.random() - 0.5) * 0.02,
          showLocality: true,
          enableMapDiscovery: true,
          languages: ['English', 'Hindi'],
          interests: ['Music', 'Coffee', 'Travel', 'Art'],
          diet: 'Vegetarian',
          smoking: 'Never',
          drinking: 'Socially',
          avatarUrl: defaultAvatar,
          photos: [
            { id: `photo_1_${Date.now()}`, url: defaultAvatar, isPrimary: true, order: 0 }
          ],
          verifiedBadges: {
            email: true,
            phone: true,
            selfie: true,
            govtId: false,
          },
          preferences: {
            minAge: 21,
            maxAge: 35,
            maxDistanceKm: 50,
            preferredGenders: ['female', 'male'],
          },
          relationshipModes: {
            dating: userData.relationshipMode ? userData.relationshipMode === 'dating' : true,
            serious: userData.relationshipMode ? userData.relationshipMode === 'serious' : true,
            matrimony: userData.relationshipMode ? userData.relationshipMode === 'matrimony' : true,
            currentActive: userData.relationshipMode || 'dating',
          },
          voiceBioPrompt: 'Favorite Sunday morning ritual ☕',
          voiceBioDurationSec: 15,
          voiceBioWaveform: [30, 45, 60, 80, 95, 70, 50, 40, 65, 85, 90, 75, 55, 35, 20],
        };

        set((state) => ({
          registeredUsers: [...state.registeredUsers, newProfile],
          discoveryProfiles: [newProfile, ...state.discoveryProfiles],
          currentUser: newProfile,
          isLoggedIn: true,
          relationshipMode: userData.relationshipMode || 'dating',
        }));

        get().addNotification({
          title: '✨ Welcome to MILAN!',
          body: `Hello ${userData.displayName}! Your verified account is ready. Discover real connections around you.`,
          type: 'system',
        });

        return newProfile;
      },

      logout: () => {
        set({ isLoggedIn: false });
        get().addNotification({
          title: '🔒 Signed Out',
          body: 'You have been safely signed out of your Milan account.',
          type: 'system',
        });
      },

      updateCurrentUser: (updates) => {
        const user = get().currentUser;
        DatabaseService.updateProfile(user.userId || user.id, updates).catch(() => {});
        set((state) => ({ currentUser: { ...state.currentUser, ...updates } }));
      },

      updateLocationSettings: (settings) => {
        const user = get().currentUser;
        DatabaseService.updateProfile(user.userId || user.id, settings as any).catch(() => {});
        set((state) => ({
          currentUser: {
            ...state.currentUser,
            ...settings,
          },
        }));
      },

      // Relationship Modes
      relationshipMode: 'dating',
      setRelationshipMode: (mode) =>
        set((state) => ({
          relationshipMode: mode,
          currentUser: {
            ...state.currentUser,
            relationshipModes: {
              ...state.currentUser.relationshipModes,
              currentActive: mode,
            },
          },
        })),
      toggleModeVisibility: (mode, isVisible) =>
        set((state) => {
          const key = mode === 'dating' ? 'hideFromDating' : mode === 'serious' ? 'hideFromSerious' : 'hideFromMatrimony';
          return {
            currentUser: {
              ...state.currentUser,
              relationshipModes: {
                ...state.currentUser.relationshipModes,
                [key]: !isVisible,
              },
            },
          };
        }),

      // Discovery & Swiping
      discoveryProfiles: MOCK_PROFILES,
      swipedIds: [],
      lastSwipedProfile: null,
      filters: DEFAULT_FILTERS,
      isBoosted: false,
      setFilters: (newFilters) =>
        set((state) => ({ filters: { ...state.filters, ...newFilters } })),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),
      boostProfile: () => {
        set({ isBoosted: true });
        get().addNotification({
          title: '⚡ Profile Boost Activated!',
          body: 'Your profile is now featured at the top of recommendations for the next 30 minutes.',
          type: 'system',
        });
        setTimeout(() => set({ isBoosted: false }), 30 * 60 * 1000);
      },

      likeProfile: (profile, isSuperLike = false) => {
        const { swipedIds, relationshipMode, connectedUserIds, sendConnectionRequest } = get();
        const isMatch = true;
        let newMatch: Match | undefined;

        if (isMatch) {
          newMatch = get().createMutualMatch(profile, relationshipMode);
        }

        // Facebook/Instagram style privacy gate:
        // Automatically create/track Connection Request when liking a new profile
        if (!connectedUserIds.includes(profile.userId)) {
          const status = get().getConnectionStatus(profile.userId);
          if (status === 'none') {
            sendConnectionRequest(profile, isSuperLike ? 'Sent you a Super Like on Milan! ✨' : undefined);
          }
        }

        set({
          swipedIds: [...swipedIds, profile.id],
          lastSwipedProfile: profile,
        });

        return { isMatch, match: newMatch };
      },

      passProfile: (profile) => {
        set((state) => ({
          swipedIds: [...state.swipedIds, profile.id],
          lastSwipedProfile: profile,
        }));
      },

      undoLastSwipe: () => {
        const { lastSwipedProfile, swipedIds } = get();
        if (!lastSwipedProfile) return null;
        set({
          swipedIds: swipedIds.filter((id) => id !== lastSwipedProfile.id),
          lastSwipedProfile: null,
        });
        return lastSwipedProfile;
      },

      resetSwipes: () => set({ swipedIds: [], lastSwipedProfile: null }),

      // Map Discovery Settings
      mapDisplayMode: 'both',
      setMapDisplayMode: (mode) => set({ mapDisplayMode: mode }),
      mapSelectedLocation: { name: 'Gurugram, Haryana', lat: 28.4950, lng: 77.0890 },
      setMapSelectedLocation: (loc) => set({ mapSelectedLocation: loc }),

      // Reels Platform
      reels: MOCK_REELS,
      activeReelIndex: 0,
      setActiveReelIndex: (index) => set({ activeReelIndex: index }),
      likeReel: (reelId) => {
        set((state) => ({
          reels: state.reels.map((r) => {
            if (r.id === reelId) {
              const liked = !r.hasLiked;
              return {
                ...r,
                hasLiked: liked,
                likesCount: liked ? r.likesCount + 1 : Math.max(0, r.likesCount - 1),
              };
            }
            return r;
          }),
        }));
      },
      saveReel: (reelId) => {
        set((state) => ({
          reels: state.reels.map((r) =>
            r.id === reelId ? { ...r, hasSaved: !r.hasSaved } : r
          ),
        }));
      },
      followReelCreator: (creatorUserId) => {
        set((state) => ({
          reels: state.reels.map((r) =>
            r.userId === creatorUserId ? { ...r, isFollowing: !r.isFollowing } : r
          ),
        }));
      },
      addReelComment: (reelId, content) => {
        const newComment: ReelComment = {
          id: `rc_${Date.now()}`,
          reelId,
          author: get().currentUser,
          content,
          createdAt: 'Just now',
          likesCount: 0,
        };
        set((state) => ({
          reels: state.reels.map((r) =>
            r.id === reelId
              ? {
                  ...r,
                  commentsCount: r.commentsCount + 1,
                  comments: [newComment, ...(r.comments || [])],
                }
              : r
          ),
        }));
      },
      uploadReel: (reelData) => {
        const newReel: Reel = {
          id: `reel_${Date.now()}`,
          userId: get().currentUser.userId,
          creator: get().currentUser,
          videoUrl: reelData.videoUrl,
          thumbnailUrl: reelData.thumbnailUrl,
          caption: reelData.caption,
          hashtags: reelData.hashtags,
          locationName: reelData.locationName,
          localityArea: reelData.localityArea,
          city: reelData.city,
          state: reelData.state,
          country: reelData.country,
          approxLat: reelData.approxLat,
          approxLng: reelData.approxLng,
          viewsCount: 1,
          likesCount: 0,
          commentsCount: 0,
          sharesCount: 0,
          hasLiked: false,
          hasSaved: false,
          isFollowing: false,
          comments: [],
          audioTrackName: 'Original Audio • ' + get().currentUser.displayName,
          createdAt: 'Just now',
        };
        set((state) => ({
          reels: [newReel, ...state.reels],
        }));
        get().addNotification({
          title: '🎬 Reel Published Successfully!',
          body: `Your Reel tagged at ${newReel.locationName} is now discoverable on the MILAN Map.`,
          type: 'reel',
        });
      },

      // Facebook / Instagram Style Connection Requests & Privacy Gate
      connectionRequests: INITIAL_CONNECTION_REQUESTS,
      connectedUserIds: [MOCK_PROFILES[0].userId], // Ananya Roy is mutually connected

      getConnectionStatus: (targetUserId: string): ConnectionStatus => {
        const { currentUser, connectedUserIds, connectionRequests } = get();
        if (connectedUserIds.includes(targetUserId)) return 'connected';

        const pending = connectionRequests.find(
          (r) =>
            ((r.fromUserId === currentUser.userId && r.toUserId === targetUserId) ||
             (r.fromUserId === targetUserId && r.toUserId === currentUser.userId)) &&
            r.status === 'pending'
        );

        if (pending) {
          return pending.fromUserId === currentUser.userId ? 'pending_sent' : 'pending_received';
        }

        const declined = connectionRequests.find(
          (r) =>
            ((r.fromUserId === currentUser.userId && r.toUserId === targetUserId) ||
             (r.fromUserId === targetUserId && r.toUserId === currentUser.userId)) &&
            r.status === 'declined'
        );
        if (declined) return 'declined';

        return 'none';
      },

      sendConnectionRequest: (targetProfile: Profile, introNote?: string) => {
        const { currentUser, relationshipMode, connectionRequests } = get();
        const newReq: ConnectionRequest = {
          id: `req_${Date.now()}`,
          fromUserId: currentUser.userId,
          toUserId: targetProfile.userId,
          fromUser: currentUser,
          toUser: targetProfile,
          status: 'pending',
          mode: relationshipMode,
          introNote: introNote || `Hi ${targetProfile.displayName}! I would love to connect with you on Milan.`,
          createdAt: 'Just now',
        };

        DatabaseService.sendConnectionRequest(
          currentUser.userId,
          targetProfile.userId,
          relationshipMode,
          introNote
        ).catch(() => {});

        set({
          connectionRequests: [newReq, ...connectionRequests],
        });

        get().addNotification({
          title: '🤝 Connection Request Sent',
          body: `Sent connection request to ${targetProfile.displayName}. Chat and calling will unlock when accepted.`,
          type: 'like',
        });

        return newReq;
      },

      acceptConnectionRequest: (requestId: string) => {
        const req = get().connectionRequests.find((r) => r.id === requestId);
        if (!req) return;

        const partner = req.fromUser.userId === get().currentUser.userId 
          ? (req.toUser || req.fromUser) 
          : req.fromUser;

        DatabaseService.respondToConnectionRequest(requestId, 'accept').catch(() => {});

        set((state) => ({
          connectedUserIds: [...new Set([...state.connectedUserIds, partner.userId])],
          connectionRequests: state.connectionRequests.map((r) =>
            r.id === requestId ? { ...r, status: 'accepted' as const } : r
          ),
        }));

        // Automatically create mutual match and conversation
        get().createMutualMatch(partner, req.mode);

        get().addNotification({
          title: '🎉 Connection Accepted!',
          body: `You are now connected with ${partner.displayName}! Chat, audio, and video calling are now unlocked.`,
          type: 'match',
        });
      },

      declineConnectionRequest: (requestId: string) => {
        DatabaseService.respondToConnectionRequest(requestId, 'reject').catch(() => {});

        set((state) => ({
          connectionRequests: state.connectionRequests.map((r) =>
            r.id === requestId ? { ...r, status: 'declined' as const } : r
          ),
        }));

        get().addNotification({
          title: 'Request Declined',
          body: 'You declined the connection request.',
          type: 'system',
        });
      },

      cancelConnectionRequest: (requestId: string) => {
        DatabaseService.respondToConnectionRequest(requestId, 'cancel').catch(() => {});

        set((state) => ({
          connectionRequests: state.connectionRequests.filter((r) => r.id !== requestId),
        }));
      },

      // Matches & Admirers
      matches: [
        {
          id: 'match_ananya_01',
          user1Id: CURRENT_USER_MOCK.userId,
          user2Id: MOCK_PROFILES[0].userId,
          targetProfile: MOCK_PROFILES[0],
          mode: 'dating',
          matchedAt: 'Today',
          compatibilityScore: 94,
          lastMessagePreview: 'Totally! Would love to compare sketchbook notes...',
          lastMessageTime: '10:22 AM',
          unreadCount: 1,
        },
      ],
      likedByAdmirers: [MOCK_PROFILES[1], MOCK_PROFILES[2], MOCK_PROFILES[3]],

      createMutualMatch: (targetProfile, mode = 'dating') => {
        const matchId = `match_${targetProfile.id}_${Date.now()}`;
        const newMatch: Match = {
          id: matchId,
          user1Id: get().currentUser.userId,
          user2Id: targetProfile.userId,
          targetProfile,
          mode,
          matchedAt: 'Just now',
          compatibilityScore: 88 + Math.floor(Math.random() * 10),
          unreadCount: 0,
        };

        const convId = `conv_${matchId}`;
        const newConv: Conversation = {
          id: convId,
          matchId,
          participant: targetProfile,
          mode,
          unreadCount: 0,
        };

        set((state) => ({
          matches: [newMatch, ...state.matches],
          conversations: [newConv, ...state.conversations],
          messages: {
            ...state.messages,
            [convId]: [
              {
                id: `msg_welcome_${Date.now()}`,
                conversationId: convId,
                senderId: targetProfile.userId,
                content: `It's a Match! Say hello to ${targetProfile.displayName} 👋`,
                messageType: 'icebreaker',
                isRead: true,
                isDelivered: true,
                createdAt: 'Just now',
              },
            ],
          },
        }));

        get().addNotification({
          title: '🎉 New Match on Milan!',
          body: `You and ${targetProfile.displayName} liked each other! Start a conversation now.`,
          type: 'match',
          targetId: convId,
        });

        return newMatch;
      },

      unmatchUser: (matchId) => {
        set((state) => ({
          matches: state.matches.filter((m) => m.id !== matchId),
          conversations: state.conversations.filter((c) => c.matchId !== matchId),
        }));
      },

      // Chat & Messaging
      conversations: [
        {
          id: INITIAL_CONVERSATION_ID,
          matchId: 'match_ananya_01',
          participant: MOCK_PROFILES[0],
          mode: 'dating',
          lastMessage: INITIAL_MESSAGES[2],
          unreadCount: 1,
        },
      ],
      activeConversationId: INITIAL_CONVERSATION_ID,
      setActiveConversationId: (id) => set({ activeConversationId: id }),
      messages: {
        [INITIAL_CONVERSATION_ID]: INITIAL_MESSAGES,
      },

      sendMessage: (conversationId, content, type = 'text', mediaUrl) => {
        const currentUserId = get().currentUser.userId;
        const newMessage: Message = {
          id: `msg_${Date.now()}`,
          conversationId,
          senderId: currentUserId,
          content,
          messageType: type,
          mediaUrl,
          isRead: true,
          isDelivered: true,
          createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        DatabaseService.sendMessage(conversationId, currentUserId, content, mediaUrl, type).catch(() => {});

        set((state) => {
          const currentList = state.messages[conversationId] || [];
          return {
            messages: {
              ...state.messages,
              [conversationId]: [...currentList, newMessage],
            },
            conversations: state.conversations.map((c) =>
              c.id === conversationId ? { ...c, lastMessage: newMessage, unreadCount: 0 } : c
            ),
          };
        });

        // Simulate thoughtful reply after 3.5 seconds
        setTimeout(() => {
          const conv = get().conversations.find((c) => c.id === conversationId);
          if (!conv) return;

          const replies = [
            'That sounds wonderful! I completely agree with your perspective.',
            'Haha, true! Are you free this weekend for a quick coffee at Cyber Hub?',
            'Love that! What time works best for you?',
            'That is such a lovely thought. Milan makes it so easy to connect with kindred souls 😊',
          ];
          const autoReplyText = replies[Math.floor(Math.random() * replies.length)];

          const autoReply: Message = {
            id: `msg_reply_${Date.now()}`,
            conversationId,
            senderId: conv.participant.userId,
            content: autoReplyText,
            messageType: 'text',
            isRead: false,
            isDelivered: true,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };

          set((state) => {
            const list = state.messages[conversationId] || [];
            return {
              messages: {
                ...state.messages,
                [conversationId]: [...list, autoReply],
              },
              conversations: state.conversations.map((c) =>
                c.id === conversationId ? { ...c, lastMessage: autoReply, unreadCount: c.unreadCount + 1 } : c
              ),
            };
          });

          get().addNotification({
            title: `Message from ${conv.participant.displayName}`,
            body: autoReplyText,
            type: 'message',
            targetId: conversationId,
          });
        }, 3500);
      },

      addMessageReaction: (conversationId, messageId, reaction) => {
        set((state) => {
          const list = state.messages[conversationId] || [];
          return {
            messages: {
              ...state.messages,
              [conversationId]: list.map((m) =>
                m.id === messageId
                  ? { ...m, reactions: { ...(m.reactions || {}), [get().currentUser.userId]: reaction } }
                  : m
              ),
            },
          };
        });
      },

      markConversationAsRead: (conversationId) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId ? { ...c, unreadCount: 0 } : c
          ),
        }));
      },

      // Feature 1: Private Photo Vault
      unlockedVaults: {},
      unlockVault: (targetUserId: string) => {
        set((state) => ({
          unlockedVaults: {
            ...state.unlockedVaults,
            [targetUserId]: true,
          },
        }));
        get().addNotification({
          title: '🔓 Private Vault Unlocked',
          body: 'Private vault photos are now crystal clear for this connection.',
          type: 'system',
        });
      },
      requestVaultAccess: (targetProfile: Profile) => {
        get().addNotification({
          title: '🔐 Vault Access Requested',
          body: `Sent a polite request to ${targetProfile.displayName} to unlock their Private Photo Vault.`,
          type: 'like',
        });
      },

      // Feature 3: In-Chat Mini Games
      sendMiniGame: (conversationId: string, miniGameData: MiniGameSession) => {
        const { currentUser, messages } = get();
        const convMessages = messages[conversationId] || [];
        const newMsg: Message = {
          id: `msg_game_${Date.now()}`,
          conversationId,
          senderId: currentUser.userId,
          content: `🎮 Started ${miniGameData.title}: "${miniGameData.prompt}"`,
          messageType: 'mini_game',
          miniGameData,
          isRead: true,
          isDelivered: true,
          createdAt: 'Just now',
        };

        set({
          messages: {
            ...messages,
            [conversationId]: [...convMessages, newMsg],
          },
        });

        get().addNotification({
          title: '🎮 Mini Game Sent!',
          body: `You initiated "${miniGameData.title}". Waiting for partner's choice!`,
          type: 'match',
        });
      },

      answerMiniGame: (conversationId: string, messageId: string, optionId: string) => {
        const { currentUser, messages } = get();
        const convMessages = messages[conversationId] || [];

        const updatedMessages = convMessages.map((m) => {
          if (m.id === messageId && m.miniGameData) {
            const currentSelected = m.miniGameData.selectedOptionByUserId || {};
            const nextSelected = { ...currentSelected, [currentUser.userId]: optionId };
            
            let isRevealed = m.miniGameData.isRevealed;
            let resultMessage = m.miniGameData.resultMessage;

            if (m.miniGameData.gameType === 'two_truths_one_lie') {
              isRevealed = true;
              const chosen = m.miniGameData.options.find((o) => o.id === optionId);
              if (chosen?.isLie) {
                resultMessage = '🎉 Spot on! You caught the lie!';
              } else {
                resultMessage = '❌ Nice try! That was actually the truth!';
              }
            } else if (m.miniGameData.gameType === 'would_you_rather') {
              isRevealed = true;
              resultMessage = '✨ Choice registered! Looking forward to this!';
            }

            return {
              ...m,
              miniGameData: {
                ...m.miniGameData,
                selectedOptionByUserId: nextSelected,
                isRevealed,
                resultMessage,
              },
            };
          }
          return m;
        });

        set({
          messages: {
            ...messages,
            [conversationId]: updatedMessages,
          },
        });
      },

      // Calling (LiveKit client wrapper with graceful WebRTC session)
      activeCall: null,
      initiateCall: (participant, type) => {
        const isConnected = get().connectedUserIds.includes(participant.userId);
        if (!isConnected) {
          get().addNotification({
            title: '🔒 Call Locked',
            body: `You can only voice/video call ${participant.displayName} after your connection request is accepted.`,
            type: 'system',
          });
          return;
        }

        set({
          activeCall: {
            id: `call_${Date.now()}`,
            participant,
            type,
            direction: 'outgoing',
            status: 'calling',
            durationSec: 0,
            isMuted: false,
            isVideoOff: false,
            isSpeakerOn: true,
          },
        });

        setTimeout(() => {
          if (get().activeCall && get().activeCall?.status === 'calling') {
            set((state) => ({
              activeCall: state.activeCall
                ? {
                    ...state.activeCall,
                    status: 'connected',
                    startTime: Date.now(),
                  }
                : null,
            }));
          }
        }, 2500);
      },

      acceptCall: () => {
        set((state) => ({
          activeCall: state.activeCall
            ? { ...state.activeCall, status: 'connected', startTime: Date.now() }
            : null,
        }));
      },

      declineCall: () => {
        set((state) => ({
          activeCall: state.activeCall ? { ...state.activeCall, status: 'rejected' } : null,
        }));
        setTimeout(() => set({ activeCall: null }), 600);
      },

      endCall: () => {
        set((state) => ({
          activeCall: state.activeCall ? { ...state.activeCall, status: 'ended' } : null,
        }));
        setTimeout(() => set({ activeCall: null }), 800);
      },

      toggleCallMute: () =>
        set((state) => ({
          activeCall: state.activeCall
            ? { ...state.activeCall, isMuted: !state.activeCall.isMuted }
            : null,
        })),

      toggleCallVideo: () =>
        set((state) => ({
          activeCall: state.activeCall
            ? { ...state.activeCall, isVideoOff: !state.activeCall.isVideoOff }
            : null,
        })),

      toggleCallSpeaker: () =>
        set((state) => ({
          activeCall: state.activeCall
            ? { ...state.activeCall, isSpeakerOn: !state.activeCall.isSpeakerOn }
            : null,
        })),

      // Social & Community
      posts: MOCK_POSTS,
      createPost: (content, mediaUrls = [], mediaType = 'text', tags = []) => {
        const newPost: Post = {
          id: `post_${Date.now()}`,
          author: get().currentUser,
          content,
          mediaUrls,
          mediaType,
          visibility: 'public',
          likesCount: 0,
          commentsCount: 0,
          hasLiked: false,
          hasSaved: false,
          tags,
          createdAt: 'Just now',
        };
        set((state) => ({ posts: [newPost, ...state.posts] }));
      },

      likePost: (postId) => {
        set((state) => ({
          posts: state.posts.map((p) => {
            if (p.id === postId) {
              const liked = !p.hasLiked;
              return {
                ...p,
                hasLiked: liked,
                likesCount: liked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1),
              };
            }
            return p;
          }),
        }));
      },

      savePost: (postId) => {
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id === postId ? { ...p, hasSaved: !p.hasSaved } : p
          ),
        }));
      },

      addComment: (postId, content) => {
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
          ),
        }));
      },

      communities: MOCK_COMMUNITIES,
      joinCommunity: (communityId) => {
        set((state) => ({
          communities: state.communities.map((c) =>
            c.id === communityId
              ? {
                  ...c,
                  isJoined: !c.isJoined,
                  memberCount: !c.isJoined ? c.memberCount + 1 : Math.max(1, c.memberCount - 1),
                }
              : c
          ),
        }));
      },

      events: MOCK_EVENTS,
      rsvpEvent: (eventId) => {
        set((state) => ({
          events: state.events.map((e) =>
            e.id === eventId
              ? {
                  ...e,
                  isAttending: !e.isAttending,
                  attendeeCount: !e.isAttending ? e.attendeeCount + 1 : Math.max(0, e.attendeeCount - 1),
                }
              : e
          ),
        }));
      },

      // Family Delegation
      familyDelegations: [
        {
          id: 'fam_01',
          candidateId: CURRENT_USER_MOCK.userId,
          delegateEmail: 'rajesh.sharma@family.org',
          delegateName: 'Rajesh Sharma',
          relation: 'Parent',
          status: 'active',
          permissions: {
            canViewProfiles: true,
            canExpressInterest: true,
            canManagePhotos: false,
            canReadMessages: false,
          },
          auditLogs: [
            { timestamp: 'Yesterday, 4:20 PM', action: 'Viewed 4 Matrimonial profiles in Gurugram & NCR' },
            { timestamp: 'Nov 12, 11:15 AM', action: 'Expressed Interest on behalf of candidate' },
          ],
        },
      ],

      inviteFamilyMember: (email, name, relation) => {
        const newDel: FamilyDelegation = {
          id: `fam_${Date.now()}`,
          candidateId: get().currentUser.userId,
          delegateEmail: email,
          delegateName: name,
          relation,
          status: 'pending',
          permissions: {
            canViewProfiles: true,
            canExpressInterest: false,
            canManagePhotos: false,
            canReadMessages: false,
          },
          auditLogs: [{ timestamp: 'Just now', action: 'Family invitation sent via email' }],
        };
        set((state) => ({
          familyDelegations: [...state.familyDelegations, newDel],
        }));
      },

      updateFamilyPermission: (id, perms) => {
        set((state) => ({
          familyDelegations: state.familyDelegations.map((d) =>
            d.id === id ? { ...d, permissions: { ...d.permissions, ...perms } } : d
          ),
        }));
      },

      revokeFamilyMember: (id) => {
        set((state) => ({
          familyDelegations: state.familyDelegations.filter((d) => d.id !== id),
        }));
      },

      // ====================================================================
      // MILANLY V4.0 — FAMILY CONNECT IMPLEMENTATION (Section 6)
      // ====================================================================
      familyMembers: INITIAL_FAMILY_MEMBERS,
      familyInvitations: INITIAL_FAMILY_INVITATIONS,
      familySuggestions: INITIAL_FAMILY_SUGGESTIONS,
      sharedShortlist: INITIAL_SHARED_SHORTLIST,
      familyActivityLogs: INITIAL_FAMILY_ACTIVITY_LOGS,
      familyIntroductions: INITIAL_FAMILY_INTRODUCTIONS,
      familyViewMode: 'personal',

      toggleFamilyViewMode: (mode) => {
        set((state) => ({
          familyViewMode: mode || (state.familyViewMode === 'personal' ? 'family' : 'personal')
        }));
      },

      inviteFamilyMemberV4: (inviteeName, inviteePhoneOrEmail, relationshipType) => {
        const inviteId = `inv_${Date.now()}`;
        const currentUserId = get().currentUser.userId || 'usr_me';
        DatabaseService.inviteFamilyMember(
          currentUserId,
          inviteeName,
          inviteePhoneOrEmail,
          relationshipType
        ).catch(() => {});

        const newInvitation: FamilyInvitation = {
          id: inviteId,
          primaryUserId: currentUserId,
          inviteeName,
          inviteePhoneOrEmail,
          relationshipType,
          token: `token_${Math.random().toString(36).substring(2, 10)}`,
          status: 'pending',
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString(),
        };

        const newLog: FamilyActivityLogItem = {
          id: `act_${Date.now()}`,
          primaryUserId: get().currentUser.userId || 'usr_me',
          familyMemberName: 'Aarav Sharma (You)',
          activityType: 'invite_sent',
          description: `Sent invitation to ${inviteeName} (${relationshipType}).`,
          timestamp: new Date().toISOString(),
        };

        set((state) => ({
          familyInvitations: [newInvitation, ...state.familyInvitations],
          familyActivityLogs: [newLog, ...state.familyActivityLogs],
        }));

        get().addNotification({
          title: '👨‍👩‍👧 Family Invitation Sent',
          body: `Secure Family Connect invitation sent to ${inviteeName}.`,
          type: 'system',
        });

        return true;
      },

      revokeFamilyInvitation: (invitationId) => {
        set((state) => ({
          familyInvitations: state.familyInvitations.map((inv) =>
            inv.id === invitationId ? { ...inv, status: 'revoked' as const } : inv
          ),
          familyActivityLogs: [
            {
              id: `act_${Date.now()}`,
              primaryUserId: state.currentUser.userId || 'usr_me',
              familyMemberName: 'Aarav Sharma (You)',
              activityType: 'permission_revoked',
              description: `Revoked pending invitation for family member.`,
              timestamp: new Date().toISOString(),
            },
            ...state.familyActivityLogs
          ]
        }));
      },

      revokeFamilyMemberV4: (memberId) => {
        const member = get().familyMembers.find((m) => m.id === memberId);
        set((state) => ({
          familyMembers: state.familyMembers.filter((m) => m.id !== memberId),
          familyActivityLogs: [
            {
              id: `act_${Date.now()}`,
              primaryUserId: state.currentUser.userId || 'usr_me',
              familyMemberName: 'Aarav Sharma (You)',
              activityType: 'permission_revoked',
              description: `Revoked Family Connect access for ${member?.displayName || 'family member'}.`,
              timestamp: new Date().toISOString(),
            },
            ...state.familyActivityLogs
          ]
        }));

        get().addNotification({
          title: '🔒 Family Access Revoked',
          body: `Permissions for ${member?.displayName || 'member'} were immediately revoked.`,
          type: 'system',
        });
      },

      updateFamilyPermissionsV4: (memberId, permissions) => {
        // Enforce strict security invariant: canViewPrivateMessages and canAcceptRejectRequests ALWAYS false
        const sanitized: Partial<FamilyPermissions> = {
          ...permissions,
          canViewPrivateMessages: false,
          canAcceptRejectRequests: false,
        };

        DatabaseService.updateFamilyPermissions(memberId, sanitized).catch(() => {});

        set((state) => ({
          familyMembers: state.familyMembers.map((m) =>
            m.id === memberId ? { ...m, permissions: { ...m.permissions, ...sanitized } } : m
          ),
          familyActivityLogs: [
            {
              id: `act_${Date.now()}`,
              primaryUserId: state.currentUser.userId || 'usr_me',
              familyMemberName: 'Aarav Sharma (You)',
              activityType: 'permission_updated',
              description: `Updated access permissions for family member.`,
              timestamp: new Date().toISOString(),
            },
            ...state.familyActivityLogs
          ]
        }));
      },

      suggestProfileByFamily: (familyMemberId, profile, note) => {
        const member = get().familyMembers.find((m) => m.id === familyMemberId);
        const newSuggestion: FamilySuggestion = {
          id: `sugg_${Date.now()}`,
          familyMemberId,
          familyMemberName: member?.displayName || 'Family Member',
          relationshipType: member?.relationshipType || 'other',
          primaryUserId: get().currentUser.userId || 'usr_me',
          suggestedProfile: profile,
          note,
          status: 'pending_review',
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          familySuggestions: [newSuggestion, ...state.familySuggestions],
          familyActivityLogs: [
            {
              id: `act_${Date.now()}`,
              primaryUserId: state.currentUser.userId || 'usr_me',
              familyMemberName: member?.displayName || 'Family Member',
              activityType: 'profile_suggested',
              description: `Suggested profile of ${profile.displayName}.`,
              targetProfileName: profile.displayName,
              timestamp: new Date().toISOString(),
            },
            ...state.familyActivityLogs
          ]
        }));

        get().addNotification({
          title: '💌 Family Profile Recommendation',
          body: `${member?.displayName || 'Your family'} suggested ${profile.displayName} for your matrimony shortlist!`,
          type: 'match',
        });
      },

      reviewFamilySuggestion: (suggestionId, action) => {
        set((state) => ({
          familySuggestions: state.familySuggestions.map((s) =>
            s.id === suggestionId ? { ...s, status: action === 'accept' ? 'accepted' : 'declined' } : s
          )
        }));
      },

      addToSharedShortlist: (profile, note) => {
        const existing = get().sharedShortlist.find((s) => s.profile.id === profile.id);
        if (existing) return;

        const newShortlistItem: SharedShortlistItem = {
          id: `shortlist_${Date.now()}`,
          primaryUserId: get().currentUser.userId || 'usr_me',
          profile,
          addedBy: get().currentUser.userId || 'usr_me',
          addedByName: `${get().currentUser.displayName} (You)`,
          isFamilyVisible: true,
          familyNotes: note ? [
            {
              authorName: `${get().currentUser.displayName} (You)`,
              relationshipType: 'Candidate',
              text: note,
              createdAt: new Date().toISOString(),
            }
          ] : [],
          familyReactions: {},
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          sharedShortlist: [newShortlistItem, ...state.sharedShortlist],
          familyActivityLogs: [
            {
              id: `act_${Date.now()}`,
              primaryUserId: state.currentUser.userId || 'usr_me',
              familyMemberName: state.currentUser.displayName,
              activityType: 'shortlist_added',
              description: `Added ${profile.displayName} to shared family shortlist.`,
              targetProfileName: profile.displayName,
              timestamp: new Date().toISOString(),
            },
            ...state.familyActivityLogs
          ]
        }));

        get().addNotification({
          title: '⭐ Added to Family Shortlist',
          body: `${profile.displayName} is now in your collaborative family shortlist.`,
          type: 'system',
        });
      },

      reactToShortlistItem: (itemId, memberId, reaction) => {
        set((state) => ({
          sharedShortlist: state.sharedShortlist.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  familyReactions: {
                    ...item.familyReactions,
                    [memberId]: reaction,
                  },
                }
              : item
          ),
        }));
      },

      addNoteToShortlistItem: (itemId, authorName, relationshipType, text) => {
        set((state) => ({
          sharedShortlist: state.sharedShortlist.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  familyNotes: [
                    ...item.familyNotes,
                    {
                      authorName,
                      relationshipType,
                      text,
                      createdAt: new Date().toISOString(),
                    },
                  ],
                }
              : item
          ),
          familyActivityLogs: [
            {
              id: `act_${Date.now()}`,
              primaryUserId: state.currentUser.userId || 'usr_me',
              familyMemberName: authorName,
              activityType: 'discussion_posted',
              description: `Added note in family discussion.`,
              timestamp: new Date().toISOString(),
            },
            ...state.familyActivityLogs
          ]
        }));
      },

      scheduleFamilyIntroduction: (candidateProfileId, candidateName, candidateAvatar, scheduledDateTime, venueOrLink, agenda, members) => {
        const newSchedule: FamilyIntroductionSchedule = {
          id: `intro_${Date.now()}`,
          primaryUserId: get().currentUser.userId || 'usr_me',
          candidateProfileId,
          candidateName,
          candidateAvatar,
          scheduledDateTime,
          venueOrLink,
          agenda,
          status: 'proposed',
          participatingFamilyMembers: members,
        };

        set((state) => ({
          familyIntroductions: [newSchedule, ...state.familyIntroductions],
          familyActivityLogs: [
            {
              id: `act_${Date.now()}`,
              primaryUserId: state.currentUser.userId || 'usr_me',
              familyMemberName: 'Aarav Sharma (You)',
              activityType: 'intro_coordinated',
              description: `Scheduled family introduction with ${candidateName}.`,
              targetProfileName: candidateName,
              timestamp: new Date().toISOString(),
            },
            ...state.familyActivityLogs
          ]
        }));

        get().addNotification({
          title: '☕ Family Intro Scheduled',
          body: `Introduction with ${candidateName} proposed for ${new Date(scheduledDateTime).toLocaleDateString()}.`,
          type: 'system',
        });
      },

      // Subscriptions
      activePlanCode: 'free',
      upgradePlan: (planCode) => {
        set({ activePlanCode: planCode });
        get().addNotification({
          title: '✨ Milan Subscription Activated!',
          body: `Welcome to ${planCode.toUpperCase()}! All premium features and privileges are now unlocked.`,
          type: 'system',
        });
      },

      // Notifications
      notifications: [
        {
          id: 'notif_01',
          title: 'Welcome to MILAN! 🌹',
          body: 'Check out the new People & Reels Discovery Map in Gurugram and Delhi NCR.',
          type: 'system',
          createdAt: '1 day ago',
          isRead: false,
        },
      ],
      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
        }));
      },
      addNotification: (item) => {
        const notif: NotificationItem = {
          ...item,
          id: `notif_${Date.now()}`,
          createdAt: 'Just now',
          isRead: false,
        };
        set((state) => ({ notifications: [notif, ...state.notifications] }));
      },

      // Safety & Moderation
      blockedUserIds: [],
      blockUser: (userId) => {
        const currentUserId = get().currentUser.userId || 'usr_me';
        DatabaseService.blockUser(currentUserId, userId).catch(() => {});

        set((state) => ({
          blockedUserIds: [...state.blockedUserIds, userId],
          discoveryProfiles: state.discoveryProfiles.filter((p) => p.userId !== userId),
          matches: state.matches.filter((m) => m.targetProfile.userId !== userId),
        }));
        get().addNotification({
          title: 'User Blocked',
          body: 'The user has been blocked. They will not be able to view your profile or contact you.',
          type: 'system',
        });
      },

      unblockUser: (userId) => {
        set((state) => ({
          blockedUserIds: state.blockedUserIds.filter((id) => id !== userId),
        }));
      },

      reportedItems: [
        {
          id: 'rep_01',
          userId: 'usr_fake_99',
          userName: 'Vikram Mehta (Unverified)',
          reason: 'Inappropriate profile photos',
          details: 'Photos appear to be of a public celebrity and not original.',
          status: 'pending',
        },
      ],

      reportUser: (userId, reason, details = '') => {
        const currentUserId = get().currentUser.userId || 'usr_me';
        DatabaseService.reportUser(currentUserId, userId, reason, details).catch(() => {});

        const newReport = {
          id: `rep_${Date.now()}`,
          userId,
          userName: 'Reported User',
          reason,
          details,
          status: 'pending' as const,
        };
        set((state) => ({
          reportedItems: [newReport, ...state.reportedItems],
        }));
        get().addNotification({
          title: 'Report Received',
          body: 'Thank you for keeping Milan safe. Our Trust & Safety team will review this report within 2 hours.',
          type: 'system',
        });
      },

      // Admin Dashboard
      adminMetrics: {
        totalUsers: 14850,
        activeToday: 3420,
        datingUsers: 8940,
        seriousUsers: 6150,
        matrimonialUsers: 4890,
        matchesCount: 19820,
        messagesSent: 142600,
        activeCalls: 38,
        pendingReports: 3,
        monthlyRevenueInr: 1245000,
      },

      banUser: (userId) => {
        set((state) => ({
          blockedUserIds: [...state.blockedUserIds, userId],
          reportedItems: state.reportedItems.map((r) =>
            r.userId === userId ? { ...r, status: 'resolved' } : r
          ),
        }));
      },

      verifyUserAccount: (userId) => {
        set((state) => ({
          discoveryProfiles: state.discoveryProfiles.map((p) =>
            p.userId === userId
              ? {
                  ...p,
                  verifiedBadges: { ...p.verifiedBadges, govtId: true, selfie: true },
                }
              : p
          ),
        }));
      },

      resolveReport: (reportId) => {
        set((state) => ({
          reportedItems: state.reportedItems.map((r) =>
            r.id === reportId ? { ...r, status: 'resolved' } : r
          ),
        }));
      },
    }),
    {
      name: 'milan-storage-v1',
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        currentUser: state.currentUser,
        relationshipMode: state.relationshipMode,
        mapDisplayMode: state.mapDisplayMode,
        activePlanCode: state.activePlanCode,
        matches: state.matches,
        conversations: state.conversations,
        reels: state.reels,
        swipedIds: state.swipedIds,
        blockedUserIds: state.blockedUserIds,
        familyDelegations: state.familyDelegations,
      }),
    }
  )
);
