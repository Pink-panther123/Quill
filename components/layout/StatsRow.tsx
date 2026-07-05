import { StatCard } from "./StatCard";
import { SubscriberChart } from "./SubscriberChart";

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" strokeWidth={2}>
      <path
        d="M16 11a4 4 0 1 0-4-4M2 20a6 6 0 0 1 12 0M14 14a5 5 0 0 1 8 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" strokeWidth={2}>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CursorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" strokeWidth={2}>
      <path
        d="M5 3 12 20l2.5-6.5L21 11z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatsRow() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        label="Subscribers"
        value="12,483"
        trend="4.2%"
        icon={<UsersIcon />}
        delay={0}
      >
        <SubscriberChart />
      </StatCard>
      <StatCard
        label="Open Rate"
        value="18.8%"
        trend="2.1%"
        icon={<MailIcon />}
        iconClassName="bg-success-bg text-success"
        delay={0.08}
      />
      <StatCard
        label="Click Rate"
        value="4.6%"
        trend="0.4%"
        trendPositive={false}
        icon={<CursorIcon />}
        iconClassName="bg-warning-bg text-warning"
        delay={0.16}
      />
    </div>
  );
}
