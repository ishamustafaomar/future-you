"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/shared/Button";
import { CategoryPicker } from "./CategoryPicker";
import { useSimulation } from "@/context/SimulationContext";
import { useApiKey } from "@/hooks/useApiKey";
import { useUsageTracker } from "@/hooks/useUsageTracker";
import { MAX_DECISION_LENGTH } from "@/lib/constants";
import { Category } from "@/lib/types";
import { Zap, AlertCircle } from "lucide-react";

interface DecisionInputProps {
  onUpgradeClick: () => void;
}

export function DecisionInput({ onUpgradeClick }: DecisionInputProps) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { apiKey } = useApiKey();
  const { canSimulate, remaining, increment } = useUsageTracker();
  const { setDecision, setLoading, setResult, setError: setSimError } =
    useSimulation();

  const charCount = text.length;
  const isValid = text.trim().length > 0 && charCount <= MAX_DECISION_LENGTH;

  const handleSubmit = async () => {
    if (!isValid || isSubmitting) return;

    if (!canSimulate) {
      onUpgradeClick();
      return;
    }

    setError(null);
    setIsSubmitting(true);
    setDecision(text, category || undefined);
    setLoading();

    try {
      const response = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          decision: text,
          category: category || undefined,
          apiKey,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Simulation failed");
      }

      const result = await response.json();
      setResult(result);
      increment();
      router.push("/results");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      setSimError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-medium text-neutral mb-2">
          Describe your decision or habit
        </label>
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='e.g., "I want to start waking up at 5am" or "I spend 4 hours daily on social media"'
            rows={4}
            maxLength={MAX_DECISION_LENGTH}
            className="w-full bg-navy-800/50 border border-navy-600/50 rounded-xl px-4 py-3 text-white placeholder:text-navy-500 focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/20 transition-all resize-none"
          />
          <span
            className={cn(
              "absolute bottom-3 right-3 text-xs font-mono",
              charCount > MAX_DECISION_LENGTH * 0.9
                ? "text-risk"
                : "text-navy-500"
            )}
          >
            {charCount}/{MAX_DECISION_LENGTH}
          </span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral mb-2">
          Category (optional)
        </label>
        <CategoryPicker selected={category} onSelect={setCategory} />
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-2 p-3 rounded-lg bg-risk/10 border border-risk/20"
        >
          <AlertCircle size={16} className="text-risk mt-0.5 flex-shrink-0" />
          <p className="text-sm text-risk">{error}</p>
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Button
          onClick={handleSubmit}
          disabled={!isValid || isSubmitting}
          size="lg"
          className="w-full sm:w-auto"
        >
          <Zap size={18} />
          {isSubmitting ? "Simulating..." : "Simulate My Future"}
        </Button>

        <span className="text-sm text-navy-500">
          {remaining} free simulation{remaining !== 1 ? "s" : ""} remaining
          this week
        </span>
      </div>
    </motion.div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
