// === Request/Response ===

export interface SimulationRequest {
  decision: string;
  category?: string;
  apiKey: string;
}

export interface Projection {
  description: string;
  impactScore: number; // -100 to 100
}

export interface PathResult {
  title: string;
  summary: string;
  projections: {
    sixMonths: Projection;
    twoYears: Projection;
    fiveYears: Projection;
  };
  risks: string[];
  benefits: string[];
  compoundingScore: number; // 0-100
}

export interface SecondOrderEffect {
  effect: string;
  explanation: string;
  affectedArea: string;
}

export interface OpportunityCost {
  summary: string;
  items: string[];
}

export interface FirstStep {
  action: string;
  difficulty: "easy" | "medium" | "hard";
  timeEstimate: string;
}

export interface SimulationResponse {
  pathA: PathResult;
  pathB: PathResult;
  secondOrderEffects: SecondOrderEffect[];
  opportunityCost: OpportunityCost;
  firstSteps: FirstStep[];
}

// === Stored Data ===

export interface SavedSimulation {
  id: string;
  decision: string;
  category?: string;
  result: SimulationResponse;
  createdAt: string;
}

export interface UsageRecord {
  weekStart: string;
  count: number;
}

// === UI State ===

export type SimulationStatus = "idle" | "loading" | "success" | "error";

export interface SimulationState {
  status: SimulationStatus;
  decision: string;
  category?: string;
  result: SimulationResponse | null;
  error: string | null;
}

export type Category =
  | "health"
  | "finance"
  | "relationships"
  | "education"
  | "mental-health"
  | "lifestyle"
  | "custom";

export interface CategoryInfo {
  id: Category;
  label: string;
  icon: string;
  color: string;
}
