"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { DecisionInput } from "@/components/simulation/DecisionInput";
import { SimulationLoading } from "@/components/simulation/SimulationLoading";
import { useSimulation } from "@/context/SimulationContext";
import { useApiKey } from "@/hooks/useApiKey";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Modal } from "@/components/shared/Modal";
import { Key, Lock, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SimulatePage() {
  const { state } = useSimulation();
  const { setApiKey, isKeySet, isHydrated } = useApiKey();
  const [keyInput, setKeyInput] = useState("");
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const handleSaveKey = () => {
    if (keyInput.trim()) {
      setApiKey(keyInput.trim());
      setKeyInput("");
    }
  };

  if (!isHydrated) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-navy-800 rounded w-48" />
          <div className="h-4 bg-navy-800 rounded w-72" />
          <div className="h-32 bg-navy-800 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Simulate Your Future
        </h1>
        <p className="text-neutral text-lg">
          Describe a decision or habit. AI will project two possible futures.
        </p>
      </div>

      {!isKeySet ? (
        <Card glow className="space-y-4">
          <div className="flex items-center gap-2 text-teal-400">
            <Key size={20} />
            <h3 className="font-semibold">Connect Your OpenAI API Key</h3>
          </div>
          <p className="text-sm text-neutral">
            FutureYou uses OpenAI&apos;s GPT-4o to generate realistic
            projections. Enter your API key to get started. Your key is stored
            locally and never sent to our servers.
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="sk-..."
              className="flex-1 bg-navy-900 border border-navy-600/50 rounded-lg px-3 py-2 text-white text-sm placeholder:text-navy-500 focus:outline-none focus:border-teal-400/50"
              onKeyDown={(e) => e.key === "Enter" && handleSaveKey()}
            />
            <Button onClick={handleSaveKey} disabled={!keyInput.trim()}>
              Save Key
            </Button>
          </div>
          <p className="text-xs text-navy-500">
            Get your API key from{" "}
            <span className="text-teal-400">platform.openai.com</span>
          </p>
        </Card>
      ) : (
        <DecisionInput onUpgradeClick={() => setShowUpgradeModal(true)} />
      )}

      {/* Loading overlay */}
      <AnimatePresence>
        {state.status === "loading" && <SimulationLoading />}
      </AnimatePresence>

      {/* Upgrade modal */}
      <Modal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        title="Weekly Limit Reached"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-teal-400/10 text-teal-400 mx-auto">
            <Lock size={24} />
          </div>
          <p className="text-center text-neutral">
            You&apos;ve used all 3 free simulations this week.
          </p>
          <div className="glass-card p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-medium">
              <Sparkles size={16} className="text-teal-400" />
              Upgrade to Premium
            </div>
            <ul className="text-sm text-neutral space-y-1.5 pl-6">
              <li>Unlimited simulations</li>
              <li>Save & revisit your futures</li>
              <li>Deeper analysis</li>
            </ul>
          </div>
          <Link href="/pricing" className="block">
            <Button className="w-full" onClick={() => setShowUpgradeModal(false)}>
              View Plans
              <ArrowRight size={16} />
            </Button>
          </Link>
          <button
            onClick={() => setShowUpgradeModal(false)}
            className="block w-full text-center text-sm text-navy-500 hover:text-neutral transition-colors"
          >
            I&apos;ll wait until next week
          </button>
        </div>
      </Modal>
    </div>
  );
}
