"use client";

import { useCost } from "@/context/CostProvider";
import { useAiAvailability } from "@/context/AiAvailabilityProvider";
import styles from "./CostSidebarPanel.module.css";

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

  const progressPercent = Math.min(
    100,
    (sessionCostUsd / spendingLimitUsd) * 100
  );

  return (
    <div className={styles.panel}>
      <h2 className={styles.heading}>AI Usage This Session</h2>

      <div className={styles.model}>
        <span className={styles.modelDot} aria-hidden="true" />
        {model}
      </div>

      <div className={styles.costRow}>
        <span className={styles.costValue}>{formatUsd(sessionCostUsd)}</span>
        <span className={styles.costLimit}>/ {formatUsd(spendingLimitUsd)}</span>
      </div>

      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-valuenow={Math.round(progressPercent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Session spending toward hard limit"
      >
        <div
          className={
            isLimitReached
              ? `${styles.progressFill} ${styles.progressFillDanger}`
              : styles.progressFill
          }
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {isLimitReached && (
        <p className={styles.limitNotice} role="alert">
          Session spending limit reached. AI features are disabled.
        </p>
      )}

      <dl className={styles.tokenStats}>
        <div className={styles.tokenStat}>
          <dt>Input tokens</dt>
          <dd>{totalInputTokens.toLocaleString()}</dd>
        </div>
        <div className={styles.tokenStat}>
          <dt>Output tokens</dt>
          <dd>{totalOutputTokens.toLocaleString()}</dd>
        </div>
      </dl>

      <div className={styles.divider} />

      <p className={styles.demoLabel}>Demo controls</p>

      <button
        type="button"
        className={styles.demoButton}
        onClick={simulateHeavyUsage}
      >
        Simulate heavy usage
      </button>

      <button type="button" className={styles.demoButtonSecondary} onClick={resetSession}>
        Reset session
      </button>

      <label className={styles.outageToggle}>
        <input
          type="checkbox"
          checked={simulateOutage}
          onChange={(e) => setSimulateOutage(e.target.checked)}
        />
        Simulate AI outage
      </label>
    </div>
  );
}
