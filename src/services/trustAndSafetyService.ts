// ====================================================================
// MILANLY PLATFORM — TRUST & SAFETY ENGINE
// Implements Section 15: Trust & Safety, Suspicious Behavior Detection,
// Human Review Appeals, and Data Minimization Policies.
// ====================================================================

export type ReportCategory = 
  | 'financial_scam' 
  | 'harassment_abuse' 
  | 'fake_impersonation' 
  | 'inappropriate_content' 
  | 'underage_account' 
  | 'spam_bot';

export interface UserReport {
  id: string;
  reporterUserId: string;
  reportedUserId: string;
  reportedUserName: string;
  category: ReportCategory;
  details: string;
  evidenceUrls?: string[];
  status: 'pending' | 'under_review' | 'resolved' | 'dismissed';
  createdAt: string;
  resolvedAt?: string;
  moderatorNotes?: string;
}

export interface UserAppeal {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  suspensionReason: string;
  appealStatement: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: string;
  moderatorFeedback?: string;
}

export interface SuspiciousActivityAlert {
  id: string;
  userId: string;
  userName: string;
  riskScore: number; // 0 to 100
  triggers: string[];
  actionTaken: 'flagged' | 'rate_limited' | 'temporarily_frozen' | 'none';
  detectedAt: string;
}

// Scam & Financial fraud detection keywords
const FINANCIAL_FRAUD_KEYWORDS = [
  'crypto', 'forex', 'investment', 'send money', 'wire transfer',
  'gpay me', 'phonepe me', 'paytm me', 'gift card', 'telegram @',
  'whatsapp me on', 'bank transfer', 'earn daily', 'trading scheme'
];

export class TrustAndSafetyService {
  /**
   * Evaluates text for financial fraud, scam, or external redirect solicitation
   */
  public static analyzeMessageSafety(content: string): {
    isSuspicious: boolean;
    flags: string[];
    riskScore: number;
  } {
    const lower = content.toLowerCase();
    const matchedFlags: string[] = [];

    for (const kw of FINANCIAL_FRAUD_KEYWORDS) {
      if (lower.includes(kw)) {
        matchedFlags.push(`Financial/Redirect keyword detected: "${kw}"`);
      }
    }

    // Check for excessive repetitive links or phone numbers embedded
    const phonePattern = /\b[6-9]\d{9}\b/;
    if (phonePattern.test(content) && content.includes('http')) {
      matchedFlags.push('Suspicious URL paired with phone number in unverified chat');
    }

    const riskScore = Math.min(100, matchedFlags.length * 35);
    return {
      isSuspicious: matchedFlags.length > 0,
      flags: matchedFlags,
      riskScore,
    };
  }

  /**
   * Detects rapid bot-like spamming behaviors
   */
  public static detectBotBehavior(
    recentActionTimestamps: number[],
    maxActionsPerWindow: number = 8,
    windowMs: number = 60000 // 1 minute
  ): boolean {
    const now = Date.now();
    const actionsInWindow = recentActionTimestamps.filter((t) => now - t < windowMs);
    return actionsInWindow.length > maxActionsPerWindow;
  }

  /**
   * Detects impossible location velocity (e.g. 1000km in 10 minutes)
   */
  public static detectImpossibleLocationJump(
    prevLat: number,
    prevLng: number,
    prevTimestamp: number,
    newLat: number,
    newLng: number,
    newTimestamp: number
  ): boolean {
    const timeHours = (newTimestamp - prevTimestamp) / (1000 * 60 * 60);
    if (timeHours <= 0) return true; // Simultaneous divergent locations

    // Approximate Haversine distance
    const R = 6371; // Earth radius in km
    const dLat = ((newLat - prevLat) * Math.PI) / 180;
    const dLng = ((newLng - prevLng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((prevLat * Math.PI) / 180) *
        Math.cos((newLat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distanceKm = R * c;

    const speedKmH = distanceKm / timeHours;
    // Commercial aircraft travel ~900 km/h; anything exceeding 1000 km/h is flagged
    return distanceKm > 300 && speedKmH > 1000;
  }

  /**
   * Applies Data Minimization & Retention Schedule
   * Complies with India DPDP Act 2023:
   * - Government ID copies deleted 30 days after verification approval.
   * - Soft-deleted accounts purged permanently after 30-day grace period.
   * - Security audit logs retained for 180 days then anonymized.
   */
  public static getRetentionPolicy(): {
    idDocumentRetentionDays: number;
    accountDeletionGracePeriodDays: number;
    auditLogRetentionDays: number;
    description: string;
  } {
    return {
      idDocumentRetentionDays: 30,
      accountDeletionGracePeriodDays: 30,
      auditLogRetentionDays: 180,
      description:
        'In compliance with India Digital Personal Data Protection Act (DPDPA 2023), identity documents are automatically expunged 30 days after verification approval. Deleted accounts maintain a 30-day recovery grace period before permanent zero-trace deletion.',
    };
  }
}
