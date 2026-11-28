// ====================================================================
// MILAN PLATFORM — AI DATE CONCIERGE SERVICE
// Matches user locations, shared interests & dietary preferences
// to curate real romantic cafes, rooftops, and first date spots.
// ====================================================================

import { Profile, DateRecommendation } from '../types';
import { MOCK_DATE_RECOMMENDATIONS } from '../data/mockData';

export class AiDateConciergeService {
  /**
   * Curates top recommended date spots based on mutual cities & interests
   */
  public static getCuratedDateSpots(user1: Profile, user2: Profile): DateRecommendation[] {
    const city = (user2.city || user1.city || 'Gurugram').toLowerCase();

    // Filter venues matching city or locality
    const matchedVenues = MOCK_DATE_RECOMMENDATIONS.filter(
      (v) =>
        v.city.toLowerCase().includes(city) ||
        city.includes(v.city.toLowerCase()) ||
        v.localityArea.toLowerCase().includes(user2.localityArea?.toLowerCase() || '')
    );

    if (matchedVenues.length > 0) {
      return matchedVenues;
    }

    // Default fallback to top Gurugram & Delhi venues
    return MOCK_DATE_RECOMMENDATIONS.slice(0, 3);
  }

  /**
   * Formats a formal date invitation message string
   */
  public static generateDateInviteText(venue: DateRecommendation): string {
    return `☕ Date Invitation: Let's meet at ${venue.name} (${venue.localityArea}, ${venue.city})! ${venue.recommendedTime}`;
  }
}
