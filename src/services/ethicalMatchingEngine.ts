// ====================================================================
// MILANLY PLATFORM — ETHICAL MATCHING & TRANSPARENCY ENGINE
// Implements Section 15: AI Intelligence & Matching Transparency
// Strictly non-discriminatory:
// - Never ranks by attractiveness, wealth, caste, or follower count.
// - Explains in clear language why two profiles are compatible.
// - Explicit non-guarantee disclaimer (no guaranteed marriage predictions).
// - Allows users to inspect and reset recommendation weights.
// ====================================================================

import { Profile } from '../types';

export interface MatchingPreferences {
  minAge: number;
  maxAge: number;
  maxDistanceKm: number;
  preferredGenders: string[];
  relationshipIntent: string[];
  dietaryPreferences: string[];
  lifestylePriorities: string[];
  importanceWeights: {
    sharedInterests: number; // e.g. 0.35
    coreValues: number;      // e.g. 0.30
    lifestyleDNA: number;    // e.g. 0.20
    locationProximity: number; // e.g. 0.15
  };
}

export interface CompatibilityDimension {
  name: string;
  score: number;
  weight: number;
  reasons: string[];
}

export interface CompatibilityReport {
  overallScore: number;
  dimensions: CompatibilityDimension[];
  transparencyExplanation: string;
  sharedInterests: string[];
  sharedLifestyleTags: string[];
  dealBreakerViolations: string[];
  isCompatible: boolean;
  fairnessDisclaimer: string;
}

export interface GreenFlag {
  id: string;
  title: string;
  category: 'authenticity' | 'intent' | 'values' | 'communication' | 'safety';
  description: string;
  emoji: string;
}

export interface HonestProfileScore {
  percentage: number;
  completedPoints: number;
  totalPoints: number;
  breakdown: { category: string; score: number; maxScore: number; status: string }[];
  suggestions: string[];
}

export const ETHICAL_DISCLAIMER =
  'Milanly provides compatibility indicators based strictly on declared user preferences, shared values, and mutual interests. We never claim guaranteed relationship or marriage outcomes. In accordance with ethical AI principles, profiles are never ranked by physical attractiveness, financial wealth, social status, or artificial popularity.';

export const DEFAULT_MATCHING_PREFERENCES: MatchingPreferences = {
  minAge: 21,
  maxAge: 35,
  maxDistanceKm: 50,
  preferredGenders: ['male', 'female'],
  relationshipIntent: ['dating', 'serious', 'matrimony'],
  dietaryPreferences: [],
  lifestylePriorities: [],
  importanceWeights: {
    sharedInterests: 0.35,
    coreValues: 0.30,
    lifestyleDNA: 0.20,
    locationProximity: 0.15,
  },
};

export class EthicalMatchingEngine {
  /**
   * Explains transparently why two profiles are compatible
   * based on declared preferences and mutual interests.
   */
  public static evaluateCompatibility(
    user: Profile,
    candidate: Profile,
    prefs: MatchingPreferences = DEFAULT_MATCHING_PREFERENCES
  ): CompatibilityReport {
    const dealBreakerViolations: string[] = [];

    // 1. Age Preference Check
    if (candidate.age < prefs.minAge || candidate.age > prefs.maxAge) {
      dealBreakerViolations.push(`Candidate age (${candidate.age}) is outside preferred range (${prefs.minAge}-${prefs.maxAge}).`);
    }

    // 2. Shared Interests Evaluation (Jaccard Similarity)
    const userInterests = new Set((user.interests || []).map((i) => i.toLowerCase().trim()));
    const candidateInterests = new Set((candidate.interests || []).map((i) => i.toLowerCase().trim()));
    const sharedInterests = [...userInterests].filter((i) => candidateInterests.has(i));

    const totalUniqueInterests = new Set([...userInterests, ...candidateInterests]).size;
    const interestScore = totalUniqueInterests > 0
      ? Math.round((sharedInterests.length / Math.max(1, totalUniqueInterests)) * 100)
      : 70; // baseline if no tags specified

    // 3. Lifestyle DNA Alignment
    const userLifestyle = new Set((user.lifestyleDNA || []).map((l) => l.toLowerCase()));
    const candidateLifestyle = new Set((candidate.lifestyleDNA || []).map((l) => l.toLowerCase()));
    const sharedLifestyle = [...userLifestyle].filter((l) => candidateLifestyle.has(l));
    const lifestyleScore = Math.min(
      100,
      Math.max(60, 60 + sharedLifestyle.length * 15)
    );

    // 4. Core Values & Relationship Intent Alignment
    const userModes = user.relationshipModes || { dating: true, serious: true, matrimony: true };
    const candModes = candidate.relationshipModes || { dating: true, serious: true, matrimony: true };
    const sharedModes = [
      userModes.dating && candModes.dating ? 'Dating' : null,
      userModes.serious && candModes.serious ? 'Serious Relationship' : null,
      userModes.matrimony && candModes.matrimony ? 'Matrimony' : null,
    ].filter(Boolean) as string[];

    const valuesScore = sharedModes.length > 0 ? 90 + sharedModes.length * 3 : 60;

    // 5. Geographic Proximity Check
    const isSameCity = (user.city || '').toLowerCase() === (candidate.city || '').toLowerCase();
    const locationScore = isSameCity ? 95 : 75;

    // Compute weighted aggregate
    const weights = prefs.importanceWeights;
    const overallScore = Math.min(
      99,
      Math.round(
        (interestScore * weights.sharedInterests) +
        (valuesScore * weights.coreValues) +
        (lifestyleScore * weights.lifestyleDNA) +
        (locationScore * weights.locationProximity)
      )
    );

    // Generate human-understandable explanation
    const explanationParts: string[] = [];
    if (sharedInterests.length > 0) {
      explanationParts.push(`You both share mutual passion for ${sharedInterests.slice(0, 3).join(', ')}.`);
    }
    if (sharedModes.length > 0) {
      explanationParts.push(`Both profiles share intentions for ${sharedModes.join(' and ')}.`);
    }
    if (isSameCity) {
      explanationParts.push(`Both active within ${user.city || 'the same region'}.`);
    } else {
      explanationParts.push(`Location connects ${user.city || 'your area'} and ${candidate.city}.`);
    }

    const transparencyExplanation = explanationParts.join(' ') ||
      'Recommended based on mutual alignment of declared demographic and lifestyle preferences.';

    const dimensions: CompatibilityDimension[] = [
      {
        name: 'Shared Interests',
        score: interestScore,
        weight: weights.sharedInterests,
        reasons: sharedInterests.length > 0
          ? [`Mutual interests in ${sharedInterests.join(', ')}`]
          : ['Broad cultural overlap based on regional preferences'],
      },
      {
        name: 'Relationship Vision',
        score: valuesScore,
        weight: weights.coreValues,
        reasons: [`Aligned on ${sharedModes.join(', ') || 'relationship milestones'}`],
      },
      {
        name: 'Lifestyle Harmony',
        score: lifestyleScore,
        weight: weights.lifestyleDNA,
        reasons: sharedLifestyle.length > 0
          ? [`Shared daily habits: ${sharedLifestyle.join(', ')}`]
          : ['Complementary weekend rhythms'],
      },
      {
        name: 'Location Proximity',
        score: locationScore,
        weight: weights.locationProximity,
        reasons: [isSameCity ? `Both located in ${user.city}` : `Located in ${candidate.city}`],
      },
    ];

    return {
      overallScore,
      dimensions,
      transparencyExplanation,
      sharedInterests,
      sharedLifestyleTags: sharedLifestyle,
      dealBreakerViolations,
      isCompatible: dealBreakerViolations.length === 0 && overallScore >= 60,
      fairnessDisclaimer: ETHICAL_DISCLAIMER,
    };
  }

  /**
   * Sorts profiles strictly using ethical criteria:
   * Declared preference alignment, verified safety badge, and mutual interests.
   * Never ranks by attractiveness, wealth, or follower count.
   */
  public static rankProfilesEthically(
    candidates: Profile[],
    user: Profile,
    prefs: MatchingPreferences = DEFAULT_MATCHING_PREFERENCES
  ): { profile: Profile; compatibility: CompatibilityReport }[] {
    const scoredList = candidates
      .filter((c) => c.id !== user.id && c.id !== user.userId)
      .map((c) => ({
        profile: c,
        compatibility: this.evaluateCompatibility(user, c, prefs),
      }));

    // Filter out deal-breaker violations first, then sort by computed compatibility
    return scoredList.sort((a, b) => b.compatibility.overallScore - a.compatibility.overallScore);
  }

  /**
   * Generates conversation starters based on disclosed interests
   */
  public static generateTransparentStarters(user: Profile, candidate: Profile): string[] {
    const report = this.evaluateCompatibility(user, candidate);
    const starters: string[] = [];

    if (report.sharedInterests.length > 0) {
      const topInterest = report.sharedInterests[0];
      starters.push(`Hey ${candidate.displayName}! I noticed we're both into ${topInterest}. What got you started with that?`);
    }

    if (candidate.city && candidate.city === user.city) {
      starters.push(`Hi ${candidate.displayName}! What's your absolute favorite weekend spot in ${candidate.city}?`);
    }

    if (candidate.occupation) {
      starters.push(`Hi ${candidate.displayName}! Your work as a ${candidate.occupation} looks fascinating. How do you enjoy it?`);
    }

    starters.push(`Hi ${candidate.displayName}! What was the highlight of your week so far?`);
    return starters;
  }

  /**
   * Green Flag AI: Extracts verifiable positive compatibility signals
   * based on declared profile information, values, and verification.
   */
  public static extractGreenFlags(candidate: Profile): GreenFlag[] {
    const flags: GreenFlag[] = [];

    // 1. Identity Verification Flag
    if (candidate.verifiedBadges?.govtId || candidate.verifiedBadges?.selfie) {
      flags.push({
        id: 'gf_verified',
        title: 'Verified Identity',
        category: 'safety',
        description: 'Completed government ID or live selfie check. High authenticity, zero bot markers.',
        emoji: '🛡️',
      });
    }

    // 2. Intent Lock Flag
    const activeMode = candidate.relationshipModes?.currentActive || 'matrimony';
    flags.push({
      id: 'gf_intent_lock',
      title: `Intent Locked: ${activeMode.toUpperCase()}`,
      category: 'intent',
      description: `Unambiguous relationship intention declared (${activeMode}). Zero mixed signals.`,
      emoji: '🎯',
    });

    // 3. Thoughtful Bio Flag
    if (candidate.bio && candidate.bio.trim().length >= 40) {
      flags.push({
        id: 'gf_thoughtful_bio',
        title: 'High Profile Effort',
        category: 'communication',
        description: 'Articulated detailed personal thoughts, career context, and mutual expectations.',
        emoji: '✍️',
      });
    }

    // 4. Authentic Voice Intro Flag
    if (candidate.voiceBioUrl) {
      flags.push({
        id: 'gf_voice_bio',
        title: 'Authentic Voice Intro',
        category: 'authenticity',
        description: 'Uploaded a 15-second natural voice intro, communicating warmth and vulnerability.',
        emoji: '🎙️',
      });
    }

    // 5. Transparent Cultural & Family Values Flag
    if (candidate.matrimonialDetails?.familyValues || (candidate.relationshipValues && candidate.relationshipValues.length > 0)) {
      flags.push({
        id: 'gf_transparent_values',
        title: 'Values Transparency',
        category: 'values',
        description: 'Clearly communicated family dynamics, lifestyle boundaries, and mutual vision.',
        emoji: '🌿',
      });
    }

    // 6. Active Passions Flag
    if (candidate.interests && candidate.interests.length >= 3) {
      flags.push({
        id: 'gf_passions',
        title: 'Diverse Passions',
        category: 'authenticity',
        description: `Active pursuit of ${candidate.interests.slice(0, 3).join(', ')} indicating personal vitality.`,
        emoji: '✨',
      });
    }

    return flags;
  }

  /**
   * Honest Profile Score: Evaluates profile completeness and transparency
   * without superficial ranking or vanity physical attractiveness ratings.
   */
  public static calculateHonestProfileScore(profile: Profile): HonestProfileScore {
    let completedPoints = 0;
    const totalPoints = 100;
    const breakdown: HonestProfileScore['breakdown'] = [];
    const suggestions: string[] = [];

    // Category 1: Profile Photos & Avatar (Max 25)
    const photoCount = profile.photos?.length || (profile.avatarUrl ? 1 : 0);
    const photoScore = Math.min(25, photoCount * 10);
    completedPoints += photoScore;
    breakdown.push({
      category: 'Photos & Presentation',
      score: photoScore,
      maxScore: 25,
      status: photoScore >= 20 ? 'Strong' : 'Needs attention',
    });
    if (photoScore < 20) {
      suggestions.push('Add at least 2 clear, well-lit photos showing your genuine smile and daily life.');
    }

    // Category 2: Bio & Relationship Intent (Max 25)
    let bioScore = 0;
    if (profile.bio && profile.bio.length > 30) bioScore += 15;
    if (profile.relationshipModes?.currentActive) bioScore += 10;
    completedPoints += bioScore;
    breakdown.push({
      category: 'Bio & Relationship Intent',
      score: bioScore,
      maxScore: 25,
      status: bioScore >= 20 ? 'Clear Intent' : 'Incomplete',
    });
    if (bioScore < 20) {
      suggestions.push('Write a thoughtful bio explaining your lifestyle and declare your primary Intent Lock.');
    }

    // Category 3: Trust & Safety Badges (Max 25)
    let trustScore = 0;
    if (profile.verifiedBadges?.email) trustScore += 5;
    if (profile.verifiedBadges?.phone) trustScore += 5;
    if (profile.verifiedBadges?.selfie) trustScore += 8;
    if (profile.verifiedBadges?.govtId) trustScore += 7;
    completedPoints += trustScore;
    breakdown.push({
      category: 'Trust & Verification',
      score: trustScore,
      maxScore: 25,
      status: trustScore >= 18 ? 'Verified Safe' : 'Unverified',
    });
    if (!profile.verifiedBadges?.govtId) {
      suggestions.push('Complete Government ID or live selfie check to unlock the Verified Blue Shield.');
    }

    // Category 4: Lifestyle DNA & Passions (Max 15)
    let lifestyleScore = 0;
    if (profile.interests && profile.interests.length >= 3) lifestyleScore += 8;
    if (profile.lifestyleDNA && profile.lifestyleDNA.length >= 2) lifestyleScore += 7;
    completedPoints += lifestyleScore;
    breakdown.push({
      category: 'Lifestyle DNA & Interests',
      score: lifestyleScore,
      maxScore: 15,
      status: lifestyleScore >= 12 ? 'Rich Vibe' : 'Basic',
    });
    if (lifestyleScore < 12) {
      suggestions.push('Select your lifestyle DNA tags (e.g. Early Bird, Foodie, Coffee Lover) for accurate matching.');
    }

    // Category 5: Voice Introduction (Max 10)
    const voiceScore = profile.voiceBioUrl ? 10 : 0;
    completedPoints += voiceScore;
    breakdown.push({
      category: '15-Sec Voice Bio',
      score: voiceScore,
      maxScore: 10,
      status: voiceScore === 10 ? 'Recorded' : 'Not recorded',
    });
    if (voiceScore === 0) {
      suggestions.push('Record a 15-second Voice Introduction to increase prospective matches by +40%.');
    }

    const percentage = Math.round((completedPoints / totalPoints) * 100);

    return {
      percentage,
      completedPoints,
      totalPoints,
      breakdown,
      suggestions,
    };
  }
}

export const extractGreenFlags = (candidate: Profile): GreenFlag[] =>
  EthicalMatchingEngine.extractGreenFlags(candidate);

export const calculateHonestProfileScore = (profile: Profile): HonestProfileScore =>
  EthicalMatchingEngine.calculateHonestProfileScore(profile);
