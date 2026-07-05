"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useAiStream } from "@/lib/useAiStream";
import { useAiGateStatus } from "@/lib/useAiGateStatus";
import { ImproveOptionsPopover } from "./ImproveOptionsPopover";

type ImproveToolbarProps = {
  selectedText: string | null;
  onApply: (rewrite: string) => void;
};

export function ImproveToolbar({ selectedText, onApply }: ImproveToolbarProps) {
  const { items, isStreaming, error, run, reset } = useAiStream(
    "/api/improve-paragraph"
  );
  const { disabled, reason } = useAiGateStatus();
  const shouldReduceMotion = useReducedMotion();

  const hasSelection = Boolean(selectedText && selectedText.trim().length > 0);
  const isDisabled = disabled || !hasSelection || isStreaming;

  function handleClick() {
    if (!selectedText) return;
    run({ text: selectedText });
  }

  function handlePick(rewrite: string) {
    onApply(rewrite);
    reset();
  }

  return (
    <div className="flex flex-col">
      <motion.button
        type="button"
        onClick={handleClick}
        disabled={isDisabled}
        whileHover={isDisabled || shouldReduceMotion ? undefined : { y: -2 }}
        title={
          disabled
            ? reason ?? undefined
            : !hasSelection
              ? "Highlight text in the body to improve it"
              : undefined
        }
        className="inline-flex min-h-[40px] w-fit items-center rounded-lg border border-accent-100 bg-accent-50 px-3 py-2 text-xs font-semibold text-accent-600 transition-colors hover:bg-accent-500 hover:text-white disabled:cursor-not-allowed disabled:border-border disabled:bg-paper disabled:text-ink-faint disabled:opacity-80"
      >
        {isStreaming ? "Rewriting…" : "Improve selection"}
      </motion.button>
      <ImproveOptionsPopover
        items={items}
        isStreaming={isStreaming}
        error={error}
        onPick={handlePick}
      />
    </div>
  );
}
