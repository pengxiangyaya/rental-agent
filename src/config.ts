export const RENTAL_API_BASE_URL =
  process.env.RENTAL_API_BASE_URL || "http://7.221.6.201:8080";

// TODO: 将此处替换为你在比赛平台注册的真实工号，或通过环境变量传入
export const RENTAL_USER_ID =
  process.env.RENTAL_USER_ID || "PLEASE_SET_YOUR_COMPETITION_USER_ID";

// 默认挂牌平台：安居客
export const DEFAULT_LISTING_PLATFORM = "安居客";

// 如果评测方未在请求体中提供 model_ip，可使用此默认值（可选）
export const DEFAULT_MODEL_IP = process.env.DEFAULT_MODEL_IP || "";

