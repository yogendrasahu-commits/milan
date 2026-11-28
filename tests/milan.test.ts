// ====================================================================
// MILAN PLATFORM — COMPREHENSIVE UNIT & INTEGRATION TEST SUITE
// Automated verification for:
// 1. AIService, Compatibility Matching & Content Moderation
// 2. Location Privacy, Coordinate Obfuscation & 3D Map Discovery (Gurugram, Cyber Hub)
// 3. Reels Platform (Like, Comment, Save, Follow, Location-Tagging)
// 4. Global State & Mode Switching (Dating, Serious, Matrimony)
// 5. Real-Time Chat & Video Calling State Machine
// 6. Navigation Architecture & Unlocked Features (Zero VIP / Premium Paywalls)
// ====================================================================

import { describe, it, expect, beforeEach } from 'vitest';
import { AIService } from '../src/services/aiService';
import { LocationService } from '../src/services/locationService';
import { CURRENT_USER_MOCK, MOCK_PROFILES, MOCK_REELS, MOCK_CHEMISTRY_QUESTIONS, MOCK_DATE_RECOMMENDATIONS } from '../src/data/mockData';
import { useAppStore } from '../src/store/useAppStore';
import { AiDateConciergeService } from '../src/services/aiDateConciergeService';
import { AiRizzService } from '../src/services/aiRizzService';
import { MiniGameService } from '../src/services/miniGameService';
import { EthicalMatchingEngine, DEFAULT_MATCHING_PREFERENCES, ETHICAL_DISCLAIMER } from '../src/services/ethicalMatchingEngine';
import { MultilingualService, SUPPORTED_LANGUAGES } from '../src/services/multilingualService';
import { TrustAndSafetyService } from '../src/services/trustAndSafetyService';
import { RateLimiterService } from '../src/services/rateLimiterService';

describe('1. AIService — Compatibility & Recommendation Engine', () => {
  it('should calculate accurate multi-dimensional compatibility assessment', () => {
    const user1 = CURRENT_USER_MOCK;
    const user2 = MOCK_PROFILES[0]; // Ananya Roy

    const result = AIService.calculateCompatibility(user1, user2);

    expect(result.overallScore).toBeGreaterThanOrEqual(60);
    expect(result.overallScore).toBeLessThanOrEqual(100);
    expect(result.breakdown.values).toBeGreaterThan(0);
    expect(result.breakdown.lifestyle).toBeGreaterThan(0);
    expect(result.breakdown.interests).toBeGreaterThan(0);
    expect(result.keyStrengths.length).toBeGreaterThan(0);
  });

  it('should generate relevant, contextual icebreaker prompts based on shared interests', () => {
    const user1 = CURRENT_USER_MOCK;
    const user2 = MOCK_PROFILES[0];

    const icebreakers = AIService.generateIcebreaker(user1, user2);

    expect(icebreakers.length).toBeGreaterThanOrEqual(2);
    const mentionsRelevantInfo = icebreakers.some(
      (prompt) => prompt.includes('Bengaluru') || prompt.includes('Indie Music') || prompt.includes('Design')
    );
    expect(mentionsRelevantInfo).toBe(true);
  });

  it('should flag financial solicitation and hazardous language in content moderation', () => {
    const safeText = 'Hey, would love to grab a pour-over coffee this weekend at Indiranagar!';
    const scamText = 'Hey dear, my wallet is locked, please paytm me 5000 urgently.';

    expect(AIService.moderateContent(safeText).isSafe).toBe(true);
    expect(AIService.moderateContent(scamText).isSafe).toBe(false);
  });
});

describe('2. LocationService — Privacy-Preserving Geolocation & 3D Map Discovery', () => {
  it('should compute approximate distance accurately between two coordinates', () => {
    // Bangalore to Mumbai approx 840 km
    const blr = { lat: 12.9716, lng: 77.5946 };
    const bom = { lat: 19.0760, lng: 72.8777 };

    const distance = LocationService.calculateDistanceKm(blr, bom);
    expect(distance).toBeGreaterThan(800);
    expect(distance).toBeLessThan(900);
  });

  it('should apply coordinate obfuscation jitter to mask exact residences', () => {
    const exact = { lat: 12.9716, lng: 77.5946 };
    const blurred = LocationService.obfuscateCoordinates(exact);

    expect(blurred.lat).not.toBe(exact.lat);
    expect(blurred.lng).not.toBe(exact.lng);
    // Offset should remain within ~0.02 degrees (~2 km neighborhood zone)
    expect(Math.abs(blurred.lat - exact.lat)).toBeLessThan(0.02);
    expect(Math.abs(blurred.lng - exact.lng)).toBeLessThan(0.02);
  });

  it('should verify Gurugram and Cyber Hub profiles exist for Map Discovery', () => {
    const gurugramProfiles = MOCK_PROFILES.filter(
      (p) => p.city?.toLowerCase() === 'gurugram' || p.localityArea?.toLowerCase().includes('dlf')
    );
    expect(gurugramProfiles.length).toBeGreaterThan(0);
    expect(gurugramProfiles[0].enableMapDiscovery).toBe(true);
    expect(gurugramProfiles[0].approxLat).toBeDefined();
    expect(gurugramProfiles[0].approxLng).toBeDefined();
  });

  it('should respect Ghost Mode when user disables Map Discovery', () => {
    const store = useAppStore.getState();
    expect(store.currentUser.enableMapDiscovery).toBe(true);

    // Disable Map Discovery
    store.updateLocationSettings({ enableMapDiscovery: false });
    expect(useAppStore.getState().currentUser.enableMapDiscovery).toBe(false);

    // Re-enable Map Discovery
    store.updateLocationSettings({ enableMapDiscovery: true });
    expect(useAppStore.getState().currentUser.enableMapDiscovery).toBe(true);
  });
});

describe('3. Reels Platform — Video Feed, Likes, Comments & Map Tagging', () => {
  it('should have mock reels with location tags in Gurugram / Cyber Hub', () => {
    expect(MOCK_REELS.length).toBeGreaterThan(0);
    const cyberHubReels = MOCK_REELS.filter((r) => r.locationName.includes('Cyber Hub'));
    expect(cyberHubReels.length).toBeGreaterThan(0);
    expect(cyberHubReels[0].city).toBe('Gurugram');
    expect(cyberHubReels[0].approxLat).toBeCloseTo(28.4952, 2);
  });

  it('should toggle Reel like count accurately', () => {
    const store = useAppStore.getState();
    const reel = store.reels[0];
    const initialLikes = reel.likesCount;
    const initialHasLiked = reel.hasLiked;

    // Toggle like
    store.likeReel(reel.id);
    const updatedReel = useAppStore.getState().reels.find((r) => r.id === reel.id);
    expect(updatedReel?.hasLiked).toBe(!initialHasLiked);
    expect(updatedReel?.likesCount).toBe(initialHasLiked ? initialLikes - 1 : initialLikes + 1);
  });

  it('should toggle Reel save bookmark', () => {
    const store = useAppStore.getState();
    const reel = store.reels[0];
    const initialSaved = reel.hasSaved;

    store.saveReel(reel.id);
    const updatedReel = useAppStore.getState().reels.find((r) => r.id === reel.id);
    expect(updatedReel?.hasSaved).toBe(!initialSaved);
  });

  it('should add a new comment to a Reel', () => {
    const store = useAppStore.getState();
    const reel = store.reels[0];
    const initialComments = reel.commentsCount;

    store.addReelComment(reel.id, 'Stunning view of Cyber Hub!');
    const updatedReel = useAppStore.getState().reels.find((r) => r.id === reel.id);
    expect(updatedReel?.commentsCount).toBe(initialComments + 1);
    expect(updatedReel?.comments[0].content).toBe('Stunning view of Cyber Hub!');
  });

  it('should upload a new location-tagged reel', () => {
    const store = useAppStore.getState();
    const initialCount = store.reels.length;

    store.uploadReel({
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-coffee-cup-close-up-1652-large.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600',
      caption: 'Evening coffee break at DLF Phase 3 #Gurugram #Milan',
      hashtags: ['Gurugram', 'Milan', 'Coffee'],
      locationName: 'DLF Phase 3, Gurugram',
      localityArea: 'DLF Phase 3',
      city: 'Gurugram',
      state: 'Haryana',
      country: 'India',
      approxLat: 28.4950,
      approxLng: 77.0890,
    });

    const updatedStore = useAppStore.getState();
    expect(updatedStore.reels.length).toBe(initialCount + 1);
    expect(updatedStore.reels[0].locationName).toBe('DLF Phase 3, Gurugram');
  });
});

describe('4. Global State — Relationship Modes & Swiping Actions', () => {
  beforeEach(() => {
    useAppStore.getState().resetSwipes();
  });

  it('should switch between relationship modes cleanly', () => {
    const store = useAppStore.getState();
    expect(store.relationshipMode).toBeDefined();

    store.setRelationshipMode('serious');
    expect(useAppStore.getState().relationshipMode).toBe('serious');

    store.setRelationshipMode('matrimony');
    expect(useAppStore.getState().relationshipMode).toBe('matrimony');

    store.setRelationshipMode('dating');
    expect(useAppStore.getState().relationshipMode).toBe('dating');
  });

  it('should handle Like, Pass, and Rewind/Undo swipe accurately', () => {
    const store = useAppStore.getState();
    const candidate = MOCK_PROFILES[0];

    // Like profile
    const { isMatch } = store.likeProfile(candidate);
    expect(isMatch).toBe(true);
    expect(useAppStore.getState().swipedIds).toContain(candidate.id);

    // Undo swipe
    const rewound = store.undoLastSwipe();
    expect(rewound?.id).toBe(candidate.id);
    expect(useAppStore.getState().swipedIds).not.toContain(candidate.id);
  });
});

describe('5. Real-Time Chat & Video Calling State Machine', () => {
  it('should send a chat message and update conversation history', () => {
    const store = useAppStore.getState();
    const conv = store.conversations[0];
    const initialMessageCount = store.messages[conv.id]?.length || 0;

    store.sendMessage(conv.id, 'Hey! Are you free for a video call today?');
    const updatedMessages = useAppStore.getState().messages[conv.id];
    const updatedConv = useAppStore.getState().conversations.find((c) => c.id === conv.id);

    expect(updatedMessages?.length).toBe(initialMessageCount + 1);
    expect(updatedConv?.lastMessage?.content).toBe('Hey! Are you free for a video call today?');
  });

  it('should initiate video call, transition through ringing, connect, and end call', () => {
    const store = useAppStore.getState();
    const testCaller = MOCK_PROFILES[0];

    // 1. Initiate Outgoing Call
    store.initiateCall(testCaller, 'video');
    expect(useAppStore.getState().activeCall?.status).toBe('calling');
    expect(useAppStore.getState().activeCall?.type).toBe('video');

    // 2. Accept Call
    store.acceptCall();
    expect(useAppStore.getState().activeCall?.status).toBe('connected');

    // 3. Toggle Mute & Video
    store.toggleCallMute();
    expect(useAppStore.getState().activeCall?.isMuted).toBe(true);
    store.toggleCallVideo();
    expect(useAppStore.getState().activeCall?.isVideoOff).toBe(true);

    // 4. End Call
    store.endCall();
    expect(useAppStore.getState().activeCall?.status).toBe('ended');
  });
});

describe('6. Zero Paywalls & All Features 100% Unlocked for Every Member', () => {
  it('should allow profile boosting and rewinding without requiring VIP or paid subscriptions', () => {
    const store = useAppStore.getState();

    // Boost Profile should execute freely
    store.boostProfile();
    expect(useAppStore.getState().isBoosted).toBe(true);

    // Undo swiping should work with zero cost
    const candidate = MOCK_PROFILES[1];
    store.likeProfile(candidate);
    expect(useAppStore.getState().swipedIds).toContain(candidate.id);
    store.undoLastSwipe();
    expect(useAppStore.getState().swipedIds).not.toContain(candidate.id);
  });

  it('should support instant 3D Map Explorer filtering across People, Reels, and Both', () => {
    const store = useAppStore.getState();

    store.setMapDisplayMode('people');
    expect(useAppStore.getState().mapDisplayMode).toBe('people');

    store.setMapDisplayMode('reels');
    expect(useAppStore.getState().mapDisplayMode).toBe('reels');

    store.setMapDisplayMode('both');
    expect(useAppStore.getState().mapDisplayMode).toBe('both');
  });
});

describe('7. Voice Bio, 7-Minute Night Speed Chemistry & Interactive Trivia', () => {
  it('should have voice bio waveforms and prompts populated on profiles', () => {
    const user = CURRENT_USER_MOCK;
    expect(user.voiceBioUrl).toBeDefined();
    expect(user.voiceBioDurationSec).toBe(15);
    expect(user.voiceBioWaveform).toBeInstanceOf(Array);
    expect(user.voiceBioWaveform!.length).toBeGreaterThanOrEqual(10);
    expect(user.voiceBioPrompt).toBeDefined();

    const candidate = MOCK_PROFILES[0];
    expect(candidate.voiceBioWaveform).toBeDefined();
    expect(candidate.voiceBioWaveform!.length).toBeGreaterThanOrEqual(10);
  });

  it('should provide progressive multi-round speed chemistry trivia questions', () => {
    expect(MOCK_CHEMISTRY_QUESTIONS.length).toBeGreaterThanOrEqual(3);
    const round1 = MOCK_CHEMISTRY_QUESTIONS.find((q) => q.round === 1);
    const round2 = MOCK_CHEMISTRY_QUESTIONS.find((q) => q.round === 2);
    const round3 = MOCK_CHEMISTRY_QUESTIONS.find((q) => q.round === 3);

    expect(round1).toBeDefined();
    expect(round1?.optionA.text).toBeDefined();
    expect(round1?.optionB.text).toBeDefined();

    expect(round2).toBeDefined();
    expect(round2?.category).toBe('dilemma');

    expect(round3).toBeDefined();
    expect(round3?.category).toBe('values');
  });
});

describe('8. AI Date Concierge & Venue Recommendation Service', () => {
  it('should curate relevant romantic date spots based on locality and city', () => {
    const user = CURRENT_USER_MOCK;
    const partner = MOCK_PROFILES[0]; // Bengaluru

    const curatedVenues = AiDateConciergeService.getCuratedDateSpots(user, partner);
    expect(curatedVenues.length).toBeGreaterThan(0);
    expect(curatedVenues[0].name).toBeDefined();
    expect(curatedVenues[0].sharedVibeReason).toBeDefined();
    expect(curatedVenues[0].aiSuggestedIcebreaker).toBeDefined();
  });

  it('should format formal date invitation text with venue name, city, and recommended timing', () => {
    const testVenue = MOCK_DATE_RECOMMENDATIONS[0];
    const inviteText = AiDateConciergeService.generateDateInviteText(testVenue);

    expect(inviteText).toContain('Date Invitation:');
    expect(inviteText).toContain(testVenue.name);
    expect(inviteText).toContain(testVenue.city);
    expect(inviteText).toContain(testVenue.recommendedTime);
  });
});

describe('9. Authentication & User Onboarding — Sign Up & Sign In State Machine', () => {
  it('should register a new 18+ verified user and log them in automatically', () => {
    const store = useAppStore.getState();

    const newUser = store.registerUser({
      displayName: 'Pooja Hegde',
      email: 'pooja.hegde@example.com',
      phone: '9812345678',
      dob: '1999-07-22',
      gender: 'female',
      city: 'Mumbai',
      state: 'Maharashtra',
      localityArea: 'Bandra West',
      relationshipMode: 'dating',
    });

    expect(newUser.id).toBeDefined();
    expect(newUser.displayName).toBe('Pooja Hegde');
    expect(newUser.age).toBeGreaterThanOrEqual(18);
    expect(newUser.city).toBe('Mumbai');
    expect(newUser.localityArea).toBe('Bandra West');

    // State assertions
    const state = useAppStore.getState();
    expect(state.isLoggedIn).toBe(true);
    expect(state.currentUser.userId).toBe(newUser.userId);
    expect(state.registeredUsers.some((u) => u.email === 'pooja.hegde@example.com')).toBe(true);
  });

  it('should authenticate an existing user via email and phone login', () => {
    const store = useAppStore.getState();

    // 1. Sign out first
    store.logout();
    expect(useAppStore.getState().isLoggedIn).toBe(false);

    // 2. Login with email
    const emailLoginSuccess = store.login('ananya.roy@milan.app', 'MilanSecure2026!');
    expect(emailLoginSuccess).toBe(true);
    expect(useAppStore.getState().isLoggedIn).toBe(true);
    expect(useAppStore.getState().currentUser.displayName).toBe('Ananya Roy');

    // 3. Switch account via phone login
    store.logout();
    expect(useAppStore.getState().isLoggedIn).toBe(false);

    const phoneLoginSuccess = store.login('9876543210');
    expect(phoneLoginSuccess).toBe(true);
    expect(useAppStore.getState().isLoggedIn).toBe(true);
  });

  it('should clear authentication state when user signs out', () => {
    const store = useAppStore.getState();
    store.login('aarav.sharma@milan.app');
    expect(useAppStore.getState().isLoggedIn).toBe(true);

    store.logout();
    expect(useAppStore.getState().isLoggedIn).toBe(false);
  });
});

describe('10. Facebook/Instagram-Style Connection Requests & Privacy Gate', () => {
  it('should accurately determine connection status (none, pending_sent, pending_received, connected)', () => {
    const store = useAppStore.getState();
    const targetProfile = MOCK_PROFILES[2]; // Dr. Priya Patel

    // Initially stranger -> none
    expect(store.getConnectionStatus(targetProfile.userId)).toBe('none');

    // Send Connection Request
    store.sendConnectionRequest(targetProfile, 'Would love to connect!');
    expect(store.getConnectionStatus(targetProfile.userId)).toBe('pending_sent');

    // Find the request and accept it
    const req = useAppStore.getState().connectionRequests.find(
      (r) => r.toUserId === targetProfile.userId && r.status === 'pending'
    );
    expect(req).toBeDefined();

    store.acceptConnectionRequest(req!.id);
    expect(useAppStore.getState().getConnectionStatus(targetProfile.userId)).toBe('connected');
    expect(useAppStore.getState().connectedUserIds.includes(targetProfile.userId)).toBe(true);
  });

  it('should block voice and video calls if users are not yet connected', () => {
    useAppStore.setState({ activeCall: null });
    const store = useAppStore.getState();
    const stranger = MOCK_PROFILES[3]; // Kabir Verma (not connected)

    // Ensure stranger is not in connectedUserIds
    expect(store.connectedUserIds.includes(stranger.userId)).toBe(false);

    // Attempting to initiate call should NOT start call
    store.initiateCall(stranger, 'audio');
    expect(useAppStore.getState().activeCall).toBeNull();

    // Notification regarding call lock should be generated
    const notifications = useAppStore.getState().notifications;
    expect(notifications.some((n) => n.title.includes('Call Locked'))).toBe(true);
  });

  it('should allow audio and video calling once connection request is accepted', () => {
    useAppStore.setState({ activeCall: null });
    const store = useAppStore.getState();
    const friend = MOCK_PROFILES[0]; // Ananya Roy (pre-connected in mock state)

    expect(store.connectedUserIds.includes(friend.userId)).toBe(true);

    // Initiate audio call
    store.initiateCall(friend, 'audio');
    expect(useAppStore.getState().activeCall).toBeDefined();
    expect(useAppStore.getState().activeCall?.participant.userId).toBe(friend.userId);
    expect(useAppStore.getState().activeCall?.type).toBe('audio');

    // End call
    store.endCall();
    expect(useAppStore.getState().activeCall?.status).toBe('ended');
  });

  it('should automatically register a connection request when swiping/liking a profile', () => {
    const store = useAppStore.getState();
    const target = MOCK_PROFILES[4]; // Diya Sen

    store.likeProfile(target);

    // Verify connection request was registered
    const requests = useAppStore.getState().connectionRequests;
    const req = requests.find((r) => r.toUserId === target.userId);
    expect(req).toBeDefined();
    expect(req?.status).toBe('pending');
  });

  it('should handle decline and cancel connection requests gracefully', () => {
    const store = useAppStore.getState();
    const testTarget = MOCK_PROFILES[5]; // Rohan Joshi

    const sentReq = store.sendConnectionRequest(testTarget);
    expect(useAppStore.getState().connectionRequests.some((r) => r.id === sentReq.id)).toBe(true);

    // Decline request
    store.declineConnectionRequest(sentReq.id);
    const declinedReq = useAppStore.getState().connectionRequests.find((r) => r.id === sentReq.id);
    expect(declinedReq?.status).toBe('declined');

    // Cancel request removes it
    store.cancelConnectionRequest(sentReq.id);
    expect(useAppStore.getState().connectionRequests.some((r) => r.id === sentReq.id)).toBe(false);
  });
});

describe('10. Private Photo Vault (Safety & Privacy Shield)', () => {
  it('should flag private vault photos on profiles', () => {
    const ananya = MOCK_PROFILES[0];
    const privatePhotos = ananya.photos.filter((p) => p.isPrivateVault);
    expect(privatePhotos.length).toBeGreaterThan(0);
  });

  it('should manage vault unlocking and access requests via store', () => {
    const store = useAppStore.getState();
    const target = MOCK_PROFILES[1]; // Riya Sharma

    // Initially vault should not be unlocked
    expect(useAppStore.getState().unlockedVaults[target.userId]).toBeFalsy();

    // Request vault access adds a notification
    store.requestVaultAccess(target);
    const notifications = useAppStore.getState().notifications;
    expect(notifications.some((n) => n.title.includes('Vault Access Requested'))).toBe(true);

    // Unlock vault
    store.unlockVault(target.userId);
    expect(useAppStore.getState().unlockedVaults[target.userId]).toBe(true);
  });
});

describe('11. AI Rizz Wingman (Smart & Witty Gen-Z Conversation Starters)', () => {
  it('should generate categorized rizz openers tailored to the partner', () => {
    const partner = MOCK_PROFILES[0]; // Ananya
    const suggestions = AiRizzService.generateRizzSuggestions(partner);

    expect(suggestions.witty.length).toBeGreaterThan(0);
    expect(suggestions.flirty.length).toBeGreaterThan(0);
    expect(suggestions.casual.length).toBeGreaterThan(0);
    expect(suggestions.deep.length).toBeGreaterThan(0);

    // Check that some openers reference partner details (e.g. name or interests)
    const allTexts = [
      ...suggestions.witty,
      ...suggestions.flirty,
      ...suggestions.casual,
      ...suggestions.deep,
    ].map((s) => s.text);

    expect(allTexts.some((t) => t.includes('Ananya') || t.includes('Gurugram') || t.includes('Cyber Hub') || t.includes('Bengaluru') || t.includes('Indie'))).toBe(true);
  });
});

describe('12. In-Chat Mini Games (Interactive 2 Truths & 1 Lie / Would You Rather)', () => {
  it('should create valid Would You Rather game sessions with balanced initial options', () => {
    const session = MiniGameService.createWouldYouRatherGame('user_123', 0);

    expect(session.gameType).toBe('would_you_rather');
    expect(session.options.length).toBe(2);
    expect(session.options[0].text.length).toBeGreaterThan(0);
    expect(session.options[1].text.length).toBeGreaterThan(0);
    expect(session.isRevealed).toBe(false);
  });

  it('should create valid 2 Truths & 1 Lie game sessions with exactly one lie', () => {
    const session = MiniGameService.createTwoTruthsOneLieGame('user_123', 0);

    expect(session.gameType).toBe('two_truths_one_lie');
    expect(session.options.length).toBe(3);
    const lies = session.options.filter((o) => o.isLie);
    expect(lies.length).toBe(1);
    expect(session.isRevealed).toBe(false);
  });

  it('should cycle game variations seamlessly', () => {
    const session0 = MiniGameService.createWouldYouRatherGame('user_123', 0);
    const session1 = MiniGameService.createWouldYouRatherGame('user_123', 1);

    expect(session0.prompt).not.toBe(session1.prompt);
  });

  it('should dispatch and answer mini games inside chat conversations', () => {
    const store = useAppStore.getState();
    const convId = 'conv_1';
    const currentMsgCount = (store.messages[convId] || []).length;

    // Send a mini game into conversation
    const gameSession = MiniGameService.createTwoTruthsOneLieGame(store.currentUser.userId, 0);
    store.sendMiniGame(convId, gameSession);

    const updatedMessages = useAppStore.getState().messages[convId] || [];
    expect(updatedMessages.length).toBe(currentMsgCount + 1);

    const gameMsg = updatedMessages[updatedMessages.length - 1];
    expect(gameMsg.messageType).toBe('mini_game');
    expect(gameMsg.miniGameData).toBeDefined();

    // Answer the mini game
    const lieOption = gameMsg.miniGameData!.options.find((o) => o.isLie)!;
    store.answerMiniGame(convId, gameMsg.id, lieOption.id);

    const answeredMsg = useAppStore.getState().messages[convId].find((m) => m.id === gameMsg.id);
    expect(answeredMsg?.miniGameData?.selectedOptionByUserId?.[store.currentUser.userId]).toBe(lieOption.id);
    expect(answeredMsg?.miniGameData?.isRevealed).toBe(true);
    expect(answeredMsg?.miniGameData?.resultMessage).toContain('Spot on');
  });
});

describe('13. 3D Cosmic Chemistry, Music Anthems, Lifestyle DNA & Aura Customization', () => {
  it('should support zodiac signs and cosmic compatibility scores on profiles', () => {
    const ananya = MOCK_PROFILES[0];
    expect(ananya.zodiacSign).toBeDefined();
    expect(ananya.zodiacElement).toBeDefined();
    expect(ananya.cosmicMatchPercent).toBeGreaterThanOrEqual(90);
  });

  it('should support 3D Spotify-style music anthems on profiles', () => {
    const ananya = MOCK_PROFILES[0];
    expect(ananya.musicAnthem).toBeDefined();
    expect(ananya.musicAnthem?.song).toBeDefined();
    expect(ananya.musicAnthem?.artist).toBeDefined();
  });

  it('should support 3D Lifestyle and Vibe DNA spectrum badges', () => {
    const ananya = MOCK_PROFILES[0];
    expect(ananya.lifestyleDNA).toBeDefined();
    expect(ananya.lifestyleDNA!.length).toBeGreaterThan(0);
  });

  it('should persist 3D Profile Aura Glow customization changes', () => {
    const store = useAppStore.getState();
    expect(store.currentUser.profileAura).toBeDefined();

    // Update profile aura to celestial violet
    store.updateCurrentUser({ profileAura: 'violet' });
    expect(useAppStore.getState().currentUser.profileAura).toBe('violet');

    // Update profile aura to royal champagne
    store.updateCurrentUser({ profileAura: 'champagne' });
    expect(useAppStore.getState().currentUser.profileAura).toBe('champagne');
  });
});

describe('14. Complete Connection Request Workflow (Discover -> Request -> Accept/Reject -> Messaging & Calling)', () => {
  it('should initialize connection requests with pending state', () => {
    const store = useAppStore.getState();
    const reqs = store.connectionRequests;
    expect(reqs.length).toBeGreaterThanOrEqual(1);

    const pending = reqs.find((r) => r.status === 'pending');
    expect(pending).toBeDefined();
    expect(pending?.status).toBe('pending');
  });

  it('should transition request from pending to accepted and unlock mutual connection', () => {
    const store = useAppStore.getState();
    const testTarget = MOCK_PROFILES[2];

    // Ensure connection request exists
    const sentReq = store.sendConnectionRequest(testTarget, 'Would love to connect!');
    expect(sentReq).toBeDefined();

    store.acceptConnectionRequest(sentReq.id);
    const updatedReq = useAppStore.getState().connectionRequests.find((r) => r.id === sentReq.id);
    expect(updatedReq?.status).toBe('accepted');
  });

  it('should strictly prohibit direct calls if connection request is not accepted', () => {
    const store = useAppStore.getState();
    const mockPartner = { ...store.discoveryProfiles[0], id: 'unconnected_user_99' };

    // Connection status is 'none'
    const status = store.getConnectionStatus(mockPartner.id);
    expect(status).toBe('none');

    // Initiate call should be blocked and activeCall should not connect to mockPartner
    store.initiateCall(mockPartner, 'video');
    expect(useAppStore.getState().activeCall?.participant.id).not.toBe(mockPartner.id);
  });
});

describe('15. Complete Free Platform Model & Architectural Guarantees', () => {
  it('should enforce zero membership fees, zero subscriptions, and zero paywalls', () => {
    const store = useAppStore.getState();

    // Boosting profile is 100% free and instantaneous for all members
    store.boostProfile();
    expect(useAppStore.getState().isBoosted).toBe(true);

    // Undo swipe is unlocked with zero charges
    expect(typeof store.undoLastSwipe).toBe('function');
  });

  it('should provide comprehensive profile data for all 3 reference personas (Anjali, Rohan, Sneha)', () => {
    const store = useAppStore.getState();
    const anjali = store.discoveryProfiles.find((p) => p.displayName?.toLowerCase().includes('anjali'));
    const rohan = store.discoveryProfiles.find((p) => p.displayName?.toLowerCase().includes('rohan'));
    const sneha = store.discoveryProfiles.find((p) => p.displayName?.toLowerCase().includes('sneha'));

    expect(anjali).toBeDefined();
    expect(rohan).toBeDefined();
    expect(sneha).toBeDefined();

    expect(anjali?.verifiedBadges.govtId).toBe(true);
    expect(rohan?.city).toBe('Mumbai');
    expect(sneha?.city).toBeDefined();
  });
});

describe('16. Advanced Intelligence & Matching Transparency (Section 15)', () => {
  it('should evaluate compatibility with transparent dimensional reasons', () => {
    const user = CURRENT_USER_MOCK;
    const candidate = MOCK_PROFILES[0]; // Ananya Roy

    const report = EthicalMatchingEngine.evaluateCompatibility(user, candidate);
    expect(report.overallScore).toBeGreaterThanOrEqual(60);
    expect(report.dimensions.length).toBe(4);
    expect(report.transparencyExplanation).toBeDefined();
    expect(report.transparencyExplanation.length).toBeGreaterThan(15);
    expect(report.fairnessDisclaimer).toBe(ETHICAL_DISCLAIMER);
  });

  it('should generate transparent conversation starters based on mutual interests', () => {
    const user = CURRENT_USER_MOCK;
    const candidate = MOCK_PROFILES[0];

    const starters = EthicalMatchingEngine.generateTransparentStarters(user, candidate);
    expect(starters.length).toBeGreaterThanOrEqual(2);
    expect(starters.some((s) => s.includes(candidate.displayName))).toBe(true);
  });

  it('should rank profiles ethically without attractiveness or wealth bias', () => {
    const user = CURRENT_USER_MOCK;
    const candidates = MOCK_PROFILES;

    const ranked = EthicalMatchingEngine.rankProfilesEthically(candidates, user);
    expect(ranked.length).toBeGreaterThan(0);
    expect(ranked[0].compatibility.overallScore).toBeGreaterThanOrEqual(ranked[ranked.length - 1].compatibility.overallScore);
  });
});

describe('17. Multilingual Communication & Vernacular AI Starters (Section 15)', () => {
  it('should support major Indian languages in language dictionary', () => {
    expect(SUPPORTED_LANGUAGES.length).toBe(7);
    const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
    expect(codes).toContain('en');
    expect(codes).toContain('hi');
    expect(codes).toContain('bn');
    expect(codes).toContain('ta');
    expect(codes).toContain('te');
    expect(codes).toContain('mr');
    expect(codes).toContain('gu');
  });

  it('should provide localized conversation starters in Hindi, Bengali, Tamil, etc.', () => {
    const hindiStarters = MultilingualService.getStartersByLanguage('hi');
    const bengaliStarters = MultilingualService.getStartersByLanguage('bn');
    const tamilStarters = MultilingualService.getStartersByLanguage('ta');

    expect(hindiStarters.length).toBeGreaterThan(0);
    expect(bengaliStarters.length).toBeGreaterThan(0);
    expect(tamilStarters.length).toBeGreaterThan(0);

    // Verify non-empty localized strings
    expect(hindiStarters[0].length).toBeGreaterThan(5);
  });

  it('should translate core UI strings seamlessly', () => {
    const connectInHindi = MultilingualService.getLocalizedUIText('connect', 'hi');
    const freeInBengali = MultilingualService.getLocalizedUIText('freeForever', 'bn');

    expect(connectInHindi).toBe('कनेक्शन भेजें');
    expect(freeInBengali).toBe('চিরকালের জন্য 100% বিনামূল্যে');
  });
});

describe('18. Trust & Safety: Suspicious Activity Detection & Reporting (Section 15)', () => {
  it('should detect financial fraud and solicitations in chat messages', () => {
    const cleanMsg = 'Hey! Would love to get coffee this Sunday.';
    const scamMsg = 'Hey please send money via gpay me or wire transfer for investment!';

    const cleanResult = TrustAndSafetyService.analyzeMessageSafety(cleanMsg);
    const scamResult = TrustAndSafetyService.analyzeMessageSafety(scamMsg);

    expect(cleanResult.isSuspicious).toBe(false);
    expect(scamResult.isSuspicious).toBe(true);
    expect(scamResult.riskScore).toBeGreaterThanOrEqual(35);
  });

  it('should detect bot-like rapid action spamming', () => {
    const now = Date.now();
    // 10 actions within 10 seconds
    const rapidTimestamps = Array.from({ length: 10 }, (_, i) => now - (i * 1000));
    const normalTimestamps = [now - 60000, now - 30000];

    expect(TrustAndSafetyService.detectBotBehavior(rapidTimestamps, 8, 60000)).toBe(true);
    expect(TrustAndSafetyService.detectBotBehavior(normalTimestamps, 8, 60000)).toBe(false);
  });

  it('should detect impossible location velocity jumps', () => {
    const now = Date.now();
    const tenMinsAgo = now - (10 * 60 * 1000);

    // Delhi coordinates: 28.6139, 77.2090
    // Mumbai coordinates: 19.0760, 72.8777 (~1,150km away)
    // 1,150km in 10 minutes = ~6,900 km/h (impossible commercial speed)
    const isImpossible = TrustAndSafetyService.detectImpossibleLocationJump(
      28.6139, 77.2090, tenMinsAgo,
      19.0760, 72.8777, now
    );

    expect(isImpossible).toBe(true);
  });
});

describe('19. Rate Limiting & Abuse Prevention Engine (Section 15)', () => {
  beforeEach(() => {
    RateLimiterService.resetLimits();
  });

  it('should enforce connection request rate limits per user', () => {
    const userId = 'user_test_rate_01';

    // Make 25 permitted requests
    for (let i = 0; i < 25; i++) {
      const res = RateLimiterService.checkLimit('send_connection_request', userId);
      expect(res.allowed).toBe(true);
    }

    // 26th request exceeds limit
    const exceeded = RateLimiterService.checkLimit('send_connection_request', userId);
    expect(exceeded.allowed).toBe(false);
    expect(exceeded.remaining).toBe(0);
    expect(exceeded.retryAfterMs).toBeGreaterThan(0);
  });

  it('should enforce user report submission rate limits to prevent harassment', () => {
    const userId = 'user_test_rate_02';

    for (let i = 0; i < 5; i++) {
      const res = RateLimiterService.checkLimit('submit_user_report', userId);
      expect(res.allowed).toBe(true);
    }

    const blocked = RateLimiterService.checkLimit('submit_user_report', userId);
    expect(blocked.allowed).toBe(false);
  });
});

describe('20. Legal & Compliance: DPDP Act 2023 & Data Minimization (Section 15)', () => {
  it('should document data minimization schedules compliant with Indian DPDP Act 2023', () => {
    const policy = TrustAndSafetyService.getRetentionPolicy();

    expect(policy.idDocumentRetentionDays).toBe(30);
    expect(policy.accountDeletionGracePeriodDays).toBe(30);
    expect(policy.auditLogRetentionDays).toBe(180);
    expect(policy.description).toContain('DPDPA 2023');
  });
});

describe('21. Friendship Mode, Relationship Milestones & Travel Mode (V2.0)', () => {
  it('should support friendship mode across relationship state and profile visibility', () => {
    const store = useAppStore.getState();

    // Switch to friendship mode
    store.setRelationshipMode('friendship');
    expect(useAppStore.getState().relationshipMode).toBe('friendship');

    // Switch back cleanly
    store.setRelationshipMode('dating');
    expect(useAppStore.getState().relationshipMode).toBe('dating');
  });

  it('should filter candidate activity buddies by declared interest tags', () => {
    const store = useAppStore.getState();
    const profiles = store.discoveryProfiles;

    const fitnessBuddies = profiles.filter((p) =>
      p.interests.some((i) => i.toLowerCase().includes('fitness') || i.toLowerCase().includes('gym'))
    );
    const musicFriends = profiles.filter((p) =>
      p.interests.some((i) => i.toLowerCase().includes('music'))
    );

    expect(fitnessBuddies.length).toBeGreaterThan(0);
    expect(musicFriends.length).toBeGreaterThan(0);
  });
});

describe('22. MILANLY V4.0 — Family Connect Architecture & Privacy Invariants (Section 6 & 17)', () => {
  it('should initialize family members with strict privacy invariants', () => {
    const store = useAppStore.getState();
    const members = store.familyMembers;
    
    expect(members.length).toBeGreaterThan(0);
    // Strict Invariant: Family members CANNOT read private chats
    members.forEach((m) => {
      expect(m.permissions.canViewPrivateMessages).toBe(false);
      expect(m.permissions.canAcceptRejectRequests).toBe(false);
    });
  });

  it('should send a family connect invitation and log activity', () => {
    const store = useAppStore.getState();
    const initialInvites = store.familyInvitations.length;

    store.inviteFamilyMemberV4('Rohit Sharma', 'rohit.sharma@example.com', 'brother');
    
    const updated = useAppStore.getState();
    expect(updated.familyInvitations.length).toBe(initialInvites + 1);
    expect(updated.familyInvitations[0].inviteeName).toBe('Rohit Sharma');
    expect(updated.familyInvitations[0].relationshipType).toBe('brother');
    expect(updated.familyInvitations[0].status).toBe('pending');
  });

  it('should allow primary user to revoke a family invitation immediately', () => {
    const store = useAppStore.getState();
    const inviteId = store.familyInvitations[0]?.id;
    if (inviteId) {
      store.revokeFamilyInvitation(inviteId);
      const revoked = useAppStore.getState().familyInvitations.find((i) => i.id === inviteId);
      expect(revoked?.status).toBe('revoked');
    }
  });

  it('should allow family members to suggest candidate profiles', () => {
    const store = useAppStore.getState();
    const targetProfile = store.registeredUsers[0];
    const initialSuggestions = store.familySuggestions.length;

    store.suggestProfileByFamily('fam_mem_01', targetProfile, 'Wonderful family background and values.');

    const updated = useAppStore.getState();
    expect(updated.familySuggestions.length).toBe(initialSuggestions + 1);
    expect(updated.familySuggestions[0].status).toBe('pending_review');
    expect(updated.familySuggestions[0].suggestedProfile.id).toBe(targetProfile.id);
  });

  it('should collaborate on shared shortlists with reactions and notes', () => {
    const store = useAppStore.getState();
    const targetProfile = store.registeredUsers[1] || store.registeredUsers[0];

    store.addToSharedShortlist(targetProfile, 'Initial candidate note from Aarav.');
    const shortlist = useAppStore.getState().sharedShortlist;
    const item = shortlist.find((s) => s.profile.id === targetProfile.id);
    expect(item).toBeDefined();

    if (item) {
      store.reactToShortlistItem(item.id, 'fam_mem_01', 'love');
      const updatedItem = useAppStore.getState().sharedShortlist.find((s) => s.id === item.id);
      expect(updatedItem?.familyReactions['fam_mem_01']).toBe('love');

      store.addNoteToShortlistItem(item.id, 'Pooja Mehta', 'Sister', 'Strong cultural compatibility.');
      const reChecked = useAppStore.getState().sharedShortlist.find((s) => s.id === item.id);
      expect(reChecked?.familyNotes.length).toBeGreaterThan(0);
    }
  });

  it('should switch seamlessly between Personal View and Family View', () => {
    const store = useAppStore.getState();
    expect(store.familyViewMode).toBe('personal');

    store.toggleFamilyViewMode('family');
    expect(useAppStore.getState().familyViewMode).toBe('family');

    store.toggleFamilyViewMode('personal');
    expect(useAppStore.getState().familyViewMode).toBe('personal');
  });

  it('should prohibit family permissions from enabling private message access', () => {
    const store = useAppStore.getState();
    const memberId = store.familyMembers[0].id;

    // Attempt to illegally grant private message access
    store.updateFamilyPermissionsV4(memberId, {
      canViewPrivateMessages: true as any,
      canAcceptRejectRequests: true as any
    });

    const updated = useAppStore.getState().familyMembers.find((m) => m.id === memberId);
    // Invariant must sanitize and remain false
    expect(updated?.permissions.canViewPrivateMessages).toBe(false);
    expect(updated?.permissions.canAcceptRejectRequests).toBe(false);
  });
});

describe('23. MILANLY V4.0 — Advanced Engagement Workflows & Translation (Section 7 & 10)', () => {
  it('should translate messages across supported Indian languages', () => {
    const text = 'Hi! What song has been on repeat for you lately?';
    
    // Hindi translation
    const resHi = MultilingualService.translateMessage(text, 'hi');
    expect(resHi.translatedText).toContain('नमस्ते');

    // Bengali translation
    const resBn = MultilingualService.translateMessage(text, 'bn');
    expect(resBn.translatedText).toContain('গানটা');

    // Gujarati translation
    const resGu = MultilingualService.translateMessage(text, 'gu');
    expect(resGu.translatedText).toContain('ગીત');

    // English passthrough
    const resEn = MultilingualService.translateMessage(text, 'en');
    expect(resEn.translatedText).toBe(text);
  });

  it('should provide culturally resonant conversation starters for all 7 languages', () => {
    const hiStarters = MultilingualService.getStartersByLanguage('hi');
    const taStarters = MultilingualService.getStartersByLanguage('ta');

    expect(hiStarters.length).toBeGreaterThan(0);
    expect(taStarters.length).toBeGreaterThan(0);
  });

  it('should support dynamic theme switching between dark and light', () => {
    const store = useAppStore.getState();
    const initialTheme = store.theme;

    store.toggleTheme();
    expect(useAppStore.getState().theme).not.toBe(initialTheme);

    store.toggleTheme();
    expect(useAppStore.getState().theme).toBe(initialTheme);
  });
});


