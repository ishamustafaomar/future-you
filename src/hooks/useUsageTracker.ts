"use client";

import { useLocalStorage } from "./useLocalStorage";
import { UsageRecord } from "@/lib/types";
import { FREE_TIER_LIMIT, LOCAL_STORAGE_KEYS } from "@/lib/constants";

function getWeekStart(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.getFullYear(), now.getMonth(), diff);
  monday.setHours(0, 0, 0, 0);
  return monday.toISOString();
}

export function useUsageTracker() {
  const [usage, setUsage] = useLocalStorage<UsageRecord>(
    LOCAL_STORAGE_KEYS.USAGE,
    { weekStart: getWeekStart(), count: 0 }
  );

  const currentWeekStart = getWeekStart();
  const effectiveCount = usage.weekStart === currentWeekStart ? usage.count : 0;
  const remaining = Math.max(0, FREE_TIER_LIMIT - effectiveCount);
  const canSimulate = remaining > 0;

  const increment = () => {
    setUsage({
      weekStart: currentWeekStart,
      count: effectiveCount + 1,
    });
  };

  return {
    remaining,
    canSimulate,
    increment,
    limit: FREE_TIER_LIMIT,
    used: effectiveCount,
  };
}
