import type { ProductDetail, ProductCommentsData } from "@/types/product";
import { buildAiBaseDetailPayload } from "./buildAiBaseDetailPayload";

function calcAverageStar(stars: number[]) {
  if (!stars.length) return 0;
  const sum = stars.reduce((total, item) => total + Number(item || 0), 0);
  return Number((sum / stars.length).toFixed(1));
}

export function buildAiReviewSummaryPayload(
  product: ProductDetail | null,
  comments: ProductCommentsData | null,
) {
  const base = buildAiBaseDetailPayload(product, comments);

  return {
    task: "review_summary",
    product: base.product,
    reviewStats: {
      total: base.commentsTotal,
      averageStar: calcAverageStar(base.comments.map((item) => item.star)),
    },
    reviews: base.comments.slice(0, 30).map((item) => ({
      username: item.username,
      content: item.content,
      star: item.star,
      createTime: item.createTime,
    })),
  };
}
