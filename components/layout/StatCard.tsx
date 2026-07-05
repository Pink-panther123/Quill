"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string;
  trend?: string;
  trendPositive?: boolean;
  icon: ReactNode;
  iconClassName?: string;
  children?: ReactNode;
  delay?: number;
};

export function StatCard({
  label,
  value,
  trend,
  trendPositive = true,
  icon,
  iconClassName = "bg-accent-100 text-accent-600",
  children,
  delay = 0,
}: StatCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      className="flex flex-1 flex-col gap-3 rounded-xl2 border border-border bg-surface p-5 shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconClassName}`}
          >
            {icon}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
            {label}
          </span>
        </div>
        {trend && (
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
              trendPositive
                ? "bg-success-bg text-success"
                : "bg-danger-bg text-danger"
            }`}
          >
            {trendPositive ? "↑" : "↓"} {trend}
          </span>
        )}
      </div>
      <span className="font-display text-2xl font-semibold text-ink">
        {value}
      </span>
      {children}
    </motion.div>
  );
}
