"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useAiStream } from "@/lib/useAiStream";
import { useAiGateStatus } from "@/lib/useAiGateStatus";
import { SubjectSuggestionsList } from "./SubjectSuggestionsList";

type SuggestSubjectsButtonProps = {
  newsletterBody: string;
  onSelect: (subject: string) => void;
};

export function SuggestSubjectsButton({
  newsletterBody,
  onSelect,
}: SuggestSubjectsButtonProps) {
  const { items, isStreaming, error, run } = useAiStream("/api/suggest-subjects");
  const { disabled, reason } = useAiGateStatus();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col">
      <motion.button
        type="button"
        onClick={() => run({ body: newsletterBody })}
        disabled={disabled || isStreaming}
        title={disabled ? reason ?? undefined : undefined}
        whileHover={disabled || isStreaming || shouldReduceMotion ? undefined : { y: -2 }}
        className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600 disabled:cursor-not-allowed disabled:bg-paper disabled:text-ink-faint disabled:opacity-80"
      >
        {isStreaming ? "Generating…" : "Suggest subject lines"}
      </motion.button>
      <SubjectSuggestionsList
        items={items}
        isStreaming={isStreaming}
        error={error}
        onSelect={onSelect}
      />
    </div>
  );
}
