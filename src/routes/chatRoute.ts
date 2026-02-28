import { Router, Request, Response } from "express";
import { AgentCore } from "../agent/AgentCore";
import { SessionStore } from "../agent/SessionStore";
import { ChatRequestBody, ChatResponseBody } from "../types/api";

export function createChatRouter(): Router {
  const router = Router();
  const sessionStore = new SessionStore();
  const agentCore = new AgentCore(sessionStore);

  router.post(
    "/api/v1/chat",
    async (req: Request<unknown, unknown, ChatRequestBody>, res: Response<ChatResponseBody>) => {
      const start = Date.now();
      let statusCode = 200;

      try {
        const body = req.body || ({} as ChatRequestBody);
        const { model_ip, session_id, message } = body;

        if (!session_id || !message) {
          statusCode = 400;
          const now = Date.now();
          const responseBody: ChatResponseBody = {
            session_id: session_id || "",
            response: "参数缺失：session_id、message 为必填。",
            status: "error",
            tool_results: [],
            timestamp: Math.floor(now / 1000),
            duration_ms: now - start,
          };
          return res.status(statusCode).json(responseBody);
        }

        const sessionHeader = req.header("Session-ID") || null;

        const internalResult = await agentCore.handleMessage({
          modelIp: model_ip,
          sessionId: session_id,
          message,
          sessionHeader,
        });

        let responseField: string;
        if (internalResult.isHouseSearchDone) {
          responseField = JSON.stringify({
            message: internalResult.replyMessage,
            houses: internalResult.houses ?? [],
          });
        } else {
          responseField = internalResult.replyMessage;
        }

        const now = Date.now();
        const responseBody: ChatResponseBody = {
          session_id: session_id,
          response: responseField,
          status: "success",
          tool_results: internalResult.toolResults,
          timestamp: Math.floor(now / 1000),
          duration_ms: now - start,
        };

        return res.status(statusCode).json(responseBody);
      } catch (err) {
        console.error("[Agent] /api/v1/chat error:", err);
        const now = Date.now();
        const responseBody: ChatResponseBody = {
          session_id: (req.body as any)?.session_id || "",
          response: "Agent 内部错误，请稍后重试。",
          status: "error",
          tool_results: [],
          timestamp: Math.floor(now / 1000),
          duration_ms: now - start,
        };
        return res.status(500).json(responseBody);
      }
    },
  );

  return router;
}

