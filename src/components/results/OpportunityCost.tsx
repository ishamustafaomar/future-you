"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/shared/Card";
import { OpportunityCost as OpportunityCostType } from "@/lib/types";
import { Clock } from "lucide-react";

interface OpportunityCostProps {
  data: OpportunityCostType;
}

export function OpportunityCost({ data }: OpportunityCostProps) {
  if (!data) return null;

  return (
    <Card>
      <div className="flex items-center gap-2 mb-3">
        <Clock size={18} className="text-yellow-400" />
        <h3 className="font-semibold text-white">
          What You&apos;re Giving Up
        </h3>
      </div>

      <p className="text-sm text-neutral mb-4 leading-relaxed">
        {data.summary}
      </p>

      <ul className="space-y-2">
        {data.items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="text-sm text-neutral flex items-start gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 flex-shrink-0" />
            {item}
          </motion.li>
        ))}
      </ul>
    </Card>
  );
}
