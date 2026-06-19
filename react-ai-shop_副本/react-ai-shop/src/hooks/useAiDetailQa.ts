import { useCallback, useState } from "react";
import type { ResAiDetailQa, ReqAiDetailQa } from "@/api/ai";
import { postAiDetailQa } from "@/api/ai";

export function useAiDetailQa() {
  const [data, setData] = useState<ResAiDetailQa | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ask = useCallback(async (payload: ReqAiDetailQa) => {
    try {
      setLoading(true);
      setError("");

      const result = await postAiDetailQa(payload);
      setData(result);

      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "AI 商品问答失败";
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
    ask,
    clear,
  };
}
