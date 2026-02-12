import { CategoryInfo } from "./types";

export const CATEGORIES: CategoryInfo[] = [
  { id: "health", label: "Health & Fitness", icon: "Heart", color: "#f87171" },
  { id: "finance", label: "Finance & Career", icon: "TrendingUp", color: "#fbbf24" },
  { id: "relationships", label: "Relationships", icon: "Users", color: "#f472b6" },
  { id: "education", label: "Education & Skills", icon: "GraduationCap", color: "#818cf8" },
  { id: "mental-health", label: "Mental Health", icon: "Brain", color: "#a78bfa" },
  { id: "lifestyle", label: "Lifestyle & Habits", icon: "Sun", color: "#38bdf8" },
  { id: "custom", label: "Other", icon: "Sparkles", color: "#94a3b8" },
];

export const FREE_TIER_LIMIT = 3;

export const MAX_DECISION_LENGTH = 500;

export const LOADING_MESSAGES = [
  "Analyzing your decision...",
  "Projecting 6 months ahead...",
  "Modeling behavioral patterns...",
  "Calculating compounding effects...",
  "Mapping two possible futures...",
  "Identifying hidden consequences...",
  "Evaluating opportunity costs...",
  "Preparing your simulation...",
];

export const LOCAL_STORAGE_KEYS = {
  API_KEY: "futureyou-api-key",
  HISTORY: "futureyou-history",
  USAGE: "futureyou-usage",
} as const;
