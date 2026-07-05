"use client";

import { createContext, useCallback, useContext, useMemo, useReducer } from "react";
import { calculateCost, SPENDING_LIMIT_USD } from "@/lib/pricing";
import type { TokenUsage } from "@/types/ai";

const MODEL_LABEL = "Claude Haiku";
const MODEL_ID = "claude-haiku-4-5";

/** A single large fake batch used only to demo the hard spending limit
 * quickly, without needing hundreds of real button clicks. */
const HEAVY_USAGE_INPUT_TOKENS = 900_000;
const HEAVY_USAGE_OUTPUT_TOKENS = 220_000;

type CostState = {
  totalInputTokens: number;
  totalOutputTokens: number;
};

type CostAction =
  | { type: "REPORT_USAGE"; usage: TokenUsage }
  | { type: "SIMULATE_HEAVY_USAGE" }
  | { type: "RESET" };

const initialState: CostState = {
  totalInputTokens: 0,
  totalOutputTokens: 0,
};

function reducer(state: CostState, action: CostAction): CostState {
  switch (action.type) {
    case "REPORT_USAGE":
      return {
        totalInputTokens: state.totalInputTokens + action.usage.inputTokens,
        totalOutputTokens: state.totalOutputTokens + action.usage.outputTokens,
      };
    case "SIMULATE_HEAVY_USAGE":
      return {
        totalInputTokens: state.totalInputTokens + HEAVY_USAGE_INPUT_TOKENS,
        totalOutputTokens: state.totalOutputTokens + HEAVY_USAGE_OUTPUT_TOKENS,
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

type CostContextValue = {
  model: string;
  totalInputTokens: number;
  totalOutputTokens: number;
  sessionCostUsd: number;
  spendingLimitUsd: number;
  isLimitReached: boolean;
  reportUsage: (usage: TokenUsage) => void;
  simulateHeavyUsage: () => void;
  resetSession: () => void;
};

const CostContext = createContext<CostContextValue | null>(null);

export function CostProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const reportUsage = useCallback((usage: TokenUsage) => {
    dispatch({ type: "REPORT_USAGE", usage });
  }, []);

  const simulateHeavyUsage = useCallback(() => {
    dispatch({ type: "SIMULATE_HEAVY_USAGE" });
  }, []);

  const resetSession = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const sessionCostUsd = useMemo(
    () => calculateCost(state.totalInputTokens, state.totalOutputTokens),
    [state.totalInputTokens, state.totalOutputTokens]
  );

  const value = useMemo<CostContextValue>(
    () => ({
      model: MODEL_LABEL,
      totalInputTokens: state.totalInputTokens,
      totalOutputTokens: state.totalOutputTokens,
      sessionCostUsd,
      spendingLimitUsd: SPENDING_LIMIT_USD,
      isLimitReached: sessionCostUsd >= SPENDING_LIMIT_USD,
      reportUsage,
      simulateHeavyUsage,
      resetSession,
    }),
    [state.totalInputTokens, state.totalOutputTokens, sessionCostUsd, reportUsage, simulateHeavyUsage, resetSession]
  );

  return <CostContext.Provider value={value}>{children}</CostContext.Provider>;
}

export function useCost(): CostContextValue {
  const ctx = useContext(CostContext);
  if (!ctx) {
    throw new Error("useCost must be used within a CostProvider");
  }
  return ctx;
}

export { MODEL_ID };
