import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, size = "md" }: LogoProps) {
  const sizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
  };

  return (
    <span className={cn("font-bold tracking-tight", sizes[size], className)}>
      <span className="text-white">Future</span>
      <span className="text-teal-400">You</span>
    </span>
  );
}
