"use client";

import { useAiStream } from "@/lib/useAiStream";
import { useAiGateStatus } from "@/lib/useAiGateStatus";
import { ImproveOptionsPopover } from "./ImproveOptionsPopover";
import styles from "./ImproveToolbar.module.css";

type ImproveToolbarProps = {
  selectedText: string | null;
  onApply: (rewrite: string) => void;
};

export function ImproveToolbar({ selectedText, onApply }: ImproveToolbarProps) {
  const { items, isStreaming, error, run, reset } = useAiStream(
    "/api/improve-paragraph"
  );
  const { disabled, reason } = useAiGateStatus();

  const hasSelection = Boolean(selectedText && selectedText.trim().length > 0);

  function handleClick() {
    if (!selectedText) return;
    run({ text: selectedText });
  }

  function handlePick(rewrite: string) {
    onApply(rewrite);
    reset();
  }

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.button}
        onClick={handleClick}
        disabled={disabled || !hasSelection || isStreaming}
        title={
          disabled
            ? reason ?? undefined
            : !hasSelection
              ? "Highlight text in the body to improve it"
              : undefined
        }
      >
        {isStreaming ? "Rewriting…" : "Improve selection"}
      </button>
      <ImproveOptionsPopover
        items={items}
        isStreaming={isStreaming}
        error={error}
        onPick={handlePick}
      />
    </div>
  );
}
