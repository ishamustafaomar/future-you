import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

export function Card({ children, className, glow = false, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "glass-card p-6",
        glow && "glow-border",
        hover && "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-400/5",
        className
      )}
    >
      {children}
    </div>
  );
}
