import type { ProductDetail, ProductCommentsData } from "@/types/product";

export type AiDetailBaseInput = {
  product: ProductDetail | null;
  comments: ProductCommentsData | null;
};

export type AiNormalizedComment = {
  id: number;
  username: string;
  content: string;
  star: number;
  createTime: string;
  avatar: string;
};

export type AiNormalizedProduct = {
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
};

export type AiNormalizedDetailPayload = {
  product: AiNormalizedProduct | null;
  commentsTotal: number;
  comments: AiNormalizedComment[];
};

export type AiReviewSummaryData = {
  summary: string;
  pros: string[];
  cons: string[];
  suitableUsers: string[];
  unsuitableUsers: string[];
  suggestion: string;
};

export type AiDecisionScoreData = {
  overallScore: number;
  priceScore: number;
  reviewScore: number;
  matchScore: number;
  risks: string[];
  conclusion: string;
};

export type AiDetailQaData = {
  answer: string;
};

export type AiRequestResult<T> = {
  data: T | null;
  loading: boolean;
  error: string;
};
