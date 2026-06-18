"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";
import { projects, categories, type ProjectCategory } from "@/data/projects";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">("all");

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <Section
      id="projects"
      label="Portfólio"
      title="Projetos em destaque"
      titleGradient="destaque"
      subtitle="Cada projeto aqui representa um desafio técnico real resolvido — não apenas código, mas soluções que geram valor."
    >
      {/* Category filters */}
      <motion.div
        className="flex flex-wrap items-center justify-center gap-2 mb-12"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {categories.map((cat) => (
          <motion.button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
              activeCategory === cat.value
                ? "text-white"
                : "text-slate-500 hover:text-slate-300"
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {activeCategory === cat.value && (
              <motion.span
                layoutId="active-filter"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600/80 to-indigo-600/80 shadow-lg shadow-blue-500/20"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Project grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featured={project.featured && index < 4}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <motion.p
          className="text-center text-slate-500 py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Nenhum projeto nessa categoria ainda.
        </motion.p>
      )}

      {/* Bottom note */}
      <motion.p
        className="mt-10 text-center text-sm text-slate-600"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        Clique em um card para ver o desafio técnico e a solução.
      </motion.p>
    </Section>
  );
}
