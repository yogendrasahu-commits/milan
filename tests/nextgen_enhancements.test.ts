import { describe, it, expect, beforeEach } from 'vitest';
import { extractGreenFlags, calculateHonestProfileScore } from '../src/services/ethicalMatchingEngine';
import { useAppStore } from '../src/store/useAppStore';
import { Profile } from '../src/types';

describe('Next-Gen Enhancements: Green Flag AI, Honest Profile Score & Family Permissions', () => {
  const completeProfile: Profile = {
    id: 'usr_ananya',
    userId: 'usr_ananya',
    displayName: 'Ananya Sharma',
    age: 26,
    gender: 'female',
    bio: 'Product Designer exploring classical arts and quiet weekend escapes.',
    occupation: 'Lead Product Designer',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    verifiedBadges: {
      govtId: true,
      selfie: true,
      education: true,
      profession: true,
    },
    datingIntentions: ['Long-term relationship', 'Marriage-minded'],
    relationshipModes: {
      matrimony: true,
      dating: true,
      friendship: false,
      currentActive: 'matrimony',
    },
    diet: 'Vegetarian',
    interests: ['Design', 'Classical Music', 'Coffee Brewing'],
    smoking: 'Never',
    drinking: 'Socially',
    voiceBioUrl: 'https://cdn.milanly.app/audio/ananya_intro.m4a',
    voiceBioPrompt: 'What brings you genuine peace?',
    matrimonialDetails: {
      familyType: 'Nuclear Family',
      familyValues: 'Moderate',
      fatherOccupation: 'Retired Bank Manager',
      motherOccupation: 'Educator',
    },
    responseRatePercent: 98,
    responseTimeAvgMin: 12,
    photos: [
      { id: 'p1', url: 'https://example.com/photo1.jpg', isMain: true },
      { id: 'p2', url: 'https://example.com/photo2.jpg' },
      { id: 'p3', url: 'https://example.com/photo3.jpg' },
    ],
  };

  it('extractGreenFlags extracts all 6 green flags for a fully disclosed profile', () => {
    const flags = extractGreenFlags(completeProfile);
    expect(flags.length).toBe(6);

    const flagIds = flags.map((f) => f.id);
    expect(flagIds).toContain('gf_verified');
    expect(flagIds).toContain('gf_intent_lock');
    expect(flagIds).toContain('gf_thoughtful_bio');
    expect(flagIds).toContain('gf_voice_bio');
    expect(flagIds).toContain('gf_transparent_values');
    expect(flagIds).toContain('gf_passions');
  });

  it('extractGreenFlags omits voice intro and verified flags when not present', () => {
    const minimalProfile: Profile = {
      id: 'usr_minimal',
      userId: 'usr_minimal',
      displayName: 'Rohan',
      age: 28,
      gender: 'male',
      bio: 'Hello world',
      occupation: 'Developer',
      city: 'Delhi',
      photos: [],
    };

    const flags = extractGreenFlags(minimalProfile);
    const flagIds = flags.map((f) => f.id);
    expect(flagIds).not.toContain('gf_verified');
    expect(flagIds).not.toContain('gf_voice_bio');
  });

  it('calculateHonestProfileScore computes accurate weighted completeness', () => {
    const score = calculateHonestProfileScore(completeProfile);
    expect(score.percentage).toBeGreaterThanOrEqual(70);
    expect(score.completedPoints).toBeGreaterThan(0);
    expect(score.totalPoints).toBe(100);
    expect(score.breakdown.length).toBeGreaterThan(0);
  });

  it('calculateHonestProfileScore yields low percentage for incomplete profiles', () => {
    const emptyProfile: Profile = {
      id: 'usr_empty',
      userId: 'usr_empty',
      displayName: 'Anonymous',
      age: 25,
      gender: 'other',
      bio: '',
      occupation: '',
      city: '',
      photos: [],
    };

    const score = calculateHonestProfileScore(emptyProfile);
    expect(score.percentage).toBeLessThan(40);
  });

  it('enforces Family Connect strict security invariant: chat access and direct request acceptance always false', () => {
    const store = useAppStore.getState();
    const testMemberId = 'fam_mem_01';

    // Attempt to grant illegal permissions
    store.updateFamilyPermissionsV4(testMemberId, {
      canSuggestMatches: true,
      canViewPrivateMessages: true as any,
      canAcceptRejectRequests: true as any,
    });

    const updatedMember = useAppStore.getState().familyMembers.find((m) => m.id === testMemberId);
    expect(updatedMember).toBeDefined();
    // Security check: invariant strictly held
    expect(updatedMember?.permissions.canViewPrivateMessages).toBe(false);
    expect(updatedMember?.permissions.canAcceptRejectRequests).toBe(false);
    expect(updatedMember?.permissions.canSuggestMatches).toBe(true);

    // Audit check: activity log created
    const latestLog = useAppStore.getState().familyActivityLogs[0];
    expect(latestLog.activityType).toBe('permission_updated');
  });
});
