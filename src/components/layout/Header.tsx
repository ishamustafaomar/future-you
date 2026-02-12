"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/icons/Logo";
import { Menu, X, Key } from "lucide-react";
import { useState } from "react";
import { useApiKey } from "@/hooks/useApiKey";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/simulate", label: "Simulate" },
  { href: "/history", label: "History" },
  { href: "/pricing", label: "Pricing" },
  { href: "/settings", label: "Settings" },
];

export function Header() {
  const pathname = usePathname();
  const { isKeySet } = useApiKey();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-md border-b border-navy-800/50" />
      <nav className="relative max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                pathname === link.href
                  ? "text-teal-400 bg-teal-400/10"
                  : "text-neutral hover:text-white hover:bg-navy-800"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-3 pl-3 border-l border-navy-700">
            <div
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium",
                isKeySet
                  ? "bg-benefit/10 text-benefit"
                  : "bg-navy-700 text-neutral"
              )}
            >
              <Key size={12} />
              {isKeySet ? "API Connected" : "No API Key"}
            </div>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-navy-800 text-neutral"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden relative bg-navy-900 border-b border-navy-800"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-teal-400 bg-teal-400/10"
                      : "text-neutral hover:text-white hover:bg-navy-800"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 mt-2 border-t border-navy-800">
                <div
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 text-xs font-medium",
                    isKeySet ? "text-benefit" : "text-neutral"
                  )}
                >
                  <Key size={12} />
                  {isKeySet ? "API Connected" : "No API Key"}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
