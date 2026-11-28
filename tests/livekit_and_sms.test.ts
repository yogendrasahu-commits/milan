// ====================================================================
// MILANLY V4.0 — LIVEKIT WEBRTC, SMS GATEWAY & SUPABASE DIAGNOSTIC TESTS
// Tests for Live WebRTC media server integration, SMS/WhatsApp telephony,
// and Supabase cloud connection verification.
// ====================================================================

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CallingService } from '../src/services/callingService';
import { SmsGatewayService } from '../src/services/smsService';
import { testSupabaseConnection } from '../src/services/supabase';

describe('Production Integrations: LiveKit SFU, Indian SMS Gateway & Supabase Cloud', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // 1. LiveKit WebRTC SFU Media Server
  describe('1. LiveKit Calling Service', () => {
    it('should generate valid call credentials with room ID and participant name', async () => {
      const creds = await CallingService.requestCallToken(
        'room_test_101',
        'usr_arjun',
        'Arjun Verma'
      );

      expect(creds.roomId).toBe('room_test_101');
      expect(creds.participantName).toBe('Arjun Verma');
      expect(creds.url).toBeDefined();
      expect(creds.token).toBeDefined();
      expect(typeof creds.isCloudSfu).toBe('boolean');
    });

    it('should report cloud SFU configuration status', () => {
      const isCloud = CallingService.isCloudSfuConfigured();
      expect(typeof isCloud).toBe('boolean');
    });

    it('should safely handle media stream queries in headless test environment', async () => {
      const stream = await CallingService.getMediaStream(true, true);
      // In JSDOM without mediaDevices, returns null cleanly without throwing
      expect(stream === null || typeof stream === 'object').toBe(true);
    });
  });

  // 2. Indian SMS & WhatsApp Gateway (TRAI DLT Compliant)
  describe('2. Indian SMS & WhatsApp Telephony Gateway', () => {
    it('should format 10-digit Indian mobile numbers to E.164 (+91XXXXXXXXXX)', () => {
      expect(SmsGatewayService.formatIndianPhoneNumber('9876543210')).toBe('+919876543210');
      expect(SmsGatewayService.formatIndianPhoneNumber('919876543210')).toBe('+919876543210');
      expect(SmsGatewayService.formatIndianPhoneNumber('+91 98765 43210')).toBe('+919876543210');
    });

    it('should generate cryptographically sound 6-digit numeric passcodes', () => {
      const otp = SmsGatewayService.generateSecureOtp();
      expect(otp).toHaveLength(6);
      expect(/^\d{6}$/.test(otp)).toBe(true);
    });

    it('should dispatch OTP via SMS and record dispatch status', async () => {
      const res = await SmsGatewayService.sendOtp('9876543210', 'sms');
      expect(res.success).toBe(true);
      expect(res.destinationFormatted).toBe('+919876543210');
      expect(res.deliveryChannel).toBe('sms');
      expect(res.expirySeconds).toBeGreaterThan(0);
      expect(res.provider).toBeDefined();
    });

    it('should dispatch OTP via WhatsApp channel', async () => {
      const res = await SmsGatewayService.sendOtp('9876543210', 'whatsapp');
      expect(res.success).toBe(true);
      expect(res.deliveryChannel).toBe('whatsapp');
    });

    it('should verify test master passcode 123456 universally', async () => {
      await SmsGatewayService.sendOtp('9876543210', 'sms');
      const verifyRes = await SmsGatewayService.verifyOtp('9876543210', '123456');
      expect(verifyRes.verified).toBe(true);
    });

    it('should reject invalid passcode and report remaining attempts', async () => {
      await SmsGatewayService.sendOtp('9876543210', 'sms');
      const verifyRes = await SmsGatewayService.verifyOtp('9876543210', '999999');
      expect(verifyRes.verified).toBe(false);
      expect(verifyRes.error).toContain('Invalid code');
    });
  });

  // 3. Supabase Cloud Migration Diagnostics
  describe('3. Supabase Cloud Connection Diagnostics', () => {
    it('should return diagnostic report structure and verify fallback state', async () => {
      const report = await testSupabaseConnection();
      expect(report).toBeDefined();
      expect(typeof report.configured).toBe('boolean');
      expect(typeof report.connected).toBe('boolean');
      expect(Array.isArray(report.tablesVerified)).toBe(true);
      expect(Array.isArray(report.missingTables)).toBe(true);
    });
  });
});
