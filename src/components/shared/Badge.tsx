import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "teal" | "red" | "green" | "yellow" | "purple";
  size?: "sm" | "md";
  className?: string;
}

const variantStyles = {
  default: "bg-navy-700 text-neutral",
  teal: "bg-teal-400/10 text-teal-400 border border-teal-400/20",
  red: "bg-risk/10 text-risk border border-risk/20",
  green: "bg-benefit/10 text-benefit border border-benefit/20",
  yellow: "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20",
  purple: "bg-purple-400/10 text-purple-400 border border-purple-400/20",
};

const sizeStyles = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

export function Badge({
  children,
  variant = "default",
  size = "sm",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
