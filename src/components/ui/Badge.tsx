"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "cyan" | "purple" | "green" | "amber";
  size?: "sm" | "md";
  animated?: boolean;
}

const variantClasses = {
  default: "bg-slate-800/60 text-slate-300 border-slate-700/50",
  primary: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  purple: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

export function Badge({
  children,
  variant = "default",
  size = "md",
  animated = false,
}: BadgeProps) {
  const className = clsx(
    "inline-flex items-center rounded-full border font-medium tracking-wide",
    variantClasses[variant],
    sizeClasses[size]
  );

  if (animated) {
    return (
      <motion.span
        className={className}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
      >
        {children}
      </motion.span>
    );
  }

  return <span className={className}>{children}</span>;
}
