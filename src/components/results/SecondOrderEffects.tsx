"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Zap } from "lucide-react";
import { SecondOrderEffect } from "@/lib/types";
import { Badge } from "@/components/shared/Badge";
import { cn } from "@/lib/utils";

interface SecondOrderEffectsProps {
  effects: SecondOrderEffect[];
}

export function SecondOrderEffects({ effects }: SecondOrderEffectsProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!effects || effects.length === 0) return null;

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-navy-700/30 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Zap size={18} className="text-teal-400" />
          <h3 className="font-semibold text-white">
            Hidden Second-Order Effects
          </h3>
          <Badge variant="teal" size="sm">
            {effects.length}
          </Badge>
        </div>
        <ChevronDown
          size={18}
          className={cn(
            "text-neutral transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {effects.map((effect, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-3 bg-navy-900/50 rounded-lg"
                >
                  <p className="text-sm font-medium text-white mb-1">
                    {effect.effect}
                  </p>
                  <p className="text-xs text-neutral leading-relaxed mb-2">
                    {effect.explanation}
                  </p>
                  <Badge variant="default" size="sm">
                    {effect.affectedArea}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
