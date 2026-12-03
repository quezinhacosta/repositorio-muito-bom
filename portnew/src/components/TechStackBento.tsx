"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Brain, 
  Code2, 
  Server, 
  Layers, 
  Cpu, 
  Sparkles, 
  Database, 
  Terminal, 
  CheckCircle,
  Zap
} from "lucide-react";
import TiltCard from "./TiltCard";

interface SkillItem {
  name: string;
  category: "ai" | "backend" | "frontend" | "devops";
  level: string;
  accent: "blue" | "pink";
  highlight?: boolean;
}

export default function TechStackBento() {
  const [activeTab, setActiveTab] = useState<"all" | "ai" | "backend" | "frontend" | "devops">("all");

  const skills: SkillItem[] = [
    // IA & Dados
    { name: "LLMs, RAG & Embeddings", category: "ai", level: "Pipelines de IA Generativa", accent: "blue", highlight: true },
    { name: "LangGraph & LangChain", category: "ai", level: "Agentes & Orquestração", accent: "pink", highlight: true },
    { name: "PaddleOCR & OCR", category: "ai", level: "Processamento Documental", accent: "blue" },
    { name: "Scikit-Learn & K-Means", category: "ai", level: "ML Não Supervisionado (PIBIC)", accent: "blue", highlight: true },
    { name: "spaCy, Pandas & NumPy", category: "ai", level: "PLN & Análise de Dados", accent: "pink" },

    // Back-end & Arquitetura
    { name: "Python & FastAPI", category: "backend", level: "APIs RESTful Assíncronas", accent: "blue", highlight: true },
    { name: "Node.js", category: "backend", level: "Back-end & APIs", accent: "pink" },
    { name: "Java & C++", category: "backend", level: "POO & Estruturas de Dados", accent: "blue" },
    { name: "Clean Architecture & SOLID", category: "backend", level: "TDD & Boas Práticas", accent: "pink", highlight: true },

    // Front-end
    { name: "TypeScript & JavaScript", category: "frontend", level: "Tipagem Estrita & ES6+", accent: "blue", highlight: true },
    { name: "React & Next.js", category: "frontend", level: "App Router / Interfaces", accent: "pink", highlight: true },
    { name: "Angular & Lit", category: "frontend", level: "SPAs & Web Components", accent: "blue" },
    { name: "HTML5, CSS3 & Tailwind CSS", category: "frontend", level: "Design Responsivo", accent: "pink" },

    // Bancos de Dados & DevOps
    { name: "PostgreSQL (pgvector) & Qdrant", category: "devops", level: "Relacional & Vetorial", accent: "blue", highlight: true },
    { name: "MySQL & SQLite", category: "devops", level: "Persistência Relacional", accent: "pink" },
    { name: "Docker & Linux", category: "devops", level: "Containerização & Produção", accent: "blue", highlight: true },
    { name: "Git & GitHub Actions (CI/CD)", category: "devops", level: "Versionamento & Automação", accent: "pink" },
  ];

  const filteredSkills = activeTab === "all" ? skills : skills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60 text-xs font-mono font-medium mb-3">
            <Cpu className="w-3.5 h-3.5" />
            ARSENAL TÉCNICO
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Habilidades Técnicas &amp; Stack
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-xl">
            Stack completa alinhada à engenharia de software escalável, pipelines de IA e pesquisa científica.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-sm flex-wrap">
          {[
            { id: "all", label: "Todas" },
            { id: "ai", label: "IA & Dados" },
            { id: "backend", label: "Back-end" },
            { id: "frontend", label: "Front-end" },
            { id: "devops", label: "Bancos & DevOps" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-slate-900 dark:bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Bento Structure */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Featured Big Bento Card: AI & ML */}
        <TiltCard
          glowColor="blue"
          className="md:col-span-2 p-6 flex flex-col justify-between bg-gradient-to-br from-white via-white to-blue-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/30"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="p-3 rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
                <Brain className="w-6 h-6" />
              </span>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-blue-100/80 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800/60">
                IA &amp; DADOS
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              IA Generativa, RAG, OCR &amp; Machine Learning
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Pipelines de processamento documental com LLMs, RAG, embeddings e OCR (LangGraph, PaddleOCR), além de PLN com spaCy e aprendizado não supervisionado (k-means).
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            {["LLMs", "RAG", "LangGraph", "LangChain", "PaddleOCR", "Scikit-Learn", "spaCy"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-200/70 dark:border-blue-800/60 text-slate-800 dark:text-slate-200 text-xs font-semibold shadow-sm hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </TiltCard>

        {/* Featured Big Bento Card: Full-Stack Engineering */}
        <TiltCard
          glowColor="pink"
          className="md:col-span-1 lg:col-span-2 p-6 flex flex-col justify-between bg-gradient-to-br from-white via-white to-pink-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-pink-950/30"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="p-3 rounded-2xl bg-pink-500 text-white shadow-md shadow-pink-500/20">
                <Code2 className="w-6 h-6" />
              </span>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-pink-100/80 dark:bg-pink-950/70 text-pink-700 dark:text-pink-300 font-bold border border-pink-200 dark:border-pink-800/60">
                ENGENHARIA FULL-STACK
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Clean Architecture, SOLID &amp; Full-Stack Web
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              APIs RESTful escaláveis em Python (FastAPI) e Node.js com Clean Architecture, SOLID e TDD, integradas a interfaces modernas em Angular, React, Next.js e Tailwind CSS.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            {["Python", "FastAPI", "TypeScript", "Angular", "React", "Next.js", "Docker"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-pink-200/70 dark:border-pink-800/60 text-slate-800 dark:text-slate-200 text-xs font-semibold shadow-sm hover:border-pink-500 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </TiltCard>

        {/* Skill Badges Flow Grid */}
        <div className="col-span-1 md:col-span-3 lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: index * 0.02 }}
              className={`p-3.5 rounded-2xl bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-300 group hover:-translate-y-1 ${
                skill.accent === "blue"
                  ? "hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-blue-500/10"
                  : "hover:border-pink-400 dark:hover:border-pink-500 hover:shadow-pink-500/10"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-slate-950 dark:group-hover:text-white">
                  {skill.name}
                </span>
                <span
                  className={`w-2 h-2 rounded-full transition-transform group-hover:scale-125 ${
                    skill.accent === "blue" ? "bg-blue-600" : "bg-pink-500"
                  }`}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{skill.level}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
