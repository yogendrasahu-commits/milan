// ====================================================================
// MILAN PLATFORM — CORE TYPE DEFINITIONS
// ====================================================================

export type RelationshipMode = 'dating' | 'serious' | 'matrimony' | 'friendship' | 'family';

export type MapDisplayMode = 'people' | 'reels' | 'both';

export type Gender = 'male' | 'female' | 'non_binary' | 'other';

export type UserRole = 'user' | 'support' | 'moderator' | 'admin' | 'super_admin';

export interface User {
  id: string;
  email: string;
  phone?: string;
  role: UserRole;
  isVerified: boolean;
  isSuspended: boolean;
  isBanned: boolean;
  createdAt: string;
}

export interface ProfilePhoto {
  id: string;
  url: string;
  isPrimary: boolean;
  order: number;
  isPrivateVault?: boolean; // When true, blurred in public view until unlocked
}

export interface PersonalityAnswer {
  category: 'lifestyle' | 'values' | 'communication' | 'goals';
  question: string;
  answer: string;
  scoreWeight?: number;
}

export interface LocationDetail {
  country: string;
  state: string;
  city: string;
  localityArea: string;
  approxLat: number;
  approxLng: number;
  showLocality: boolean; // true = show "DLF Phase 3, Gurugram", false = show "Gurugram" only
  enableMapDiscovery: boolean; // whether this user appears on the People Map
}

export interface Profile {
  id: string;
  userId: string;
  email?: string;
  phone?: string;
  displayName: string;
  age: number;
  dob: string;
  gender: Gender;
  bio: string;
  occupation: string;
  education: string;
  annualIncome?: string;
  heightCm?: number;
  
  // Location Hierarchy
  country: string;
  state: string;
  city: string;
  localityArea: string;
  approxLat: number;
  approxLng: number;
  showLocality: boolean;
  enableMapDiscovery: boolean;

  languages: string[];
  interests: string[];
  diet: string;
  smoking: string;
  drinking: string;
  religion?: string;
  motherTongue?: string;
  maritalStatus?: string;
  photos: ProfilePhoto[];
  avatarUrl: string;
  introVideoUrl?: string;

  // Voice Bio (15-sec Audio Intro)
  voiceBioUrl?: string;
  voiceBioDurationSec?: number;
  voiceBioPrompt?: string; // e.g. "My Sunday morning vibe" or "Listen to my voice"
  voiceBioWaveform?: number[]; // Array of soundbar heights [20, 60, 95, 45, 80...]

  // Mode-specific fields
  datingBio?: string;
  datingIntentions?: string[];
  
  seriousGoals?: string[];
  relationshipValues?: string[];
  
  matrimonialDetails?: {
    familyType: 'Nuclear' | 'Joint';
    familyValues: 'Traditional' | 'Moderate' | 'Liberal';
    fatherOccupation?: string;
    motherOccupation?: string;
    siblings?: string;
    gotraOrSubcaste?: string;
    manglikStatus?: 'Yes' | 'No' | 'Does not matter';
    horoscopeMatchRequired?: boolean;
    familyAssisted?: boolean;
    familyManagerRole?: string; // e.g. "Managed by elder sister"
  };

  relationshipModes: {
    dating: boolean;
    serious: boolean;
    matrimony: boolean;
    friendship?: boolean;
    currentActive: RelationshipMode;
    hideFromDating?: boolean;
    hideFromSerious?: boolean;
    hideFromMatrimony?: boolean;
    hideFromFriendship?: boolean;
  };

  preferences: {
    minAge: number;
    maxAge: number;
    maxDistanceKm: number;
    preferredGenders: Gender[];
    preferredReligions?: string[];
    preferredDiet?: string[];
  };

  personalityAnswers?: PersonalityAnswer[];
  verifiedBadges: {
    email: boolean;
    phone: boolean;
    selfie: boolean;
    govtId: boolean;
  };

  isBoosted?: boolean;

  // 3D Cosmic & Astrological Alignment (कुंडली व राशि कैमिस्ट्री)
  zodiacSign?: string;
  zodiacElement?: 'Fire' | 'Water' | 'Air' | 'Earth';
  cosmicMatchPercent?: number;

  // 3D Spotify / Music Anthem
  musicAnthem?: {
    song: string;
    artist: string;
    coverUrl?: string;
  };

  // 3D Lifestyle & Vibe DNA
  lifestyleDNA?: string[];

  // 3D Personal Aura Glow
  profileAura?: 'crimson' | 'violet' | 'emerald' | 'champagne';

  // 3D Verification Tier
  verificationTier?: 'diamond' | 'gold' | 'blue';
  isOnline?: boolean;
  lastActive?: string;
  incognitoMode?: boolean;
}

export interface ReelComment {
  id: string;
  reelId: string;
  author: Profile;
  content: string;
  createdAt: string;
  likesCount?: number;
}

export interface Reel {
  id: string;
  userId: string;
  creator: Profile;
  videoUrl: string;
  thumbnailUrl: string;
  caption: string;
  hashtags: string[];
  
  // Explicit Creator Selected Location
  locationName: string; // e.g. "Cyber Hub, Gurugram"
  localityArea: string; // "Cyber Hub"
  city: string; // "Gurugram"
  state: string; // "Haryana"
  country: string; // "India"
  approxLat: number;
  approxLng: number;

  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  hasLiked?: boolean;
  hasSaved?: boolean;
  isFollowing?: boolean;
  comments?: ReelComment[];
  audioTrackName?: string;
  createdAt: string;
}

export type ConnectionStatus = 
  | 'none' 
  | 'pending_sent' 
  | 'pending_received' 
  | 'connected' 
  | 'declined';

export interface ConnectionRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  fromUser: Profile;
  toUser?: Profile;
  status: 'pending' | 'accepted' | 'declined';
  mode: RelationshipMode;
  introNote?: string;
  createdAt: string;
}

export interface Match {
  id: string;
  user1Id: string;
  user2Id: string;
  targetProfile: Profile;
  mode: RelationshipMode;
  matchedAt: string;
  compatibilityScore: number;
  lastMessagePreview?: string;
  lastMessageTime?: string;
  unreadCount?: number;
}

export interface LikeItem {
  id: string;
  senderId: string;
  receiverId: string;
  senderProfile: Profile;
  mode: RelationshipMode;
  isSuperLike: boolean;
  createdAt: string;
}

export type MiniGameType = 'two_truths_one_lie' | 'would_you_rather';

export interface MiniGameOption {
  id: string;
  text: string;
  isLie?: boolean; // For 2 Truths & 1 Lie
}

export interface MiniGameSession {
  id: string;
  gameType: MiniGameType;
  title: string;
  prompt: string;
  options: MiniGameOption[];
  selectedOptionByUserId?: Record<string, string>; // userId -> optionId
  isRevealed?: boolean;
  resultMessage?: string;
  creatorId: string;
}

export type RizzCategory = 'witty' | 'flirty' | 'smooth' | 'casual' | 'deep';

export interface RizzSuggestion {
  id: string;
  category: RizzCategory;
  text: string;
  vibeBadge: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  messageType: 'text' | 'image' | 'audio' | 'video' | 'icebreaker' | 'mini_game';
  mediaUrl?: string;
  audioDurationSec?: number;
  miniGameData?: MiniGameSession;
  isRead: boolean;
  isDelivered?: boolean;
  isEdited?: boolean;
  createdAt: string;
  timestamp?: string;
  status?: 'sent' | 'delivered' | 'read';
  type?: 'text' | 'image' | 'audio' | 'video' | 'icebreaker' | 'mini_game';
  reactions?: Record<string, string>; // userId -> emoji
}

export interface Conversation {
  id: string;
  matchId?: string;
  participant: Profile;
  mode: RelationshipMode;
  lastMessage?: Message;
  unreadCount: number;
  isMuted?: boolean;
  isTyping?: boolean;
}

export interface CallSession {
  id: string;
  participant: Profile;
  type: 'audio' | 'video';
  direction: 'incoming' | 'outgoing';
  status: 'calling' | 'ringing' | 'connected' | 'ended' | 'rejected' | 'missed';
  startTime?: number;
  durationSec: number;
  isMuted: boolean;
  isVideoOff: boolean;
  isSpeakerOn: boolean;
  facingMode?: 'user' | 'environment';
}

export interface Post {
  id: string;
  author: Profile;
  content: string;
  mediaUrls: string[];
  mediaType: 'text' | 'image' | 'video';
  visibility: 'public' | 'connections' | 'matches';
  likesCount: number;
  commentsCount: number;
  hasLiked?: boolean;
  hasSaved?: boolean;
  tags?: string[];
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: Profile;
  content: string;
  createdAt: string;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  bannerUrl: string;
  iconUrl: string;
  memberCount: number;
  isJoined?: boolean;
  recentTopics: string[];
}

export interface CommunityEvent {
  id: string;
  communityId: string;
  communityName: string;
  title: string;
  description: string;
  coverUrl: string;
  eventType: 'offline' | 'online';
  locationName: string;
  eventDate: string;
  organizerName: string;
  attendeeCount: number;
  isAttending?: boolean;
  price?: string;
}

export interface SubscriptionPlan {
  id: string;
  code: 'free' | 'plus' | 'premium' | 'vip_matrimony';
  name: string;
  priceInr: number;
  durationMonths: number;
  badgeText?: string;
  features: string[];
}

export interface FamilyDelegation {
  id: string;
  candidateId: string;
  delegateEmail: string;
  delegateName: string;
  relation: 'Parent' | 'Sibling' | 'Guardian' | 'Relative';
  status: 'active' | 'pending' | 'revoked';
  permissions: {
    canViewProfiles: boolean;
    canExpressInterest: boolean;
    canManagePhotos: boolean;
    canReadMessages: boolean;
  };
  auditLogs: {
    timestamp: string;
    action: string;
  }[];
}

// ====================================================================
// MILANLY V4.0 — FAMILY CONNECT ARCHITECTURE (Section 6)
// ====================================================================

export type FamilyMemberType = 'father' | 'mother' | 'brother' | 'sister' | 'guardian' | 'other';

export interface FamilyPermissions {
  canViewProfile: boolean;
  canSearchMatches: boolean;
  canSuggestMatches: boolean;
  canCreateShortlist: boolean;
  canViewApprovedMatches: boolean;
  canParticipateDiscussions: boolean;
  canCoordinateIntroductions: boolean;
  canViewMatrimonialDetails?: boolean;
  canViewShortlist?: boolean;
  canCommentOnShortlist?: boolean;
  canViewPrivateMessages: false; // Strict privacy rule: never allowed
  canAcceptRejectRequests: false; // Strict privacy rule: only primary user can accept/reject
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  type: 'match' | 'like' | 'message' | 'call' | 'verification' | 'reel' | 'system';
  createdAt: string;
  isRead?: boolean;
}

export interface FamilyMember {
  id: string;
  primaryUserId: string;
  familyUserId?: string;
  relationshipType: FamilyMemberType;
  displayName: string;
  phone?: string;
  email?: string;
  avatarUrl?: string;
  status: 'active' | 'pending' | 'revoked';
  permissions: FamilyPermissions;
  invitedAt: string;
  acceptedAt?: string;
}

export interface FamilyInvitation {
  id: string;
  primaryUserId: string;
  inviteeName: string;
  inviteePhoneOrEmail: string;
  inviteeContact?: string;
  relationshipType: FamilyMemberType;
  token: string;
  status: 'pending' | 'accepted' | 'rejected' | 'revoked' | 'expired';
  expiresAt: string;
  createdAt: string;
  invitedAt?: string;
}

export interface FamilySuggestion {
  id: string;
  familyMemberId: string;
  familyMemberName: string;
  relationshipType: FamilyMemberType;
  primaryUserId: string;
  suggestedProfile: Profile;
  note: string;
  status: 'pending_review' | 'accepted' | 'declined';
  createdAt: string;
}

export interface SharedShortlistItem {
  id: string;
  primaryUserId: string;
  profile: Profile;
  addedBy: string;
  addedByName: string;
  isFamilyVisible: boolean;
  familyNotes: {
    authorName: string;
    relationshipType: string;
    text: string;
    createdAt: string;
  }[];
  familyReactions: Record<string, 'thumbs_up' | 'love' | 'neutral' | 'dislike'>;
  createdAt: string;
}

export interface FamilyActivityLogItem {
  id: string;
  primaryUserId: string;
  familyMemberName: string;
  activityType: 
    | 'invite_sent' 
    | 'invite_accepted' 
    | 'profile_suggested' 
    | 'shortlist_added' 
    | 'discussion_posted' 
    | 'permission_updated' 
    | 'intro_coordinated'
    | 'permission_revoked';
  description: string;
  targetProfileName?: string;
  timestamp: string;
}

export interface FamilyIntroductionSchedule {
  id: string;
  primaryUserId: string;
  candidateProfileId: string;
  candidateName: string;
  candidateAvatar?: string;
  scheduledDateTime: string;
  venueOrLink: string;
  agenda: string;
  status: 'proposed' | 'confirmed' | 'completed' | 'cancelled';
  participatingFamilyMembers: string[];
}

export interface AdminMetrics {
  totalUsers: number;
  activeToday: number;
  datingUsers: number;
  seriousUsers: number;
  matrimonialUsers: number;
  matchesCount: number;
  messagesSent: number;
  activeCalls: number;
  pendingReports: number;
  monthlyRevenueInr: number;
}

// ====================================================================
// 7-MINUTE NIGHT SPEED CHEMISTRY & TRIVIA GAME TYPES
// ====================================================================

export interface ChemistryQuestion {
  id: string;
  round: 1 | 2 | 3;
  category: 'vibe' | 'dilemma' | 'values';
  prompt: string;
  optionA: {
    text: string;
    emoji: string;
  };
  optionB: {
    text: string;
    emoji: string;
  };
}

export interface SpeedChemistrySession {
  id: string;
  partner: Profile;
  remainingSec: number; // 420 seconds (7:00)
  currentRound: 1 | 2 | 3;
  blurPercentage: number; // 100% -> 65% -> 30% -> 0%
  chemistryScore: number; // 0 to 100%
  userAnswers: Record<string, 'A' | 'B'>;
  partnerAnswers: Record<string, 'A' | 'B'>;
  status: 'searching' | 'connected' | 'revealed' | 'matched' | 'passed';
}

// ====================================================================
// AI DATE CONCIERGE TYPES
// ====================================================================

export interface DateRecommendation {
  id: string;
  name: string;
  tagline: string;
  category: 'Artisan Cafe' | 'Romantic Rooftop' | 'Fine Dining' | 'Lounge & Music' | 'Scenic & Outdoor';
  rating: number;
  costForTwo: string;
  address: string;
  localityArea: string;
  city: string;
  approxLat: number;
  approxLng: number;
  imageUrl: string;
  sharedVibeReason: string;
  aiSuggestedIcebreaker: string;
  recommendedTime: string;
}

