"use client";

import { useCallback, useState } from "react";
import { useCost } from "@/context/CostProvider";
import { useAiAvailability } from "@/context/AiAvailabilityProvider";
import type { StreamEvent } from "@/types/ai";

type UseAiStreamResult = {
  items: string[];
  isStreaming: boolean;
  error: string | null;
  run: (payload: Record<string, unknown>) => Promise<void>;
  reset: () => void;
};

/**
 * Shared client for both mocked AI route handlers: posts a JSON payload,
 * reads the SSE-shaped stream, accumulates progressive text per item index,
 * and reports final token usage to the cost tracker. Any failure (network
 * error, non-2xx, simulated outage) surfaces as a plain error string so
 * callers can render a graceful "unavailable" state instead of crashing.
 */
export function useAiStream(endpoint: string): UseAiStreamResult {
  const { reportUsage, isLimitReached } = useCost();
  const { simulateOutage } = useAiAvailability();
  const [items, setItems] = useState<string[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (payload: Record<string, unknown>) => {
      if (isLimitReached) {
        setError("Session spending limit reached.");
        return;
      }

      setIsStreaming(true);
      setError(null);
      setItems([]);

      const lines: string[] = [];

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, simulateOutage }),
        });

        if (!response.ok || !response.body) {
          throw new Error("AI features temporarily unavailable.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split("\n\n");
          buffer = parts.pop() ?? "";

          for (const part of parts) {
            if (!part.startsWith("data: ")) continue;
            const event = JSON.parse(part.slice(6)) as StreamEvent;

            if (event.type === "chunk") {
              lines[event.index] = (lines[event.index] ?? "") + event.text;
              setItems([...lines]);
            } else if (event.type === "done") {
              reportUsage(event.usage);
            } else if (event.type === "error") {
              throw new Error(event.message);
            }
          }
        }
      } catch {
        setError("AI features temporarily unavailable.");
        setItems([]);
      } finally {
        setIsStreaming(false);
      }
    },
    [endpoint, isLimitReached, simulateOutage, reportUsage]
  );

  const reset = useCallback(() => {
    setItems([]);
    setError(null);
  }, []);

  return { items, isStreaming, error, run, reset };
}
