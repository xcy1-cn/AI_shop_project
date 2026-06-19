import { useCallback, useState } from "react";
import type { ResAiDecisionScore, ReqAiDecisionScore } from "@/api/ai";
import { postAiDecisionScore } from "@/api/ai";

export function useAiDecisionScore() {
  const [data, setData] = useState<ResAiDecisionScore | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const run = useCallback(async (payload: ReqAiDecisionScore) => {
    try {
      setLoading(true);
      setError("");

      const result = await postAiDecisionScore(payload);
      setData(result);

      return result;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "AI 购买决策评分生成失败";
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
