"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Languages } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { techStack, experience } from "@/data/projects";

const skills = [
  "Angular", "React", "Next.js", "Vue.js", "TypeScript", "JavaScript",
  "React Native", "HTML5 / CSS3", "Arquitetura de Componentes",
  "Node.js", "Express.js", "C# / .NET", "APIs REST", "GraphQL",
  "Autenticação e autorização", "Integrações entre sistemas",
  "Firebase / Firestore", "SQL", "AWS", "Git / GitHub",
];

const currently = [
  "Desenvolvendo aplicações Full Stack com React, TypeScript e Node.js",
  "Trabalhando com integrações, APIs REST e GraphQL",
  "Construindo soluções SaaS e sistemas corporativos",
  "Aprimorando arquitetura de software, escalabilidade e boas práticas",
  "Utilizando ferramentas de IA para acelerar o desenvolvimento",
];

const certifications = [
  "Microservices, REST API, CI/CD, Deploy, Load Balancer e Monitoring",
  "Testes Unitários com Angular, Jasmine e Karma",
  "Começando com Angular",
  "Angular Framework",
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function About() {
  const [showAllExp, setShowAllExp] = useState(false);
  const visibleExp = showAllExp ? experience : experience.slice(0, 4);

  return (
    <Section
      id="about"
      label="Sobre mim"
      title="Quem sou eu"
      titleGradient="sou eu"
      subtitle="Full Stack Developer com foco em soluções completas, performance e boas práticas de arquitetura."
    >
      {/* Top grid: Photo + Bio */}
      <div className="grid lg:grid-cols-[320px_1fr] gap-10 mb-20">
        {/* Photo card */}
        <motion.div
          className="flex flex-col items-center gap-5"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Photo with gradient border */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500 via-emerald-500 to-cyan-500 opacity-60 blur-sm" />
            <div className="relative w-64 h-80 lg:w-72 lg:h-96 rounded-3xl overflow-hidden border border-slate-700/50 bg-gradient-to-br from-slate-800 to-slate-900">
              {/* Placeholder gradient shown behind the image */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-emerald-600/20 to-cyan-600/10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-20 h-20 rounded-full bg-blue-500/20 border-2 border-blue-500/30 flex items-center justify-center">
                  <span className="text-2xl font-bold gradient-text">RSL</span>
                </div>
                <p className="text-xs text-slate-500 text-center px-4 leading-relaxed">
                  Salve sua foto como<br />
                  <code className="text-blue-400 font-mono">public/profile.jpg</code>
                </p>
              </div>
              <Image
                src="/eu-ofc.png"
                alt="Rayan Silva Lima — Full Stack Developer"
                fill
                sizes="(max-width: 1024px) 256px, 288px"
                className="object-cover object-top relative z-10"
                priority
                onError={() => {}}
              />
              {/* Overlay gradient at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/80 to-transparent z-20" />
            </div>
          </div>

          {/* Quick info */}
          <div className="text-center space-y-1">
            <h3 className="font-bold text-white text-lg">Rayan Silva Lima</h3>
            <p className="text-sm text-slate-400">Full Stack Developer</p>
            <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              Salvador, BA — Brasil
            </p>
          </div>

          {/* Social + contact buttons */}
          <div className="flex flex-col gap-2 w-full max-w-[200px]">
            <a
              href="https://linkedin.com/in/rayan-silva-lima"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-2.5 text-sm text-blue-400 hover:bg-blue-500/10 hover:border-blue-500/40 transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="mailto:rayansl0302@gmail.com"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-700/50 bg-slate-800/40 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800/70 hover:border-slate-600 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </a>
            <a
              href="https://github.com/rayansl0302"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-700/50 bg-slate-800/40 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800/70 hover:border-slate-600 transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Bio + skills */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="text-slate-300 text-lg leading-relaxed">
              Desenvolvedor Full Stack com mais de{" "}
              <span className="text-white font-medium">5 anos de experiência</span> no desenvolvimento de
              aplicações web, sistemas corporativos, plataformas SaaS, APIs e produtos digitais.
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed">
              Experiência sólida no Front-End com{" "}
              <span className="text-slate-300">Angular, React, Next.js e TypeScript</span>, além de atuação no
              Back-End, principalmente com <span className="text-slate-300">Node.js</span>, APIs REST,
              integrações e regras de negócio. Também possuo conhecimentos em C# e no ecossistema .NET.
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed">
              Meu foco é desenvolver soluções completas, desde interfaces modernas e responsivas até serviços
              Back-End, integrações e estruturas escaláveis, priorizando{" "}
              <span className="text-slate-300">qualidade de código, performance e boas práticas de arquitetura</span>.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Atualmente</h3>
            <div className="space-y-2">
              {currently.map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="glass-card rounded-xl p-4 flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
              <GraduationCap className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Formação Acadêmica</p>
              <p className="font-semibold text-white text-sm">Sistemas de Informação</p>
              <p className="text-xs text-slate-400">Faculdade Maurício de Nassau · 2015 – 2019</p>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Certificações</h3>
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  {cert}
                </div>
              ))}
            </div>
          </div>

          {/* Skill badges */}
          <div>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Stack técnica</h3>
            <motion.div
              className="flex flex-wrap gap-2"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {skills.map((skill) => (
                <motion.div key={skill} variants={fadeUp}>
                  <Badge variant="primary" size="sm">{skill}</Badge>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom grid: Experience + Proficiency */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Experience timeline */}
        <div>
          <motion.h3
            className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Experiência profissional
          </motion.h3>

          <div className="relative space-y-1">
            <AnimatePresence>
              {visibleExp.map((item, i) => (
                <motion.div
                  key={item.company}
                  className="relative pl-7 pb-6 before:absolute before:left-2 before:top-2 before:h-full before:w-px before:bg-slate-800 last:before:hidden"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    item.current
                      ? "border-blue-500 bg-blue-500/20"
                      : "border-slate-700 bg-background"
                  }`}>
                    {item.current && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
                    <div>
                      <p className="font-semibold text-white text-sm leading-snug">{item.role}</p>
                      <p className="text-sm text-blue-400/80">{item.company}</p>
                    </div>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full shrink-0 ${
                      item.current
                        ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                        : "text-slate-500 bg-slate-800/50"
                    }`}>
                      {item.period}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed mb-2">{item.description}</p>

                  <div className="flex flex-wrap gap-1">
                    {item.stack.map((tech) => (
                      <Badge key={tech} variant="default" size="sm">{tech}</Badge>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {experience.length > 4 && (
            <motion.button
              onClick={() => setShowAllExp((v) => !v)}
              className="mt-2 text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors"
              whileHover={{ x: 2 }}
            >
              <svg
                className={`w-4 h-4 transition-transform ${showAllExp ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              {showAllExp
                ? "Mostrar menos"
                : `Ver mais ${experience.length - 4} experiências`}
            </motion.button>
          )}
        </div>

        {/* Proficiency bars */}
        <div>
          <motion.h3
            className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Proficiência técnica
          </motion.h3>
          <div className="space-y-4">
            {techStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm text-slate-300">{tech.name}</span>
                  <span className="text-xs text-slate-500 font-mono">{tech.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800/80 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-teal-500 to-emerald-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.06, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Languages */}
          <div className="mt-8">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5" /> Idiomas
            </h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between glass-card rounded-lg px-4 py-2.5">
                <span className="text-sm text-white flex items-center gap-2">
                  <span className="font-mono text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">PT</span>
                  Português
                </span>
                <Badge variant="green" size="sm">Nativo</Badge>
              </div>
              <div className="flex items-center justify-between glass-card rounded-lg px-4 py-2.5">
                <span className="text-sm text-white flex items-center gap-2">
                  <span className="font-mono text-xs bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded">EN</span>
                  Inglês
                </span>
                <Badge variant="cyan" size="sm">Leitura técnica</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
