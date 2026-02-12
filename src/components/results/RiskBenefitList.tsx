"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle } from "lucide-react";

interface RiskBenefitListProps {
  risks: string[];
  benefits: string[];
}

export function RiskBenefitList({ risks, benefits }: RiskBenefitListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Risks */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <AlertTriangle size={14} className="text-risk" />
          <span className="text-xs font-semibold text-risk uppercase tracking-wider">
            Risks
          </span>
        </div>
        <ul className="space-y-1.5">
          {risks.map((risk, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="text-sm text-neutral flex items-start gap-2"
            >
              <span className="w-1 h-1 rounded-full bg-risk mt-2 flex-shrink-0" />
              {risk}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Benefits */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <CheckCircle size={14} className="text-benefit" />
          <span className="text-xs font-semibold text-benefit uppercase tracking-wider">
            Benefits
          </span>
        </div>
        <ul className="space-y-1.5">
          {benefits.map((benefit, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="text-sm text-neutral flex items-start gap-2"
            >
              <span className="w-1 h-1 rounded-full bg-benefit mt-2 flex-shrink-0" />
              {benefit}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
