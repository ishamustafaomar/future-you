"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  score: number; // -100 to 100
  label?: string;
  className?: string;
}

export function ProgressBar({ score, label, className }: ProgressBarProps) {
  const isPositive = score >= 0;
  const absScore = Math.abs(score);
  const widthPercent = (absScore / 100) * 50;

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral">{label}</span>
          <span
            className={cn(
              "text-xs font-mono font-medium",
              isPositive ? "text-teal-400" : "text-path-a"
            )}
          >
            {isPositive ? "+" : ""}
            {score}
          </span>
        </div>
      )}
      <div className="relative h-2 bg-navy-800 rounded-full overflow-hidden">
        {/* Center marker */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-navy-600 z-10" />

        {isPositive ? (
          <motion.div
            className="absolute top-0 bottom-0 left-1/2 bg-gradient-to-r from-teal-400 to-teal-300 rounded-r-full"
            initial={{ width: 0 }}
            animate={{ width: `${widthPercent}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          />
        ) : (
          <motion.div
            className="absolute top-0 bottom-0 right-1/2 bg-gradient-to-l from-path-a to-red-400 rounded-l-full"
            initial={{ width: 0 }}
            animate={{ width: `${widthPercent}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          />
        )}
      </div>
    </div>
  );
}
