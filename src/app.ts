import express from "express";
import { createChatRouter } from "./routes/chatRoute";

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(createChatRouter());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  return app;
}

