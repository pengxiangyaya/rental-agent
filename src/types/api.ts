// /api/v1/chat 请求体
export interface ChatRequestBody {
  model_ip?: string; // 优先使用请求体中的 model_ip，没有则用 DEFAULT_MODEL_IP
  session_id: string;
  message: string;
}

// tool_results 中单个工具结果
export interface ToolResult {
  name: string;
  success: boolean;
  output: string;
}

// /api/v1/chat 响应体
export interface ChatResponseBody {
  session_id: string;
  response: string; // 普通文本或 JSON 字符串
  status: "success" | "error";
  tool_results: ToolResult[];
  timestamp: number; // 秒级时间戳
  duration_ms: number; // 毫秒耗时
}

// Agent 内部返回结构
export interface AgentInternalResult {
  replyMessage: string;
  isHouseSearchDone: boolean; // 是否完成房源查询
  houses?: string[]; // 完成房源查询时的房源 ID 列表（最多 5 个）
  toolResults: ToolResult[];
}

