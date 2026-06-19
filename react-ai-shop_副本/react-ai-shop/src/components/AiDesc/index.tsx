import { useEffect } from "react";
import { useProductDetailStore } from "@/store/useProductStore";

import AiReviewSummaryCard from "@/components/AiReviewSummaryCard";
import AiDecisionScoreCard from "@/components/AiDecisionScoreCard";
import AiDetailQaPanel from "@/components/AiDetailQaPanel";

import { useAiReviewSummary } from "@/hooks/useAiReviewSummary";
import { useAiDecisionScore } from "@/hooks/useAiDecisionScore";
import { useAiProductDetail } from "@/hooks/useAiProductDetail";

export default function ProductDetailPage() {
  const product = useProductDetailStore((state: { product: any; }) => state.product);
  const comments = useProductDetailStore((state: { comments: any; }) => state.comments);

  const {
    data: reviewSummaryData,
    loading: reviewSummaryLoading,
    error: reviewSummaryError,
    run: runReviewSummary,
  } = useAiReviewSummary();

  const {
    data: decisionScoreData,
    loading: decisionScoreLoading,
    error: decisionScoreError,
    run: runDecisionScore,
  } = useAiDecisionScore();

  const { reviewPayload, decisionPayload } = useAiProductDetail(
    product,
    comments,
  );

useEffect(() => {
  if (!product) return;

  runReviewSummary(reviewPayload);
  runDecisionScore(decisionPayload);
}, [
  product,
  reviewPayload,
  decisionPayload,
  runReviewSummary,
  runDecisionScore,
]);

  const handleRefreshReviewSummary = () => {
    runReviewSummary(reviewPayload);
  };

  const handleRefreshDecisionScore = () => {
    runDecisionScore(decisionPayload);
  };

  return (
    <>

      <AiDecisionScoreCard
        data={decisionScoreData}
        loading={decisionScoreLoading}
        error={decisionScoreError}
        onRefresh={handleRefreshDecisionScore}
      />

      <AiReviewSummaryCard
        data={reviewSummaryData}
        loading={reviewSummaryLoading}
        error={reviewSummaryError}
        onRefresh={handleRefreshReviewSummary}
      />

      <AiDetailQaPanel product={product} comments={comments} />
    </>
  );
}
