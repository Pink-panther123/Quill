"use client";

import { motion, useReducedMotion } from "framer-motion";

const MOCK_DRAFTS = [
  { title: "Q3 Product Roundup", updated: "2 hours ago" },
  { title: "Why We Rebuilt Onboarding", updated: "Yesterday" },
  { title: "Community Spotlight: March", updated: "3 days ago" },
  { title: "Behind the Scenes: Engineering", updated: "1 week ago" },
];

export function DraftsList() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
      className="rounded-xl2 border border-border bg-surface p-4 shadow-card"
    >
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-faint">
        Drafts
      </h2>
      <ul className="flex flex-col gap-1">
        {MOCK_DRAFTS.map((draft) => (
          <li
            key={draft.title}
            className="flex flex-col gap-0.5 rounded-lg px-2 py-2 transition-colors hover:bg-paper"
          >
            <span className="text-sm text-ink">{draft.title}</span>
            <span className="text-xs text-ink-faint">{draft.updated}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
