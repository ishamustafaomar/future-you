"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PathResult } from "@/lib/types";
import { TimelineView } from "./TimelineView";
import { RiskBenefitList } from "./RiskBenefitList";
import { CompoundingIndicator } from "./CompoundingIndicator";
import { TrendingDown, TrendingUp } from "lucide-react";

interface PathCardProps {
  path: PathResult;
  type: "a" | "b";
}

export function PathCard({ path, type }: PathCardProps) {
  const isA = type === "a";

  return (
    <motion.div
      initial={{ opacity: 0, x: isA ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: isA ? 0.1 : 0.2 }}
      className={cn(
        "glass-card overflow-hidden",
        isA ? "border-l-[3px] border-l-path-a" : "border-l-[3px] border-l-teal-400"
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "px-6 py-4",
          isA ? "bg-path-a/5" : "bg-teal-400/5"
        )}
      >
        <div className="flex items-center gap-2 mb-1">
          {isA ? (
            <TrendingDown size={16} className="text-path-a" />
          ) : (
            <TrendingUp size={16} className="text-teal-400" />
          )}
          <span
            className={cn(
              "text-xs font-semibold uppercase tracking-wider",
              isA ? "text-path-a" : "text-teal-400"
            )}
          >
            {isA ? "Path A — Current Behavior" : "Path B — Improved Choice"}
          </span>
        </div>
        <h3 className="text-white font-semibold">{path.title}</h3>
      </div>

      {/* Body */}
      <div className="px-6 py-5 space-y-6">
        <p className="text-sm text-neutral leading-relaxed">{path.summary}</p>

        {/* Timeline */}
        <TimelineView path={path} pathColor={type} />

        {/* Risks & Benefits */}
        <RiskBenefitList risks={path.risks} benefits={path.benefits} />

        {/* Compounding */}
        <CompoundingIndicator score={path.compoundingScore} pathColor={type} />
      </div>
    </motion.div>
  );
}
