"use client";

import { useLocalStorage } from "./useLocalStorage";
import { LOCAL_STORAGE_KEYS } from "@/lib/constants";

export function useApiKey() {
  const [apiKey, setApiKey, removeApiKey, isHydrated] = useLocalStorage<string>(
    LOCAL_STORAGE_KEYS.API_KEY,
    ""
  );

  const isKeySet = isHydrated && apiKey.length > 0;
  const maskedKey = apiKey ? `sk-...${apiKey.slice(-4)}` : "";

  return { apiKey, setApiKey, removeApiKey, isKeySet, maskedKey, isHydrated };
}
