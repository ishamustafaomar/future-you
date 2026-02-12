"use client";

import { useLocalStorage } from "./useLocalStorage";
import { SavedSimulation, SimulationResponse } from "@/lib/types";
import { LOCAL_STORAGE_KEYS } from "@/lib/constants";

export function useSimulationHistory() {
  const [history, setHistory] = useLocalStorage<SavedSimulation[]>(
    LOCAL_STORAGE_KEYS.HISTORY,
    []
  );

  const saveSimulation = (
    decision: string,
    category: string | undefined,
    result: SimulationResponse
  ): string => {
    const id = crypto.randomUUID();
    const newEntry: SavedSimulation = {
      id,
      decision,
      category,
      result,
      createdAt: new Date().toISOString(),
    };
    setHistory((prev) => [newEntry, ...prev]);
    return id;
  };

  const deleteSimulation = (id: string) => {
    setHistory((prev) => prev.filter((s) => s.id !== id));
  };

  const getSimulation = (id: string): SavedSimulation | undefined => {
    return history.find((s) => s.id === id);
  };

  const clearAll = () => {
    setHistory([]);
  };

  return { history, saveSimulation, deleteSimulation, getSimulation, clearAll };
}
