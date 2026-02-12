"use client";

import { motion } from "framer-motion";
import { ProgressBar } from "./ProgressBar";
import { Clock } from "lucide-react";
import { Projection } from "@/lib/types";

interface TimelineNodeProps {
  time: string;
  projection: Projection;
  pathColor: "a" | "b";
  index: number;
}

export function TimelineNode({
  time,
  projection,
  pathColor,
  index,
}: TimelineNodeProps) {
  const dotColor = pathColor === "a" ? "bg-path-a" : "bg-teal-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.15 }}
      className="flex gap-3"
    >
      <div className="flex flex-col items-center flex-shrink-0">
        <div className={`w-3 h-3 rounded-full ${dotColor} mt-1.5`} />
        <div className="w-px flex-1 bg-navy-700 mt-1" />
      </div>
      <div className="pb-6 flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Clock size={12} className="text-navy-500" />
          <span className="text-xs font-mono text-navy-500 uppercase tracking-wider">
            {time}
          </span>
        </div>
        <p className="text-sm text-neutral/90 leading-relaxed mb-3">
          {projection.description}
        </p>
        <ProgressBar score={projection.impactScore} label="Impact Score" />
      </div>
    </motion.div>
  );
}
