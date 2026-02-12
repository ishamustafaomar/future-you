"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TrendingUp } from "lucide-react";

interface CompoundingIndicatorProps {
  score: number; // 0-100
  pathColor: "a" | "b";
}

export function CompoundingIndicator({
  score,
  pathColor,
}: CompoundingIndicatorProps) {
  const barColor =
    pathColor === "a"
      ? "from-path-a/60 to-path-a"
      : "from-teal-600 to-teal-400";

  const heights = [
    Math.max(20, score * 0.4),
    Math.max(25, score * 0.7),
    Math.max(30, score),
  ];

  return (
    <div className="flex items-end justify-between gap-3 p-4 bg-navy-900/50 rounded-lg">
      <div className="flex-1">
        <div className="flex items-center gap-1.5 mb-1">
          <TrendingUp size={14} className="text-neutral" />
          <span className="text-xs font-medium text-neutral">
            Compounding Effect
          </span>
        </div>
        <span
          className={cn(
            "text-lg font-bold font-mono",
            pathColor === "a" ? "text-path-a" : "text-teal-400"
          )}
        >
          {score}/100
        </span>
      </div>

      <div className="flex items-end gap-1.5 h-16">
        {heights.map((h, i) => (
          <motion.div
            key={i}
            className={cn(
              "w-4 rounded-t bg-gradient-to-t",
              barColor
            )}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{
              duration: 0.6,
              delay: 0.5 + i * 0.15,
              ease: "easeOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
