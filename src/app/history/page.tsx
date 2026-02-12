"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSimulationHistory } from "@/hooks/useSimulationHistory";
import { useSimulation } from "@/context/SimulationContext";
import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Modal } from "@/components/shared/Modal";
import { formatDate, truncate } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import { Clock, Trash2, Eye, Inbox } from "lucide-react";

export default function HistoryPage() {
  const router = useRouter();
  const { history, deleteSimulation, clearAll } = useSimulationHistory();
  const { setDecision, setResult } = useSimulation();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showClearModal, setShowClearModal] = useState(false);

  const handleView = (id: string) => {
    const sim = history.find((s) => s.id === id);
    if (sim) {
      setDecision(sim.decision, sim.category);
      setResult(sim.result);
      router.push("/results");
    }
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteSimulation(deleteId);
      setDeleteId(null);
    }
  };

  const handleClearAll = () => {
    clearAll();
    setShowClearModal(false);
  };

  const getCategoryLabel = (categoryId?: string) => {
    if (!categoryId) return null;
    return CATEGORIES.find((c) => c.id === categoryId)?.label;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Saved Futures
          </h1>
          <p className="text-neutral">Your past simulations</p>
        </div>
        {history.length > 0 && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowClearModal(true)}
          >
            <Trash2 size={14} />
            Clear All
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-800 text-navy-500 mb-4">
            <Inbox size={32} />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            No saved simulations yet
          </h3>
          <p className="text-neutral mb-6">
            Run a simulation and save it to see it here.
          </p>
          <Button onClick={() => router.push("/simulate")}>
            Start Simulation
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AnimatePresence>
            {history.map((sim) => (
              <motion.div
                key={sim.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Card hover className="h-full">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    {getCategoryLabel(sim.category) && (
                      <Badge variant="teal" size="sm">
                        {getCategoryLabel(sim.category)}
                      </Badge>
                    )}
                    <span className="flex items-center gap-1 text-xs text-navy-500">
                      <Clock size={10} />
                      {formatDate(sim.createdAt)}
                    </span>
                  </div>

                  <p className="text-white text-sm font-medium mb-3 leading-relaxed">
                    &ldquo;{truncate(sim.decision, 120)}&rdquo;
                  </p>

                  <div className="flex items-center gap-2 mb-4 text-xs text-neutral">
                    <span>
                      Path A:{" "}
                      <span className="text-path-a font-mono">
                        {sim.result.pathA.compoundingScore}
                      </span>
                    </span>
                    <span className="text-navy-600">|</span>
                    <span>
                      Path B:{" "}
                      <span className="text-teal-400 font-mono">
                        {sim.result.pathB.compoundingScore}
                      </span>
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleView(sim.id)}
                      className="flex-1"
                    >
                      <Eye size={14} />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => setDeleteId(sim.id)}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Delete confirmation */}
      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Delete Simulation"
      >
        <p className="text-neutral mb-4">
          Are you sure you want to delete this simulation? This cannot be undone.
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setDeleteId(null)} className="flex-1">
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} className="flex-1">
            Delete
          </Button>
        </div>
      </Modal>

      {/* Clear all confirmation */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        title="Clear All History"
      >
        <p className="text-neutral mb-4">
          Are you sure you want to delete all saved simulations? This cannot be
          undone.
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setShowClearModal(false)} className="flex-1">
            Cancel
          </Button>
          <Button variant="danger" onClick={handleClearAll} className="flex-1">
            Clear All
          </Button>
        </div>
      </Modal>
    </div>
  );
}
