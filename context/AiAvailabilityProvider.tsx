"use client";

import { createContext, useContext, useMemo, useState } from "react";

type AiAvailabilityContextValue = {
  simulateOutage: boolean;
  setSimulateOutage: (value: boolean) => void;
};

const AiAvailabilityContext = createContext<AiAvailabilityContextValue | null>(null);

export function AiAvailabilityProvider({ children }: { children: React.ReactNode }) {
  const [simulateOutage, setSimulateOutage] = useState(false);

  const value = useMemo<AiAvailabilityContextValue>(
    () => ({ simulateOutage, setSimulateOutage }),
    [simulateOutage]
  );

  return (
    <AiAvailabilityContext.Provider value={value}>
      {children}
    </AiAvailabilityContext.Provider>
  );
}

export function useAiAvailability(): AiAvailabilityContextValue {
  const ctx = useContext(AiAvailabilityContext);
  if (!ctx) {
    throw new Error("useAiAvailability must be used within an AiAvailabilityProvider");
  }
  return ctx;
}
