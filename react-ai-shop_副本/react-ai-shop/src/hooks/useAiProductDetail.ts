import { useMemo } from "react";
import type { ProductDetail, ProductCommentsData } from "@/types/product";
import { buildAiReviewSummaryPayload } from "@/utils/buildAiReviewSummaryPayload";
import { buildAiDecisionScorePayload } from "@/utils/buildAiDecisionScorePayload";

export function useAiProductDetail(
  product: ProductDetail | null,
  comments: ProductCommentsData | null,
) {
  const reviewPayload = useMemo(() => {
    return buildAiReviewSummaryPayload(product, comments);
  }, [product, comments]);

  const decisionPayload = useMemo(() => {
    return buildAiDecisionScorePayload(product, comments);
  }, [product, comments]);

  return {
    reviewPayload,
    decisionPayload,
  };
}
