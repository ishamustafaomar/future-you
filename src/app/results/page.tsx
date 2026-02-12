"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSimulation } from "@/context/SimulationContext";
import { useSimulationHistory } from "@/hooks/useSimulationHistory";
import { DualPathView } from "@/components/results/DualPathView";
import { SecondOrderEffects } from "@/components/results/SecondOrderEffects";
import { OpportunityCost } from "@/components/results/OpportunityCost";
import { FirstSteps } from "@/components/results/FirstSteps";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import { Save, RotateCcw, Copy, Check } from "lucide-react";

export default function ResultsPage() {
  const router = useRouter();
  const { state, reset } = useSimulation();
  const { saveSimulation } = useSimulationHistory();
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!state.result) {
      router.replace("/simulate");
    }
  }, [state.result, router]);

  if (!state.result) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center text-neutral">Redirecting...</div>
      </div>
    );
  }

  const handleSave = () => {
    if (state.result) {
      saveSimulation(state.decision, state.category, state.result);
      setSaved(true);
    }
  };

  const handleNewSimulation = () => {
    reset();
    router.push("/simulate");
  };

  const handleCopy = async () => {
    const text = `FutureYou Simulation: "${state.decision}"\n\nPath A: ${state.result!.pathA.title}\n${state.result!.pathA.summary}\n\nPath B: ${state.result!.pathB.title}\n${state.result!.pathB.summary}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-8">
      {/* Decision header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto"
      >
        <Badge variant="teal" size="md" className="mb-4">
          Simulation Complete
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Your Two Futures
        </h1>
        <p className="text-neutral text-lg">
          &ldquo;{state.decision}&rdquo;
        </p>
      </motion.div>

      {/* Dual path */}
      <DualPathView result={state.result} />

      {/* Additional analysis */}
      <div className="space-y-6 max-w-4xl mx-auto">
        <SecondOrderEffects effects={state.result.secondOrderEffects} />
        <OpportunityCost data={state.result.opportunityCost} />
        <FirstSteps steps={state.result.firstSteps} />
      </div>

      {/* Action bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6"
      >
        <Button
          variant="secondary"
          onClick={handleSave}
          disabled={saved}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? "Saved" : "Save Simulation"}
        </Button>
        <Button variant="secondary" onClick={handleCopy}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy Summary"}
        </Button>
        <Button onClick={handleNewSimulation}>
          <RotateCcw size={16} />
          New Simulation
        </Button>
      </motion.div>
    </div>
  );
}
