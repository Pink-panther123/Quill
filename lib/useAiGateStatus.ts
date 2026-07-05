"use client";

import { useCost } from "@/context/CostProvider";
import { useAiAvailability } from "@/context/AiAvailabilityProvider";

/**
 * Single source of truth for whether AI buttons should be disabled and why.
 * The spending limit takes precedence in the tooltip text when both the
 * limit and the simulated outage are active, since it's the more specific,
 * actionable state for the user to understand.
 */
export function useAiGateStatus(): { disabled: boolean; reason: string | null } {
  const { isLimitReached } = useCost();
  const { simulateOutage } = useAiAvailability();

  if (isLimitReached) {
    return { disabled: true, reason: "Session spending limit reached" };
  }
  if (simulateOutage) {
    return { disabled: true, reason: "AI features temporarily unavailable" };
  }
  return { disabled: false, reason: null };
}
