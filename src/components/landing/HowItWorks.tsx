"use client";

import { motion } from "framer-motion";
import { PenLine, Brain, GitFork } from "lucide-react";
import { Card } from "@/components/shared/Card";

const steps = [
  {
    icon: PenLine,
    title: "Describe Your Decision",
    description: "Type any habit, choice, or life decision you're considering.",
  },
  {
    icon: Brain,
    title: "AI Simulates Your Future",
    description:
      "Our AI models two realistic futures with compounding effects over time.",
  },
  {
    icon: GitFork,
    title: "Compare Two Paths",
    description:
      "See a side-by-side comparison of staying the course vs. making the change.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            How It Works
          </h2>
          <p className="text-neutral text-lg">Three steps to see your future</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {steps.map((step, index) => (
            <motion.div key={step.title} variants={itemVariants}>
              <Card hover className="text-center h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-400/10 text-teal-400 mb-4">
                  <step.icon size={24} />
                </div>
                <div className="text-xs font-mono text-navy-500 mb-2">
                  STEP {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-neutral text-sm leading-relaxed">
                  {step.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
