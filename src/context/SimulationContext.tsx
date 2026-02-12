"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { SimulationState, SimulationResponse } from "@/lib/types";

interface SimulationContextType {
  state: SimulationState;
  setDecision: (decision: string, category?: string) => void;
  setLoading: () => void;
  setResult: (result: SimulationResponse) => void;
  setError: (error: string) => void;
  reset: () => void;
}

const initialState: SimulationState = {
  status: "idle",
  decision: "",
  category: undefined,
  result: null,
  error: null,
};

const SimulationContext = createContext<SimulationContextType | undefined>(
  undefined
);

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SimulationState>(initialState);

  const setDecision = (decision: string, category?: string) =>
    setState((s) => ({ ...s, decision, category }));

  const setLoading = () =>
    setState((s) => ({ ...s, status: "loading", error: null }));

  const setResult = (result: SimulationResponse) =>
    setState((s) => ({ ...s, status: "success", result }));

  const setError = (error: string) =>
    setState((s) => ({ ...s, status: "error", error }));

  const reset = () => setState(initialState);

  return (
    <SimulationContext.Provider
      value={{ state, setDecision, setLoading, setResult, setError, reset }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error("useSimulation must be used within SimulationProvider");
  }
  return context;
}
