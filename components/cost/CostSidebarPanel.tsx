"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCost } from "@/context/CostProvider";
import { useAiAvailability } from "@/context/AiAvailabilityProvider";

function formatUsd(value: number): string {
  return `$${value.toFixed(4)}`;
}

export function CostSidebarPanel() {
  const {
    model,
    totalInputTokens,
    totalOutputTokens,
    sessionCostUsd,
    spendingLimitUsd,
    isLimitReached,
    simulateHeavyUsage,
    resetSession,
  } = useCost();
  const { simulateOutage, setSimulateOutage } = useAiAvailability();
  const shouldReduceMotion = useReducedMotion();

  const progressPercent = Math.min(
    100,
    (sessionCostUsd / spendingLimitUsd) * 100
  );

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.18, ease: "easeOut" }}
      className="flex flex-col gap-3 rounded-xl2 border border-accent-100 bg-surface p-4 shadow-card"
    >
      <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
        AI Usage This Session
      </h2>

      <div className="flex items-center gap-2 text-xs font-medium text-accent-600">
        <span className="h-2 w-2 rounded-full bg-accent-500" />
        {model}
      </div>

      <div className="flex items-baseline gap-1">
        <span className="font-display text-xl font-semibold text-ink">
          {formatUsd(sessionCostUsd)}
        </span>
        <span className="text-xs text-ink-faint">
          / {formatUsd(spendingLimitUsd)}
        </span>
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-paper"
        role="progressbar"
        aria-valuenow={Math.round(progressPercent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Session spending toward hard limit"
      >
        <motion.div
          className={`h-full rounded-full ${
            isLimitReached ? "bg-danger" : "bg-accent-500"
          }`}
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: "easeOut" }}
        />
      </div>

      {isLimitReached && (
        <p
          role="alert"
          className="rounded-lg bg-danger-bg px-3 py-2 text-xs text-danger"
        >
          Session spending limit reached. AI features are disabled.
        </p>
      )}

      <dl className="flex flex-col gap-1">
        <div className="flex justify-between text-xs text-ink-soft">
          <dt>Input tokens</dt>
          <dd className="tabular-nums text-ink">
            {totalInputTokens.toLocaleString()}
          </dd>
        </div>
        <div className="flex justify-between text-xs text-ink-soft">
          <dt>Output tokens</dt>
          <dd className="tabular-nums text-ink">
            {totalOutputTokens.toLocaleString()}
          </dd>
        </div>
      </dl>

      <div className="h-px bg-border" />

      <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
        Demo controls
      </p>

      <button
        type="button"
        onClick={simulateHeavyUsage}
        className="min-h-[40px] w-full rounded-lg border border-accent-100 bg-accent-50 px-3 py-2 text-xs font-medium text-accent-600 transition-colors hover:bg-accent-500 hover:text-white"
      >
        Simulate heavy usage
      </button>

      <button
        type="button"
        onClick={resetSession}
        className="min-h-[40px] w-full rounded-lg border border-border px-3 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-border-strong hover:text-ink"
      >
        Reset session
      </button>

      <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs text-ink-soft">
        <input
          type="checkbox"
          checked={simulateOutage}
          onChange={(e) => setSimulateOutage(e.target.checked)}
          className="h-4 w-4 cursor-pointer accent-danger"
        />
        Simulate AI outage
      </label>
    </motion.div>
  );
}
