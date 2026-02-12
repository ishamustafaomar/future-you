"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { FirstStep } from "@/lib/types";
import { Footprints, Clock } from "lucide-react";

interface FirstStepsProps {
  steps: FirstStep[];
}

const difficultyVariant = {
  easy: "green" as const,
  medium: "yellow" as const,
  hard: "red" as const,
};

export function FirstSteps({ steps }: FirstStepsProps) {
  if (!steps || steps.length === 0) return null;

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <Footprints size={18} className="text-teal-400" />
        <h3 className="font-semibold text-white">
          Your First Steps (Starting Today)
        </h3>
      </div>

      <div className="space-y-3">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="flex items-start gap-3 p-3 bg-navy-900/50 rounded-lg"
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-400/10 text-teal-400 flex items-center justify-center text-xs font-bold">
              {i + 1}
            </span>
            <div className="flex-1">
              <p className="text-sm text-white mb-1.5">{step.action}</p>
              <div className="flex items-center gap-2">
                <Badge variant={difficultyVariant[step.difficulty]} size="sm">
                  {step.difficulty}
                </Badge>
                <span className="flex items-center gap-1 text-xs text-navy-500">
                  <Clock size={10} />
                  {step.timeEstimate}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
