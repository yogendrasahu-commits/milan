// ====================================================================
// MILANLY PLATFORM — RATE LIMITER & ABUSE PREVENTION ENGINE
// Implements Section 15: Engineering Quality, API Rate Limiting & Abuse Prevention
// Token bucket algorithm protecting client state and API channels
// ====================================================================

export type RateLimitAction = 
  | 'send_connection_request' 
  | 'send_chat_message' 
  | 'submit_user_report' 
  | 'profile_search' 
  | 'send_virtual_gift';

export interface RateLimitRule {
  maxRequests: number;
  windowMs: number;
  blockDurationMs: number;
}

export const RATE_LIMIT_CONFIG: Record<RateLimitAction, RateLimitRule> = {
  send_connection_request: {
    maxRequests: 25,
    windowMs: 60 * 60 * 1000, // 25 requests per hour
    blockDurationMs: 15 * 60 * 1000, // 15 min cool down if exceeded
  },
  send_chat_message: {
    maxRequests: 30,
    windowMs: 30 * 1000, // 30 messages in 30 seconds
    blockDurationMs: 10 * 1000, // 10s cooldown
  },
  submit_user_report: {
    maxRequests: 5,
    windowMs: 60 * 60 * 1000, // 5 reports per hour
    blockDurationMs: 30 * 60 * 1000,
  },
  profile_search: {
    maxRequests: 60,
    windowMs: 60 * 1000, // 60 searches per minute
    blockDurationMs: 30 * 1000,
  },
  send_virtual_gift: {
    maxRequests: 10,
    windowMs: 60 * 60 * 1000, // 10 gifts per hour
    blockDurationMs: 15 * 60 * 1000,
  },
};

export class RateLimiterService {
  private static actionTimestamps: Map<string, number[]> = new Map();
  private static blockedUntil: Map<string, number> = new Map();

  /**
   * Checks whether an action by a specific user/IP is permitted
   */
  public static checkLimit(action: RateLimitAction, userId: string): {
    allowed: boolean;
    remaining: number;
    retryAfterMs?: number;
    errorReason?: string;
  } {
    const key = `${userId}:${action}`;
    const now = Date.now();
    const rule = RATE_LIMIT_CONFIG[action];

    // Check if actively blocked
    const activeBlockUntil = this.blockedUntil.get(key);
    if (activeBlockUntil && now < activeBlockUntil) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: activeBlockUntil - now,
        errorReason: `Rate limit exceeded. Please wait ${Math.ceil((activeBlockUntil - now) / 1000)}s before trying again.`,
      };
    }

    // Retrieve and filter timestamps within window
    const history = (this.actionTimestamps.get(key) || []).filter((t) => now - t < rule.windowMs);

    if (history.length >= rule.maxRequests) {
      // Impose temporary cooldown block
      this.blockedUntil.set(key, now + rule.blockDurationMs);
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: rule.blockDurationMs,
        errorReason: `Action limit reached (${rule.maxRequests} per window). Cooling down.`,
      };
    }

    // Action allowed — record timestamp
    history.push(now);
    this.actionTimestamps.set(key, history);

    return {
      allowed: true,
      remaining: rule.maxRequests - history.length,
    };
  }

  /**
   * Resets rate limit trackers (used for testing and authorized admin actions)
   */
  public static resetLimits(userId?: string): void {
    if (userId) {
      for (const key of this.actionTimestamps.keys()) {
        if (key.startsWith(`${userId}:`)) {
          this.actionTimestamps.delete(key);
          this.blockedUntil.delete(key);
        }
      }
    } else {
      this.actionTimestamps.clear();
      this.blockedUntil.clear();
    }
  }
}
