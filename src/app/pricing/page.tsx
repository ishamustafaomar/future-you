"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import { Modal } from "@/components/shared/Modal";
import { Check, Sparkles } from "lucide-react";

const freeTier = {
  name: "Free",
  price: "$0",
  period: "forever",
  features: [
    "3 simulations per week",
    "Dual-path analysis",
    "Basic projections",
    "First steps guidance",
  ],
  limitations: [
    "No saved history",
    "Standard analysis depth",
  ],
};

const premiumTier = {
  name: "Premium",
  price: "$9.99",
  period: "/month",
  features: [
    "Unlimited simulations",
    "Save & revisit futures",
    "Deep analysis mode",
    "Second-order effects",
    "Opportunity cost analysis",
    "Priority processing",
    "Progress tracking",
  ],
  limitations: [],
};

export default function PricingPage() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Simple, Transparent Pricing
        </h1>
        <p className="text-neutral text-lg max-w-xl mx-auto">
          Start free. Upgrade when you need deeper analysis and unlimited
          simulations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Free tier */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full flex flex-col">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-1">
                {freeTier.name}
              </h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">
                  {freeTier.price}
                </span>
                <span className="text-neutral text-sm">{freeTier.period}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6 flex-1">
              {freeTier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-neutral">
                  <Check size={16} className="text-benefit mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
              {freeTier.limitations.map((l) => (
                <li
                  key={l}
                  className="flex items-start gap-2 text-sm text-navy-500"
                >
                  <span className="w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                    &mdash;
                  </span>
                  {l}
                </li>
              ))}
            </ul>

            <Button variant="secondary" disabled className="w-full">
              Current Plan
            </Button>
          </Card>
        </motion.div>

        {/* Premium tier */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card glow className="h-full flex flex-col relative">
            <Badge
              variant="teal"
              size="sm"
              className="absolute -top-2.5 right-4"
            >
              <Sparkles size={10} className="mr-1" />
              Recommended
            </Badge>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-1">
                {premiumTier.name}
              </h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-white">
                  {premiumTier.price}
                </span>
                <span className="text-neutral text-sm">
                  {premiumTier.period}
                </span>
              </div>
            </div>

            <ul className="space-y-3 mb-6 flex-1">
              {premiumTier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-neutral">
                  <Check size={16} className="text-teal-400 mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Button className="w-full" onClick={() => setShowComingSoon(true)}>
              <Sparkles size={16} />
              Upgrade to Premium
            </Button>
          </Card>
        </motion.div>
      </div>

      <Modal
        isOpen={showComingSoon}
        onClose={() => setShowComingSoon(false)}
        title="Coming Soon"
      >
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-400/10 text-teal-400">
            <Sparkles size={24} />
          </div>
          <p className="text-neutral">
            Premium subscriptions are coming soon! For now, enjoy unlimited
            simulations for free during our beta period.
          </p>
          <Button onClick={() => setShowComingSoon(false)} className="w-full">
            Got It
          </Button>
        </div>
      </Modal>
    </div>
  );
}
