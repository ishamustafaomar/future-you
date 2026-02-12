"use client";

import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import { Category } from "@/lib/types";
import {
  Heart,
  TrendingUp,
  Users,
  GraduationCap,
  Brain,
  Sun,
  Sparkles,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  Heart,
  TrendingUp,
  Users,
  GraduationCap,
  Brain,
  Sun,
  Sparkles,
};

interface CategoryPickerProps {
  selected: Category | null;
  onSelect: (category: Category | null) => void;
}

export function CategoryPicker({ selected, onSelect }: CategoryPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => {
        const Icon = iconMap[cat.icon];
        const isSelected = selected === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelect(isSelected ? null : cat.id)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
              isSelected
                ? "bg-teal-400/15 text-teal-400 border border-teal-400/30"
                : "bg-navy-800 text-neutral border border-navy-700 hover:border-navy-600 hover:text-white"
            )}
          >
            {Icon && <Icon size={14} />}
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
