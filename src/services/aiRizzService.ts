// ====================================================================
// MILAN PLATFORM — AI RIZZ WINGMAN SERVICE
// High-EQ conversation opener and reply generator tailored for Gen-Z & Gen-Alpha.
// Generates witty, smooth, flirty, and deep icebreakers based on profile context.
// ====================================================================

import { Profile, RizzCategory, RizzSuggestion } from '../types';

export class AiRizzService {
  public static generateRizzSuggestions(partner: Profile): Record<RizzCategory, RizzSuggestion[]> {
    const name = partner.displayName.split(' ')[0];
    const topInterest = partner.interests?.[0] || 'coffee';
    const city = partner.city || 'Gurugram';
    const occupation = partner.occupation || 'Creative Professional';

    return {
      witty: [
        {
          id: `rizz_w1_${Date.now()}`,
          category: 'witty',
          vibeBadge: '⚡ High Wit',
          text: `On a scale from 1 to finding a great parking spot in ${city}, how would you rate your week? 🚗`,
        },
        {
          id: `rizz_w2_${Date.now()}`,
          category: 'witty',
          vibeBadge: '🎯 Playful',
          text: `I was going to say something smooth, but your note on ${topInterest.toLowerCase()} genuinely caught my eye. What’s your ultimate hot take on it? 👀`,
        },
        {
          id: `rizz_w3_${Date.now()}`,
          category: 'witty',
          vibeBadge: '☕ Chaotic Good',
          text: `Be honest ${name}: if we went for tacos at Cyber Hub, are you eating them with dignity or are we both making a chaotic mess? 🌮😂`,
        },
      ],
      flirty: [
        {
          id: `rizz_f1_${Date.now()}`,
          category: 'flirty',
          vibeBadge: '💖 Smooth Chemistry',
          text: `I usually don’t believe in 94% compatibility algorithms, but your smile and aesthetic are making a very strong argument, ${name}. ✨`,
        },
        {
          id: `rizz_f2_${Date.now()}`,
          category: 'flirty',
          vibeBadge: '🍷 Romantic Vibe',
          text: `A ${occupation} who appreciates ${topInterest.toLowerCase()}? I feel like I just stumbled across the rarest profile on Milan. 🥂`,
        },
        {
          id: `rizz_f3_${Date.now()}`,
          category: 'flirty',
          vibeBadge: '💫 Magnetic',
          text: `Quick question ${name}: are you as charming in person over hot pour-over coffee as you are on your profile? ☕😉`,
        },
      ],
      casual: [
        {
          id: `rizz_c1_${Date.now()}`,
          category: 'casual',
          vibeBadge: '🎧 Vibe Check',
          text: `Hey ${name}! If I handed you the aux cord on a night drive around ${city}, what’s the first song playing? 🎶`,
        },
        {
          id: `rizz_c2_${Date.now()}`,
          category: 'casual',
          vibeBadge: '🥐 Weekend Ritual',
          text: `Sunday morning debate: slow homemade brunch or heading out to a bakery café in town? ☕`,
        },
        {
          id: `rizz_c3_${Date.now()}`,
          category: 'casual',
          vibeBadge: '🌿 Low Key',
          text: `Hey! Loved your bio. What’s something you’re completely obsessed with lately that most people don’t know?`,
        },
      ],
      smooth: [
        {
          id: `rizz_s1_${Date.now()}`,
          category: 'smooth',
          vibeBadge: '✨ Ultra Smooth',
          text: `They say patience is a virtue, but waiting any longer to say hi to you seemed like a missed opportunity, ${name}. ✨`,
        },
        {
          id: `rizz_s2_${Date.now()}`,
          category: 'smooth',
          vibeBadge: '🥂 Effortless',
          text: `I had a whole opening line planned, but your energy made me forget it completely. How's your evening going?`,
        },
      ],
      deep: [
        {
          id: `rizz_d1_${Date.now()}`,
          category: 'deep',
          vibeBadge: '🧠 Soulful',
          text: `Skip the small talk: what’s a passion or project that completely makes you lose track of time when you’re doing it? 🎨`,
        },
        {
          id: `rizz_d2_${Date.now()}`,
          category: 'deep',
          vibeBadge: '🌌 Meaningful',
          text: `What’s something you used to believe about relationships that you completely changed your mind about?`,
        },
        {
          id: `rizz_d3_${Date.now()}`,
          category: 'deep',
          vibeBadge: '✨ Values',
          text: `What’s the kindest unexpected compliment someone has given you that has stuck with you for years?`,
        },
      ],
    };
  }
}
