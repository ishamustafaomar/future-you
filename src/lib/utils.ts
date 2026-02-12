import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export function getScoreColor(score: number): string {
  if (score >= 50) return "#34d399";
  if (score >= 20) return "#2dd4bf";
  if (score >= 0) return "#94a3b8";
  if (score >= -30) return "#fbbf24";
  return "#f87171";
}

export function getScoreLabel(score: number): string {
  if (score >= 70) return "Highly Positive";
  if (score >= 40) return "Positive";
  if (score >= 10) return "Slightly Positive";
  if (score >= -10) return "Neutral";
  if (score >= -40) return "Slightly Negative";
  if (score >= -70) return "Negative";
  return "Highly Negative";
}
