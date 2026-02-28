import type { HouseSearchItem } from "../rental/RentalApiClient";

export interface SessionContext {
  sessionId: string;
  history: { role: "user" | "assistant"; content: string }[];
  // 最近一次房源查询结果（用于“还有其他的吗”“就租最近的那套”这类指代）
  lastSearchResults?: HouseSearchItem[];
}

export class SessionStore {
  private sessions = new Map<string, SessionContext>();

  getOrCreate(sessionId: string): SessionContext {
    let ctx = this.sessions.get(sessionId);
    if (!ctx) {
      ctx = { sessionId, history: [] };
      this.sessions.set(sessionId, ctx);
    }
    return ctx;
  }

  appendUserMessage(sessionId: string, message: string) {
    const ctx = this.getOrCreate(sessionId);
    ctx.history.push({ role: "user", content: message });
  }

  appendAssistantMessage(sessionId: string, message: string) {
    const ctx = this.getOrCreate(sessionId);
    ctx.history.push({ role: "assistant", content: message });
  }
}


