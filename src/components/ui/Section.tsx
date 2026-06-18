"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
  title?: string;
  titleGradient?: string;
  subtitle?: string;
}

export function Section({
  id,
  children,
  className,
  label,
  title,
  titleGradient,
  subtitle,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx("relative py-24 section-padding", className)}
    >
      <div className="container-max">
        {(label || title || subtitle) && (
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {label && (
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-blue-400 mb-4">
                {label}
              </span>
            )}
            {title && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
                {titleGradient ? (
                  <>
                    {title.replace(titleGradient, "")}{" "}
                    <span className="gradient-text">{titleGradient}</span>
                  </>
                ) : (
                  title
                )}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed text-balance">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
