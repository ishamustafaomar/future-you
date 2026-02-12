"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useApiKey } from "@/hooks/useApiKey";
import { useSimulationHistory } from "@/hooks/useSimulationHistory";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import { Modal } from "@/components/shared/Modal";
import { Key, Trash2, Check, AlertCircle, Shield } from "lucide-react";

export default function SettingsPage() {
  const { setApiKey, removeApiKey, isKeySet, maskedKey, isHydrated } =
    useApiKey();
  const { clearAll, history } = useSimulationHistory();
  const [newKey, setNewKey] = useState("");
  const [showClearModal, setShowClearModal] = useState(false);
  const [showRemoveKeyModal, setShowRemoveKeyModal] = useState(false);
  const [keySaved, setKeySaved] = useState(false);

  const handleUpdateKey = () => {
    if (newKey.trim()) {
      setApiKey(newKey.trim());
      setNewKey("");
      setKeySaved(true);
      setTimeout(() => setKeySaved(false), 2000);
    }
  };

  const handleRemoveKey = () => {
    removeApiKey();
    setShowRemoveKeyModal(false);
  };

  const handleClearData = () => {
    clearAll();
    setShowClearModal(false);
  };

  if (!isHydrated) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-navy-800 rounded w-32" />
          <div className="h-40 bg-navy-800 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Settings
        </h1>
        <p className="text-neutral">Manage your API key and data</p>
      </motion.div>

      {/* API Key */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Key size={18} className="text-teal-400" />
            <h2 className="font-semibold text-white">OpenAI API Key</h2>
            {isKeySet ? (
              <Badge variant="green" size="sm">Connected</Badge>
            ) : (
              <Badge variant="default" size="sm">Not Set</Badge>
            )}
          </div>

          {isKeySet && (
            <div className="flex items-center gap-2 mb-4 p-3 bg-navy-900/50 rounded-lg">
              <span className="text-sm font-mono text-neutral">{maskedKey}</span>
            </div>
          )}

          <div className="flex gap-2 mb-3">
            <input
              type="password"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              placeholder={isKeySet ? "Enter new API key..." : "sk-..."}
              className="flex-1 bg-navy-900 border border-navy-600/50 rounded-lg px-3 py-2 text-white text-sm placeholder:text-navy-500 focus:outline-none focus:border-teal-400/50"
              onKeyDown={(e) => e.key === "Enter" && handleUpdateKey()}
            />
            <Button onClick={handleUpdateKey} disabled={!newKey.trim()}>
              {keySaved ? <Check size={16} /> : null}
              {keySaved ? "Saved" : isKeySet ? "Update" : "Save"}
            </Button>
          </div>

          {isKeySet && (
            <button
              onClick={() => setShowRemoveKeyModal(true)}
              className="text-sm text-risk hover:text-red-400 transition-colors"
            >
              Remove API key
            </button>
          )}

          <div className="mt-4 flex items-start gap-2 p-3 bg-navy-900/50 rounded-lg">
            <Shield size={14} className="text-teal-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-neutral">
              Your API key is stored locally in your browser and is sent directly
              to OpenAI. It is never stored on or transmitted to our servers.
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Data */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Trash2 size={18} className="text-neutral" />
            <h2 className="font-semibold text-white">Data Management</h2>
          </div>

          <p className="text-sm text-neutral mb-4">
            You have {history.length} saved simulation{history.length !== 1 ? "s" : ""}.
            All data is stored locally in your browser.
          </p>

          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowClearModal(true)}
            disabled={history.length === 0}
          >
            <Trash2 size={14} />
            Clear All Data
          </Button>
        </Card>
      </motion.div>

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <h2 className="font-semibold text-white mb-3">About FutureYou</h2>
          <div className="space-y-1 text-sm text-neutral">
            <p>Version 1.0.0 (MVP)</p>
            <p>AI-powered decision simulation</p>
            <p>MIT License</p>
          </div>
        </Card>
      </motion.div>

      {/* Remove key modal */}
      <Modal
        isOpen={showRemoveKeyModal}
        onClose={() => setShowRemoveKeyModal(false)}
        title="Remove API Key"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-2">
            <AlertCircle size={18} className="text-risk mt-0.5" />
            <p className="text-neutral text-sm">
              Removing your API key will prevent you from running simulations
              until you add a new one.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setShowRemoveKeyModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="danger" onClick={handleRemoveKey} className="flex-1">
              Remove Key
            </Button>
          </div>
        </div>
      </Modal>

      {/* Clear data modal */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        title="Clear All Data"
      >
        <div className="space-y-4">
          <p className="text-neutral text-sm">
            This will permanently delete all {history.length} saved simulations.
            This cannot be undone.
          </p>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setShowClearModal(false)} className="flex-1">
              Cancel
            </Button>
            <Button variant="danger" onClick={handleClearData} className="flex-1">
              Clear All
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
