"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { PathCard } from "./PathCard";
import { SimulationResponse } from "@/lib/types";
import { useIsDesktop } from "@/hooks/useMediaQuery";

interface DualPathViewProps {
  result: SimulationResponse;
}

export function DualPathView({ result }: DualPathViewProps) {
  const isDesktop = useIsDesktop();
  const [activeTab, setActiveTab] = useState<"a" | "b">("a");

  if (isDesktop) {
    return (
      <div className="grid grid-cols-2 gap-6">
        <PathCard path={result.pathA} type="a" />
        <PathCard path={result.pathB} type="b" />
      </div>
    );
  }

  return (
    <div>
      {/* Mobile tab toggle */}
      <div className="flex mb-4 bg-navy-800 rounded-xl p-1">
        <button
          onClick={() => setActiveTab("a")}
          className={cn(
            "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all",
            activeTab === "a"
              ? "bg-path-a/15 text-path-a"
              : "text-neutral hover:text-white"
          )}
        >
          Path A
        </button>
        <button
          onClick={() => setActiveTab("b")}
          className={cn(
            "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all",
            activeTab === "b"
              ? "bg-teal-400/15 text-teal-400"
              : "text-neutral hover:text-white"
          )}
        >
          Path B
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "a" ? (
          <motion.div
            key="a"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
          >
            <PathCard path={result.pathA} type="a" />
          </motion.div>
        ) : (
          <motion.div
            key="b"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
          >
            <PathCard path={result.pathB} type="b" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
