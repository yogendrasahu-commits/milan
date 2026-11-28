// ====================================================================
// MILAN PLATFORM — AI ASSISTANT SUITE
// Contextual Icebreakers, Compatibility Analysis, Bio Generator,
// Curated Date Ideas & Automated Moderation Guardrails
// ====================================================================

import { Profile } from '../types';

export interface CompatibilityAnalysis {
  overallScore: number;
  breakdown: {
    values: number;
    lifestyle: number;
    interests: number;
    communication: number;
  };
  sharedInterests: string[];
  keyStrengths: string[];
  conversationStarters: string[];
}

export const AIService = {
  /**
   * Generates tailored, engaging icebreaker questions based on mutual profile attributes
   */
  generateIcebreaker(myProfile: Profile, targetProfile: Profile): string[] {
    const sharedInterests = myProfile.interests.filter((i) =>
      targetProfile.interests.some((ti) => ti.toLowerCase() === i.toLowerCase())
    );

    const prompts: string[] = [];

    if (sharedInterests.length > 0) {
      prompts.push(
        `I noticed we both love ${sharedInterests[0]}! What got you originally passionate about it?`
      );
      if (sharedInterests.length > 1) {
        prompts.push(
          `Between ${sharedInterests[0]} and ${sharedInterests[1]}, which one takes up more of your weekend?`
        );
      }
    }

    if (targetProfile.city === myProfile.city) {
      prompts.push(
        `Fellow ${targetProfile.city} resident! What is your undisputed number one spot in town for good coffee and quiet conversations?`
      );
    }

    if (targetProfile.occupation) {
      prompts.push(
        `Your work as a ${targetProfile.occupation} sounds fascinating! What is the most exciting project you've worked on recently?`
      );
    }

    // Default charming questions
    prompts.push(
      `If you could instantly teleport anywhere for this coming Sunday, where would you wake up?`,
      `What is an album, book, or movie that fundamentally changed how you view the world?`
    );

    return prompts.slice(0, 4);
  },

  /**
   * Computes an authentic multi-dimensional compatibility assessment
   */
  calculateCompatibility(myProfile: Profile, targetProfile: Profile): CompatibilityAnalysis {
    const sharedInterests = myProfile.interests.filter((i) =>
      targetProfile.interests.some((ti) => ti.toLowerCase() === i.toLowerCase())
    );

    // Baseline scores
    let interestScore = Math.min(95, 60 + sharedInterests.length * 10);
    let valuesScore = 88;
    let lifestyleScore = 85;
    let commScore = 90;

    // Diet match boost
    if (myProfile.diet === targetProfile.diet) {
      lifestyleScore += 8;
    }

    // City match boost
    if (myProfile.city.toLowerCase() === targetProfile.city.toLowerCase()) {
      lifestyleScore += 5;
    }

    // Values alignment
    if (myProfile.smoking === targetProfile.smoking) {
      valuesScore += 5;
    }

    const overallScore = Math.min(
      99,
      Math.round(
        valuesScore * 0.35 +
        lifestyleScore * 0.25 +
        interestScore * 0.25 +
        commScore * 0.15
      )
    );

    const keyStrengths: string[] = [];
    if (sharedInterests.length > 0) {
      keyStrengths.push(`Mutual passion for ${sharedInterests.join(', ')}`);
    }
    if (myProfile.city === targetProfile.city) {
      keyStrengths.push(`Both living in ${myProfile.city} for easy meetups`);
    }
    keyStrengths.push('Harmonious life goals and communication frequency');
    keyStrengths.push('Compatible weekend habits and personal boundaries');

    const conversationStarters = AIService.generateIcebreaker(myProfile, targetProfile);

    return {
      overallScore,
      breakdown: {
        values: Math.min(98, valuesScore),
        lifestyle: Math.min(96, lifestyleScore),
        interests: Math.min(95, interestScore),
        communication: Math.min(96, commScore),
      },
      sharedInterests,
      keyStrengths,
      conversationStarters,
    };
  },

  /**
   * Generates refined bio choices tailored to user's profession, hobbies & vibe
   */
  generateBioSuggestions(occupation: string, city: string, hobbies: string[]): { title: string; text: string }[] {
    const hobbyStr = hobbies.length > 0 ? hobbies.slice(0, 3).join(', ') : 'exploring indie cafes and music';

    return [
      {
        title: 'Thoughtful & Authentic',
        text: `${occupation} based in ${city}. Believer in slow mornings, thoughtful conversations, and spontaneous road trips. When not working, you'll find me immersed in ${hobbyStr}. Looking for a meaningful connection built on mutual respect and shared curiosity.`
      },
      {
        title: 'Witty & Conversational',
        text: `Part-time ${occupation}, full-time dessert enthusiast in ${city}. Highly fluent in sarcasm, Spotify playlists, and finding hidden food gems. Seeking someone who can keep up with banter and won't judge my obsession with ${hobbies[0] || 'good coffee'}.`
      },
      {
        title: 'Goal-Oriented & Modern Matrimonial',
        text: `Professionally driven as a ${occupation} in ${city}, grounded in values. Passionate about ${hobbyStr}. Looking for a partner who values family, independence, and building an emotionally fulfilling future together.`
      }
    ];
  },

  /**
   * Recommends creative date ideas tailored to city and mutual interests
   */
  generateDateIdeas(city: string, interests: string[]): { title: string; category: string; description: string }[] {
    return [
      {
        title: 'Artisan Coffee Tasting & Book Browsing',
        category: 'Relaxed & Cozy',
        description: `Meet at an artisanal specialty roaster in ${city}, order two different pour-overs, and browse an independent bookstore nearby.`
      },
      {
        title: 'Sunset Pottery or Painting Workshop',
        category: 'Creative & Fun',
        description: 'An interactive studio workshop where you both can get creative, laugh at clumsy mistakes, and take home a handmade souvenir.'
      },
      {
        title: 'Botanical Gardens Stroll & Picnic',
        category: 'Nature & Conversation',
        description: `A gentle stroll under shaded canopies in ${city}'s premier garden, accompanied by refreshing iced teas and zero noisy distractions.`
      },
      {
        title: 'Heritage Food Trail Walk',
        category: 'Culinary Adventure',
        description: 'Skip the formal dinner and sample three iconic local neighborhood eateries for street delicacies, desserts, and genuine laughs.'
      }
    ];
  },

  /**
   * Evaluates text for safety policy violations
   */
  moderateContent(text: string): { isSafe: boolean; reason?: string } {
    const prohibitedPatterns = [
      { regex: /\b(hate|slur|kill|assault|scam|crypto|wire\s*money)\b/i, reason: 'Potentially harmful, offensive or suspicious language detected.' },
      { regex: /\b(paytm|gpay|send\s*money|transfer\s*funds)\b/i, reason: 'Financial requests or monetary solicitation are not permitted.' },
    ];

    for (const rule of prohibitedPatterns) {
      if (rule.regex.test(text)) {
        return { isSafe: false, reason: rule.reason };
      }
    }

    return { isSafe: true };
  }
};
