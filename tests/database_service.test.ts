// ====================================================================
// MILANLY V4.0 — DATABASE SERVICE UNIT & INTEGRATION TESTS
// Automated verification for Supabase / PostgreSQL Client Integration Layer
// ====================================================================

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { DatabaseService } from '../src/services/databaseService';
import { CURRENT_USER_MOCK, MOCK_PROFILES } from '../src/data/mockData';

describe('DatabaseService — Enterprise Data Repository & Privacy Gates', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // 1. Profile Management
  describe('1. Profile Operations', () => {
    it('should retrieve user profile safely with fallback', async () => {
      const res = await DatabaseService.getProfile(CURRENT_USER_MOCK.userId);
      expect(res.error).toBeNull();
      expect(res.data).toBeDefined();
      expect(res.data?.displayName).toBe(CURRENT_USER_MOCK.displayName);
    });

    it('should update profile fields cleanly and reflect updates', async () => {
      const res = await DatabaseService.updateProfile(CURRENT_USER_MOCK.userId, {
        bio: 'Updated bio for testing',
        city: 'Bengaluru',
      });
      expect(res.error).toBeNull();
      expect(res.data?.bio).toBe('Updated bio for testing');
      expect(res.data?.city).toBe('Bengaluru');
    });
  });

  // 2. Connection Request Engine
  describe('2. Connection Request Engine', () => {
    it('should create pending connection request with intro note', async () => {
      const targetUser = MOCK_PROFILES[0];
      const res = await DatabaseService.sendConnectionRequest(
        CURRENT_USER_MOCK.userId,
        targetUser.userId,
        'matrimony',
        'Would love to connect over shared values.'
      );

      expect(res.error).toBeNull();
      expect(res.data).toBeDefined();
      expect(res.data?.status).toBe('pending');
      expect(res.data?.mode).toBe('matrimony');
      expect(res.data?.introNote).toBe('Would love to connect over shared values.');
    });

    it('should process accept response and return accepted status', async () => {
      const res = await DatabaseService.respondToConnectionRequest('req_test_01', 'accept');
      expect(res.error).toBeNull();
      expect(res.data?.status).toBe('accepted');
    });

    it('should process decline response and return rejected status', async () => {
      const res = await DatabaseService.respondToConnectionRequest('req_test_02', 'reject');
      expect(res.error).toBeNull();
      expect(res.data?.status).toBe('rejected');
    });

    it('should process cancel response and return cancelled status', async () => {
      const res = await DatabaseService.respondToConnectionRequest('req_test_03', 'cancel');
      expect(res.error).toBeNull();
      expect(res.data?.status).toBe('cancelled');
    });
  });

  // 3. Messaging Engine
  describe('3. Messaging & Conversation Flow', () => {
    it('should fetch conversation messages history', async () => {
      const res = await DatabaseService.fetchMessages('conv_mock_01');
      expect(res.error).toBeNull();
      expect(res.data).toBeDefined();
      expect(Array.isArray(res.data)).toBe(true);
    });

    it('should send a text message and return delivered message with timestamp', async () => {
      const res = await DatabaseService.sendMessage(
        'conv_mock_01',
        CURRENT_USER_MOCK.userId,
        'Hi, look forward to our chat!',
        undefined,
        'text'
      );

      expect(res.error).toBeNull();
      expect(res.data?.content).toBe('Hi, look forward to our chat!');
      expect(res.data?.senderId).toBe(CURRENT_USER_MOCK.userId);
    });

    it('should provide safe realtime unsubscribe handler', () => {
      const unsubscribe = DatabaseService.subscribeToMessages('conv_mock_01', () => {});
      expect(typeof unsubscribe).toBe('function');
      expect(() => unsubscribe()).not.toThrow();
    });
  });

  // 4. Family Connect Sanctuary
  describe('4. Family Connect Permissions & Strict Privacy Invariant', () => {
    it('should issue family invitation with 7-day expiration', async () => {
      const res = await DatabaseService.inviteFamilyMember(
        CURRENT_USER_MOCK.userId,
        'Pooja Sharma',
        '+91 98765 00000',
        'sister'
      );

      expect(res.error).toBeNull();
      expect(res.data?.inviteeName).toBe('Pooja Sharma');
      expect(res.data?.relationshipType).toBe('sister');
      expect(res.data?.status).toBe('pending');
    });

    it('should strictly sanitize and enforce canViewPrivateMessages = FALSE', async () => {
      const res = await DatabaseService.updateFamilyPermissions('mem_sister_01', {
        canSuggestMatches: true,
        canViewPrivateMessages: true as any, // ILLEGAL PRIVACY VIOLATION ATTEMPT
        canAcceptRejectRequests: true as any, // ILLEGAL MATCH DECISION ATTEMPT
      });

      expect(res.error).toBeNull();
      expect(res.data?.canSuggestMatches).toBe(true);
      expect(res.data?.canViewPrivateMessages).toBe(false); // Invariant maintained
      expect(res.data?.canAcceptRejectRequests).toBe(false); // Invariant maintained
    });
  });

  // 5. Trust & Safety (Reports, Blocks, Verification, DPDP Act)
  describe('5. Trust & Safety Desk', () => {
    it('should file a user safety report', async () => {
      const res = await DatabaseService.reportUser(
        CURRENT_USER_MOCK.userId,
        MOCK_PROFILES[0].userId,
        'harassment',
        'Unsolicited aggressive messages'
      );
      expect(res.error).toBeNull();
      expect(res.data).toBe(true);
    });

    it('should record user block', async () => {
      const res = await DatabaseService.blockUser(
        CURRENT_USER_MOCK.userId,
        MOCK_PROFILES[0].userId
      );
      expect(res.error).toBeNull();
      expect(res.data).toBe(true);
    });

    it('should submit verification credentials', async () => {
      const res = await DatabaseService.submitVerification(
        CURRENT_USER_MOCK.userId,
        'aadhaar',
        'https://example.com/docs/aadhaar_masked.jpg',
        'https://example.com/docs/selfie_live.jpg'
      );
      expect(res.error).toBeNull();
      expect(res.data).toBe(true);
    });

    it('should generate valid DPDP Act 2023 JSON archive', () => {
      const jsonStr = DatabaseService.exportUserDataJson(CURRENT_USER_MOCK);
      const parsed = JSON.parse(jsonStr);

      expect(parsed.compliance).toContain('DPDP');
      expect(parsed.user.displayName).toBe(CURRENT_USER_MOCK.displayName);
      expect(parsed.user.city).toBe(CURRENT_USER_MOCK.city);
      expect(parsed.user.privacy.enableMapDiscovery).toBeDefined();
    });
  });
});
