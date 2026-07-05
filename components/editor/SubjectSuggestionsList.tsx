"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type SubjectSuggestionsListProps = {
  items: string[];
  isStreaming: boolean;
  error: string | null;
  onSelect: (subject: string) => void;
};

export function SubjectSuggestionsList({
  items,
  isStreaming,
  error,
  onSelect,
}: SubjectSuggestionsListProps) {
  const shouldReduceMotion = useReducedMotion();

  if (error) {
    return (
      <p className="mt-3 rounded-lg bg-danger-bg px-3 py-2 text-sm text-danger">
        {error}
      </p>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <ul className="mt-3 flex flex-col gap-2">
      <AnimatePresence initial={false}>
        {items.map((item, index) => (
          <motion.li
            key={index}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              onClick={() => onSelect(item.trim())}
              disabled={isStreaming}
              className="min-h-[44px] w-full rounded-lg border border-accent-100 bg-accent-50 p-3 text-left text-sm text-ink transition-colors hover:bg-accent-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {item.trim() || " "}
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
