"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

const MOCK_SUBSCRIBER_TREND = [
  { week: "Apr 09", subscribers: 9820 },
  { week: "Apr 16", subscribers: 10140 },
  { week: "Apr 23", subscribers: 10390 },
  { week: "Apr 30", subscribers: 10610 },
  { week: "May 07", subscribers: 11080 },
  { week: "May 14", subscribers: 11460 },
  { week: "May 21", subscribers: 11920 },
  { week: "May 28", subscribers: 12483 },
];

export function SubscriberChart() {
  return (
    <div className="-mx-1 h-16">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={MOCK_SUBSCRIBER_TREND} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
          <defs>
            <linearGradient id="subscriberFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6d4fc7" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#6d4fc7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            formatter={(value) => [Number(value).toLocaleString(), "Subscribers"]}
            labelFormatter={(label) => label}
            contentStyle={{
              borderRadius: 8,
              border: "1px solid #e6e5f0",
              fontSize: 12,
            }}
          />
          <Area
            type="monotone"
            dataKey="subscribers"
            stroke="#6d4fc7"
            strokeWidth={2}
            fill="url(#subscriberFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
