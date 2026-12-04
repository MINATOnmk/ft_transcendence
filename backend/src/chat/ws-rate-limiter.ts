// simple rate limit for socket events, one counter per user and per event

type Limit = { limit: number; windowMs: number };

export const CHAT_WS_LIMITS: Record<string, Limit> = {
  sendMessage: { limit: 20, windowMs: 10000 },
  isTyping: { limit: 40, windowMs: 10000 },
  joinRoom: { limit: 60, windowMs: 10000 },
  markAsRead: { limit: 60, windowMs: 10000 },
};

export class WsRateLimiter {
  private counters = new Map<string, { count: number; start: number }>();

  constructor(
    private limits: Record<string, Limit> = CHAT_WS_LIMITS,
    private now: () => number = Date.now,
  ) {}

  consume(userId: string, event: string): boolean {
    const rule = this.limits[event];
    if (!rule) return true;

    const key = `${userId}:${event}`;
    const time = this.now();
    const counter = this.counters.get(key);

    if (!counter || time - counter.start >= rule.windowMs) {
      this.counters.set(key, { count: 1, start: time });
      return true;
    }
    if (counter.count >= rule.limit) return false;

    counter.count++;
    return true;
  }

  forget(userId: string) {
    for (const key of this.counters.keys()) {
      if (key.startsWith(userId + ':')) this.counters.delete(key);
    }
  }
}
