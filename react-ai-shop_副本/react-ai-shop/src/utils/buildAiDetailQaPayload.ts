import type { ProductDetail, ProductCommentsData } from "@/types/product";
import { buildAiBaseDetailPayload } from "./buildAiBaseDetailPayload";

function calcAverageStar(stars: number[]) {
  if (!stars.length) return 0;
  const sum = stars.reduce((total, item) => total + Number(item || 0), 0);
  return Number((sum / stars.length).toFixed(1));
}

export function buildAiDetailQaPayload(
  product: ProductDetail | null,
  comments: ProductCommentsData | null,
  question: string,
) {
  const base = buildAiBaseDetailPayload(product, comments);

  return {
    task: "detail_qa",
    question: String(question || "").trim(),
    product: base.product,
    reviewStats: {
      total: base.commentsTotal,
      averageStar: calcAverageStar(base.comments.map((item) => item.star)),
    },
    reviews: base.comments.slice(0, 20).map((item) => ({
      username: item.username,
      content: item.content,
      star: item.star,
      createTime: item.createTime,
    })),
  };
}
