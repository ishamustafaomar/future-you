"use client";

import { TimelineNode } from "./TimelineNode";
import { PathResult } from "@/lib/types";

interface TimelineViewProps {
  path: PathResult;
  pathColor: "a" | "b";
}

const timeLabels = ["6 Months", "2 Years", "5 Years"];

export function TimelineView({ path, pathColor }: TimelineViewProps) {
  const projections = [
    path.projections.sixMonths,
    path.projections.twoYears,
    path.projections.fiveYears,
  ];

  return (
    <div className="space-y-0">
      {projections.map((projection, i) => (
        <TimelineNode
          key={timeLabels[i]}
          time={timeLabels[i]}
          projection={projection}
          pathColor={pathColor}
          index={i}
        />
      ))}
    </div>
  );
}
