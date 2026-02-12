"use client";

import { useCallback, useSyncExternalStore } from "react";

function getServerSnapshot() {
  return null;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const subscribe = useCallback(
    (callback: () => void) => {
      const handler = (e: StorageEvent) => {
        if (e.key === key) callback();
      };
      window.addEventListener("storage", handler);
      return () => window.removeEventListener("storage", handler);
    },
    [key]
  );

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const storedValue: T = raw !== null ? JSON.parse(raw) : initialValue;

  // isHydrated is true on client
  const isHydrated = useSyncExternalStore(
    useCallback((cb: () => void) => {
      cb();
      return () => {};
    }, []),
    () => true,
    () => false
  );

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const current = (() => {
          const item = window.localStorage.getItem(key);
          return item !== null ? (JSON.parse(item) as T) : initialValue;
        })();
        const valueToStore = value instanceof Function ? value(current) : value;
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
        window.dispatchEvent(
          new StorageEvent("storage", { key, newValue: JSON.stringify(valueToStore) })
        );
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, initialValue]
  );

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      window.dispatchEvent(
        new StorageEvent("storage", { key, newValue: null })
      );
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  }, [key]);

  return [storedValue, setValue, removeValue, isHydrated] as const;
}
