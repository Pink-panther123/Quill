"use client";

import { useAiStream } from "@/lib/useAiStream";
import { useAiGateStatus } from "@/lib/useAiGateStatus";
import { SubjectSuggestionsList } from "./SubjectSuggestionsList";
import styles from "./SuggestSubjectsButton.module.css";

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

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.button}
        onClick={() => run({ body: newsletterBody })}
        disabled={disabled || isStreaming}
        title={disabled ? reason ?? undefined : undefined}
      >
        {isStreaming ? "Generating…" : "Suggest subject lines"}
      </button>
      <SubjectSuggestionsList
        items={items}
        isStreaming={isStreaming}
        error={error}
        onSelect={onSelect}
      />
    </div>
  );
}
