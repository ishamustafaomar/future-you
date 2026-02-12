"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/shared/Button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="glass-card glow-border p-10 sm:p-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to See Your Future?
          </h2>
          <p className="text-neutral mb-8 leading-relaxed">
            Small decisions compound over time. See how your choices today
            shape the next 5 years of your life.
          </p>
          <Link href="/simulate">
            <Button size="lg" className="group">
              Start Free Simulation
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Button>
          </Link>
          <p className="mt-4 text-sm text-navy-500">
            3 free simulations per week. No sign-up required.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
