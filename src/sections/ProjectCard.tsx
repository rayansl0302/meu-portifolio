"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import {
  UtensilsCrossed, Bot, Home, Sparkles, Package, CalendarDays, ClipboardList, Layout,
  Zap, Wrench, Smartphone, Brain, Globe,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { type Project } from "@/data/projects";

const STATUS_CONFIG = {
  production: { label: "Produção", color: "green" as const },
  development: { label: "Em dev", color: "amber" as const },
  shipped: { label: "Entregue", color: "cyan" as const },
};

const PROJECT_ICONS: Record<string, LucideIcon> = {
  UtensilsCrossed, Bot, Home, Sparkles, Package, CalendarDays, ClipboardList, Layout,
};

const CATEGORY_ICON: Record<string, LucideIcon> = {
  saas: Zap,
  automation: Wrench,
  mobile: Smartphone,
  ai: Brain,
  web: Globe,
};

interface ProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 25 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 25 });

  const glowOpacity = useTransform(
    [springX, springY],
    ([x, y]) => Math.abs(Number(x)) / 15 + Math.abs(Number(y)) / 15
  );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientY - centerY) / (rect.height / 2);
    const y = -(e.clientX - centerX) / (rect.width / 2);
    rotateX.set(x * 7);
    rotateY.set(y * 7);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const status = STATUS_CONFIG[project.status];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 800 }}
      className={clsx(
        "group relative cursor-pointer select-none",
        featured && "lg:col-span-1"
      )}
      onClick={() => setIsFlipped((v) => !v)}
      whileHover={{ z: 12 }}
    >
      {/* Glow effect */}
      <motion.div
        className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${project.gradient} blur-sm opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
        style={{ opacity: glowOpacity }}
      />

      {/* Gradient border */}
      <div className="relative gradient-border overflow-hidden rounded-2xl">
        <div className="glass-card rounded-2xl p-6 h-full">
          {/* Front face */}
          <AnimatePresence mode="wait">
            {!isFlipped ? (
              <motion.div
                key="front"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {(() => {
                      const Icon = PROJECT_ICONS[project.icon] ?? Package;
                      return (
                        <motion.div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${project.gradient}`}
                          whileHover={{ rotate: 8, scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                        </motion.div>
                      );
                    })()}
                    <div>
                      <h3 className="font-bold text-white text-lg leading-tight">{project.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{project.tagline}</p>
                    </div>
                  </div>
                  <Badge variant={status.color} size="sm">
                    {status.label}
                  </Badge>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Metrics */}
                {project.metrics && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800/60 text-[11px] text-slate-400 border border-slate-700/40"
                      >
                        <span className="w-1 h-1 rounded-full bg-blue-400" />
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <Badge key={tag} variant="default" size="sm">
                      {tag}
                    </Badge>
                  ))}
                  {project.tags.length > 5 && (
                    <Badge variant="default" size="sm">
                      +{project.tags.length - 5}
                    </Badge>
                  )}
                </div>

                {/* Footer hint */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    {(() => { const CatIcon = CATEGORY_ICON[project.category]; return CatIcon ? <CatIcon className="w-3 h-3" /> : null; })()}
                    <span className="capitalize">{project.category}</span>
                  </div>
                  <span className="text-xs text-slate-600 group-hover:text-blue-400 transition-colors flex items-center gap-1">
                    Ver detalhes
                    <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </motion.div>
            ) : (
              /* Back face — challenge & solution */
              <motion.div
                key="back"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white">{project.title}</h3>
                  <button
                    className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1"
                    onClick={(e) => { e.stopPropagation(); setIsFlipped(false); }}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Voltar
                  </button>
                </div>

                <div>
                  <p className="text-xs font-medium text-blue-400 uppercase tracking-wider mb-1.5">
                    Desafio
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">{project.challenge}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-emerald-400 uppercase tracking-wider mb-1.5">
                    Solução técnica
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">{project.solution}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-emerald-400 uppercase tracking-wider mb-1.5">
                    Destaques
                  </p>
                  <ul className="space-y-1">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-400 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-800/60">
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                    Stack completa
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
