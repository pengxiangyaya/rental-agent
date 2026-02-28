import axios from "axios";

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ModelClientOptions {
  modelIp: string;
  sessionHeader?: string | null;
}

export class ModelClient {
  private readonly baseUrl: string;
  private readonly sessionHeader?: string | null;

  constructor(options: ModelClientOptions) {
    this.baseUrl = `http://${options.modelIp}:8888`;
    this.sessionHeader = options.sessionHeader;
  }

  async chatCompletion(messages: ChatMessage[]): Promise<string> {
    const url = `${this.baseUrl}/v1/chat/completions`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (this.sessionHeader) {
      headers["Session-ID"] = this.sessionHeader;
    }

    const payload = {
      model: "",
      messages,
      stream: false,
    };

    const resp = await axios.post(url, payload, { headers });
    const data = resp.data;

    const content: string | undefined = data?.choices?.[0]?.message?.content ?? "";

    return content ?? "";
  }
}

