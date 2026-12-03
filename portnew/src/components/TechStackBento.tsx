"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Server,
  Cpu,
  Database,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import TiltCard from "./TiltCard";

interface SkillItem {
  name: string;
  category: "ai" | "backend" | "frontend" | "devops";
  categoryLabel: string;
  level: string;
  accent: "blue" | "pink";
  highlight?: boolean;
}

export default function TechStackBento() {
  const [activeTab, setActiveTab] = useState<"all" | "ai" | "backend" | "frontend" | "devops">("all");
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const skills: SkillItem[] = [
    // IA & Dados
    { name: "LLMs", category: "ai", categoryLabel: "IA & Dados", level: "Modelos de Linguagem Generativa", accent: "blue", highlight: true },
    { name: "RAG", category: "ai", categoryLabel: "IA & Dados", level: "Geração Aumentada por Recuperação", accent: "pink", highlight: true },
    { name: "Embeddings", category: "ai", categoryLabel: "IA & Dados", level: "Representação Vetorial Semântica", accent: "blue" },
    { name: "OCR", category: "ai", categoryLabel: "IA & Dados", level: "Extração Óptica de Documentos", accent: "pink" },
    { name: "LangGraph", category: "ai", categoryLabel: "IA & Dados", level: "Orquestração de Fluxos com Agentes", accent: "blue", highlight: true },
    { name: "LangChain", category: "ai", categoryLabel: "IA & Dados", level: "Pipelines e Ferramentas de IA", accent: "pink" },
    { name: "PaddleOCR", category: "ai", categoryLabel: "IA & Dados", level: "Reconhecimento Textual Multilíngue", accent: "blue" },
    { name: "Pandas", category: "ai", categoryLabel: "IA & Dados", level: "Manipulação e Análise Tabular", accent: "pink" },
    { name: "NumPy", category: "ai", categoryLabel: "IA & Dados", level: "Computação Numérica Vetorizada", accent: "blue" },
    { name: "Scikit-Learn", category: "ai", categoryLabel: "IA & Dados", level: "Aprendizado Supervisionado e Clustering", accent: "pink", highlight: true },
    { name: "spaCy", category: "ai", categoryLabel: "IA & Dados", level: "Processamento de Linguagem Natural", accent: "blue" },
    { name: "K-Means", category: "ai", categoryLabel: "IA & Dados", level: "Clusterização Não Supervisionada", accent: "pink" },

    // Back-end & Arquitetura
    { name: "Python", category: "backend", categoryLabel: "Back-end", level: "APIs, Automação e Ciência de Dados", accent: "blue", highlight: true },
    { name: "FastAPI", category: "backend", categoryLabel: "Back-end", level: "APIs RESTful Assíncronas", accent: "pink", highlight: true },
    { name: "Node.js", category: "backend", categoryLabel: "Back-end", level: "Serviços e APIs JavaScript/TS", accent: "blue" },
    { name: "Java", category: "backend", categoryLabel: "Back-end", level: "Orientação a Objetos e Sistemas", accent: "pink" },
    { name: "C++", category: "backend", categoryLabel: "Back-end", level: "Estruturas de Dados e Performance", accent: "blue" },
    { name: "API REST", category: "backend", categoryLabel: "Arquitetura", level: "Design de Contratos e Endpoints", accent: "pink" },
    { name: "Clean Architecture", category: "backend", categoryLabel: "Arquitetura", level: "Desacoplamento e Manutenibilidade", accent: "blue", highlight: true },
    { name: "SOLID", category: "backend", categoryLabel: "Arquitetura", level: "Princípios de Design Orientado a Objetos", accent: "pink" },
    { name: "TDD", category: "backend", categoryLabel: "Arquitetura", level: "Desenvolvimento Guiado por Testes", accent: "blue" },

    // Front-end
    { name: "TypeScript", category: "frontend", categoryLabel: "Front-end", level: "Tipagem Estática e Segurança", accent: "blue", highlight: true },
    { name: "JavaScript", category: "frontend", categoryLabel: "Front-end", level: "ES6+ e Interatividade Web", accent: "pink" },
    { name: "React", category: "frontend", categoryLabel: "Front-end", level: "Componentização e Hooks", accent: "blue", highlight: true },
    { name: "Next.js", category: "frontend", categoryLabel: "Front-end", level: "App Router e Renderização Híbrida", accent: "pink", highlight: true },
    { name: "Angular", category: "frontend", categoryLabel: "Front-end", level: "Aplicações SPA Corporativas", accent: "blue" },
    { name: "HTML5", category: "frontend", categoryLabel: "Front-end", level: "Estrutura Semântica e Acessibilidade", accent: "pink" },
    { name: "CSS3", category: "frontend", categoryLabel: "Front-end", level: "Estilização e Layouts Responsivos", accent: "blue" },
    { name: "Tailwind CSS", category: "frontend", categoryLabel: "Front-end", level: "Design Systems Utilitários", accent: "pink" },
    { name: "Lit", category: "frontend", categoryLabel: "Front-end", level: "Web Components Leves", accent: "blue" },

    // Bancos de Dados & DevOps
    { name: "PostgreSQL (pgvector)", category: "devops", categoryLabel: "Bancos de Dados", level: "Persistência Relacional e Vetorial", accent: "blue", highlight: true },
    { name: "MySQL", category: "devops", categoryLabel: "Bancos de Dados", level: "Modelagem e Consultas Relacionais", accent: "pink" },
    { name: "SQLite", category: "devops", categoryLabel: "Bancos de Dados", level: "Banco Embarcado Leve", accent: "blue" },
    { name: "Qdrant", category: "devops", categoryLabel: "Bancos Vetoriais", level: "Busca Semântica de Alta Performance", accent: "pink" },
    { name: "Docker", category: "devops", categoryLabel: "DevOps", level: "Containerização e Produção", accent: "blue", highlight: true },
    { name: "Git", category: "devops", categoryLabel: "DevOps", level: "Controle de Versão Distribuído", accent: "pink" },
    { name: "GitHub Actions (CI/CD)", category: "devops", categoryLabel: "DevOps", level: "Integração e Entrega Contínua", accent: "blue" },
    { name: "Linux", category: "devops", categoryLabel: "DevOps", level: "Ambiente CLI e Servidores", accent: "pink" },
  ];

  const filteredSkills = activeTab === "all" ? skills : skills.filter((s) => s.category === activeTab);

  useEffect(() => {
    setActiveIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeTab]);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.65);

    if (direction === "next") {
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 12;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      const atStart = el.scrollLeft <= 12;
      if (atStart) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) {
      setActiveIndex(0);
      return;
    }
    const progress = el.scrollLeft / (el.scrollWidth - el.clientWidth);
    const totalDots = Math.max(1, Math.ceil(filteredSkills.length / 3));
    setActiveIndex(Math.min(totalDots - 1, Math.round(progress * (totalDots - 1))));
  };

  useEffect(() => {
    if (isPaused || filteredSkills.length <= 3) return;
    const timer = setInterval(() => {
      scrollByCard("next");
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused, filteredSkills.length, activeTab]);

  const getCategoryIcon = (category: SkillItem["category"]) => {
    switch (category) {
      case "ai":
        return <Brain className="w-3.5 h-3.5" />;
      case "backend":
        return <Server className="w-3.5 h-3.5" />;
      case "frontend":
        return <Code2 className="w-3.5 h-3.5" />;
      case "devops":
        return <Database className="w-3.5 h-3.5" />;
    }
  };

  const totalDots = Math.max(1, Math.ceil(filteredSkills.length / 3));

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

        {/* Interactive Skills Carousel */}
        <div
          className="col-span-1 md:col-span-3 lg:col-span-4 mt-2 rounded-3xl bg-white/80 dark:bg-slate-900/75 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 p-5 md:p-6 shadow-sm"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Carousel Controls Header */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Carrossel de Competências
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">
                {filteredSkills.length} {filteredSkills.length === 1 ? "item" : "itens"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Retomar rotação automática" : "Pausar rotação automática"}
                title={isPaused ? "Retomar carrossel" : "Pausar carrossel"}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/70 dark:border-slate-700 transition-colors"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Habilidades anteriores"
                className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-blue-400 transition-all active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Próximas habilidades"
                className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-pink-400 transition-all active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Track */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.02 }}
                className={`snap-start shrink-0 w-[235px] sm:w-[255px] p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-sm transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between ${
                  skill.accent === "blue"
                    ? "hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-blue-500/10"
                    : "hover:border-pink-400 dark:hover:border-pink-500 hover:shadow-pink-500/10"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold border ${
                        skill.accent === "blue"
                          ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-800/60"
                          : "bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 border-pink-200/80 dark:border-pink-800/60"
                      }`}
                    >
                      {getCategoryIcon(skill.category)}
                      {skill.categoryLabel}
                    </span>

                    {skill.highlight ? (
                      <Sparkles
                        className={`w-3.5 h-3.5 ${
                          skill.accent === "blue"
                            ? "text-blue-500 dark:text-blue-400"
                            : "text-pink-500 dark:text-pink-400"
                        }`}
                      />
                    ) : (
                      <span
                        className={`w-2 h-2 rounded-full ${
                          skill.accent === "blue" ? "bg-blue-500" : "bg-pink-500"
                        }`}
                      />
                    )}
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                    {skill.name}
                  </h4>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  {skill.level}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Pagination Dots */}
          {totalDots > 1 && (
            <div className="flex items-center justify-center gap-1.5 mt-3">
              {Array.from({ length: totalDots }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Ir para página ${idx + 1} do carrossel`}
                  onClick={() => {
                    const el = carouselRef.current;
                    if (!el) return;
                    const maxScroll = el.scrollWidth - el.clientWidth;
                    const target = (idx / (totalDots - 1)) * maxScroll;
                    el.scrollTo({ left: target, behavior: "smooth" });
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? "w-6 bg-gradient-to-r from-blue-600 to-pink-500"
                      : "w-1.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
