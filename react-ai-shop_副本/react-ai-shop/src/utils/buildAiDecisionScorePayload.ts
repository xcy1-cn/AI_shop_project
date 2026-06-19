import type { ProductDetail, ProductCommentsData } from "@/types/product";
import { buildAiBaseDetailPayload } from "./buildAiBaseDetailPayload";

function calcAverageStar(stars: number[]) {
  if (!stars.length) return 0;
  const sum = stars.reduce((total, item) => total + Number(item || 0), 0);
  return Number((sum / stars.length).toFixed(1));
}

export function buildAiDecisionScorePayload(
  product: ProductDetail | null,
  comments: ProductCommentsData | null,
  userIntent = "帮我判断这款商品是否值得买",
) {
  const base = buildAiBaseDetailPayload(product, comments);

  const discountRate =
    base.product && base.product.originPrice > 0
      ? Number((base.product.price / base.product.originPrice).toFixed(2))
      : 1;

  return {
    task: "decision_score",
    userIntent,
    product: base.product,
    metrics: {
      commentsTotal: base.commentsTotal,
      averageStar: calcAverageStar(base.comments.map((item) => item.star)),
      discountRate,
      sales: Number(base.product?.sales || 0),
      stock: Number(base.product?.stock || 0),
      serviceCount: Number(base.product?.serviceList.length || 0),
    },
    reviews: base.comments.slice(0, 20).map((item) => ({
      content: item.content,
      star: item.star,
    })),
  };
}
