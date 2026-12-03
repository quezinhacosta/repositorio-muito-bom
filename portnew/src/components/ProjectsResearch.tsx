"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  Brain, 
  BookOpen, 
  Layers, 
  Code2, 
  ArrowUpRight 
} from "lucide-react";
import { GithubIcon } from "./Icons";
import TiltCard from "./TiltCard";

interface ProjectItem {
  id: string;
  title: string;
  category: "research" | "ai-project" | "fullstack";
  badge: string;
  accent: "blue" | "pink";
  description: string;
  tags: string[];
  metrics?: string;
  githubUrl?: string;
  demoUrl?: string;
}

export default function ProjectsResearch() {
  const [filter, setFilter] = useState<"all" | "research" | "ai-project" | "fullstack">("all");

  const items: ProjectItem[] = [
    {
      id: "jarvis-ai",
      title: "JARVIS IA • Assistente Inteligente de Estudos",
      category: "ai-project",
      badge: "Full-Stack & LLMs • 2025 – 2026",
      accent: "blue",
      description:
        "Plataforma web full-stack para geração automatizada de exercícios, resumos e feedback personalizado via LLMs, com API back-end em Node.js e persistência relacional em MySQL.",
      tags: ["React", "Next.js", "Node.js", "TypeScript", "MySQL", "LLM API"],
      metrics: "Geração automatizada de exercícios e feedback com LLMs",
      githubUrl: "https://github.com/quezinhacosta/JarvisIA",
    },
    {
      id: "deritiva",
      title: "Deritiva • Plataforma Assistiva para Dislexia",
      category: "research",
      badge: "PIBIC • PLN & Acessibilidade",
      accent: "pink",
      description:
        "Aplicação web responsiva de acessibilidade digital que adapta textos e classifica complexidade lexical em tempo real via motor de PLN em Python integrado à interface Next.js / React.",
      tags: ["Python", "FastAPI", "React", "Next.js", "Pandas", "spaCy"],
      metrics: "Artigo submetido à Revista AMAzônica • 2025 – 2026",
      githubUrl: "https://github.com/quezinhacosta/algoritmo-analisador-palavras",
    },
    {
      id: "kmeans-research",
      title: "Otimização de K-Means & Processamento Digital de Sinais",
      category: "research",
      badge: "PIBIC Voluntária • 2026 – Atual",
      accent: "blue",
      description:
        "Pesquisa aplicada em aprendizado de máquina não supervisionado, avaliando processamento digital de sinais para reduzir iterações do algoritmo k-means com distância euclidiana quadrática.",
      tags: ["Python", "NumPy", "Scikit-Learn", "K-Means", "PDS"],
      metrics: "Redução de iterações com distância euclidiana quadrática",
      githubUrl: "https://github.com/quezinhacosta",
    },
    {
      id: "padawan-on",
      title: "Padawan • Projeto de Extensão e Mentoria",
      category: "fullstack",
      badge: "Liderança Técnica • 2026",
      accent: "pink",
      description:
        "Coordenação técnica no projeto de extensão e mentoria Padawan (UNICAP, 2026), conduzindo boas práticas de engenharia, desenvolvimento full-stack e versionamento colaborativo.",
      tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "Git Flow"],
      metrics: "Coordenação técnica e mentoria na UNICAP",
      githubUrl: "https://github.com/quezinhacosta/padawan-projeto",
    },
  ];

  const filteredItems = filter === "all" ? items : items.filter((i) => i.category === filter);

  return (
    <section id="projects" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60 text-xs font-mono font-medium mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            RESEARCH &amp; SOFTWARE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Portfólio em Destaque &amp; Pesquisas
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-xl">
            Projetos que unem o rigor da iniciação científica ao desenvolvimento de produtos digitais robustos.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-sm flex-wrap">
          {[
            { id: "all", label: "Todos" },
            { id: "research", label: "Pesquisas (ML)" },
            { id: "ai-project", label: "IA & LLMs" },
            { id: "fullstack", label: "Full-Stack Web" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                filter === tab.id
                  ? "bg-slate-900 dark:bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredItems.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
          >
            <TiltCard
              glowColor={project.accent}
              className="p-6 h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
                      project.accent === "blue"
                        ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/60"
                        : "bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800/60"
                    }`}
                  >
                    {project.badge}
                  </span>
                  {project.category === "research" ? (
                    <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <Code2 className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                {project.metrics && (
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/70 mb-4 text-[11px] text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="font-medium">{project.metrics}</span>
                  </div>
                )}
              </div>

              <div>
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-mono font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white font-medium text-xs transition-colors shadow-sm"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Ver Código</span>
                    </a>
                  )}

                  <a
                    href={project.githubUrl || "https://github.com/quezinhacosta"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-pink-400 dark:hover:border-pink-500 hover:text-pink-600 dark:hover:text-pink-400 text-slate-700 dark:text-slate-200 transition-colors shadow-sm"
                    title="Detalhes do projeto"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
