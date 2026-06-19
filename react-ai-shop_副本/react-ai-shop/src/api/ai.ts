import request from "@/utils/request";

const baseURL = import.meta.env.VITE_API_BASE_URL;

// =========================
// 原推荐接口
// =========================

export type ReqAiRecommend = {
  query: string;
};

export type ResAiRecommend = {
  content: string;
};

// 普通 AI 接口
export function postAiRecommend(data: ReqAiRecommend) {
  return request.post<ResAiRecommend>("/ai/recommend", data);
}

// 流式 AI 数据接口（支持用户主动停止 + 重新生成）
export async function streamAiRecommend(query: string, signal?: AbortSignal) {
  const res = await fetch(`${baseURL}/ai/recommend`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
    signal,
  });

  if (!res.ok) {
    throw new Error("流式请求失败");
  }

  if (!res.body) {
    throw new Error("当前浏览器不支持流式读取");
  }

  return res.body;
}

// =========================
// 商品详情 AI 公共类型
// =========================

export type AiProductPayload = {
  id: number;
  title: string;
  desc: string;
  price: number;
  originPrice: number;
  sales: number;
  stock: number;
  cover: string[];
  serviceList: string[];
  detailImages: string[];
} | null;

export type AiReviewItem = {
  username?: string;
  content: string;
  star?: number;
  createTime?: string;
};

export type ReqAiReviewSummary = {
  task: "review_summary";
  product: AiProductPayload;
  reviewStats: {
    total: number;
    averageStar: number;
  };
  reviews: AiReviewItem[];
};

export type ResAiReviewSummary = {
  summary: string;
  pros: string[];
  cons: string[];
  suitableUsers: string[];
  unsuitableUsers: string[];
  suggestion: string;
};

export type ReqAiDecisionScore = {
  task: "decision_score";
  userIntent?: string;
  product: AiProductPayload;
  metrics: {
    commentsTotal: number;
    averageStar: number;
    discountRate: number;
    sales: number;
    stock: number;
    serviceCount: number;
  };
  reviews: AiReviewItem[];
};

export type ResAiDecisionScore = {
  overallScore: number;
  priceScore: number;
  reviewScore: number;
  matchScore: number;
  risks: string[];
  conclusion: string;
};

export type ReqAiDetailQa = {
  task: "detail_qa";
  question: string;
  product: AiProductPayload;
  reviewStats: {
    total: number;
    averageStar: number;
  };
  reviews: AiReviewItem[];
};

export type ResAiDetailQa = {
  answer: string;
};

// =========================
// 商品详情 AI 接口
// =========================

export function postAiReviewSummary(data: ReqAiReviewSummary) {
  return request.post<ResAiReviewSummary>("/ai/review-summary", data);
}

export function postAiDecisionScore(data: ReqAiDecisionScore) {
  return request.post<ResAiDecisionScore>("/ai/decision-score", data);
}

export function postAiDetailQa(data: ReqAiDetailQa) {
  return request.post<ResAiDetailQa>("/ai/detail-qa", data);
}
