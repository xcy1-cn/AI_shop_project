import { useCallback, useState } from "react";
import type { ResAiReviewSummary, ReqAiReviewSummary } from "@/api/ai";
import { postAiReviewSummary } from "@/api/ai";

export function useAiReviewSummary() {
  const [data, setData] = useState<ResAiReviewSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const run = useCallback(async (payload: ReqAiReviewSummary) => {
    try {
      setLoading(true);
      setError("");

      const result = await postAiReviewSummary(payload);
      setData(result);

      return result;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "AI 评论总结生成失败";
      setError(message);
      setData(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setData(null);
    setError("");
  }, []);

  return {
    data,
    loading,
    error,
    run,
    clear,
  };
}
