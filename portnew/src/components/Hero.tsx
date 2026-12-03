"use client";

import { motion } from "framer-motion";
import { 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  Brain, 
  Binary, 
  Layers, 
  ExternalLink,
  Mail
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import TiltCard from "./TiltCard";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-32 pb-16 flex flex-col justify-center items-center px-4 md:px-8 max-w-7xl mx-auto"
    >
      {/* Availability Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-700/80 shadow-sm backdrop-blur-md"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
          Desenvolvedora <strong className="text-blue-600 dark:text-blue-400 font-semibold">Full-Stack Júnior</strong> &amp; <strong className="text-pink-600 dark:text-pink-400 font-semibold">Engenharia de Software &amp; IA</strong>
        </span>
      </motion.div>

      {/* Main Impact Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center max-w-4xl mx-auto"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1] mb-6">
          Engenharia de Software, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-pink-500 dark:from-blue-400 dark:via-indigo-400 dark:to-pink-400 bg-clip-text text-transparent">
            Full-Stack
          </span>{" "}
          &amp; IA.
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
          Olá! Sou <span className="font-semibold text-slate-900 dark:text-white">Quezia Beatriz da Silva Costa</span>. Graduanda em Ciência da Computação (6º período, UNICAP), estagiária no <strong className="text-blue-600 dark:text-blue-400 font-medium">Centro de Inteligência Artificial (CIA)</strong> e pesquisadora <strong className="text-pink-600 dark:text-pink-400 font-medium">PIBIC</strong>, desenvolvendo aplicações web escaláveis, APIs RESTful e pipelines com LLMs, RAG e OCR.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
          <a
            href="#projects"
            className="group flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 dark:bg-blue-600 text-white font-medium text-sm hover:bg-gradient-to-r hover:from-blue-600 hover:to-pink-600 transition-all duration-300 shadow-md shadow-slate-900/10 hover:shadow-blue-500/25 active:scale-98"
          >
            <span>Explorar Projetos &amp; Pesquisas</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="https://www.linkedin.com/in/quezia-costa-5195342b3/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900/85 text-slate-800 dark:text-slate-100 font-medium text-sm border border-slate-200/90 dark:border-slate-700/80 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 shadow-sm hover:shadow-md active:scale-98"
          >
            <LinkedinIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Conectar no LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </a>

          <a
            href="https://github.com/quezinhacosta"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white dark:bg-slate-900/85 text-slate-700 dark:text-slate-200 font-medium text-sm border border-slate-200/90 dark:border-slate-700/80 hover:border-pink-400 dark:hover:border-pink-500 hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-300 shadow-sm hover:shadow-md active:scale-98"
          >
            <GithubIcon className="w-4 h-4" />
            <span>@quezinhacosta</span>
          </a>
        </div>
      </motion.div>

      {/* TeamCamp-style Interactive Metric Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {/* Metric 1 */}
        <TiltCard glowColor="blue" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/60">
              <Brain className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60">
              PIBIC • ML
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">K-Means &amp; PLN</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
            Pesquisa em aprendizado não supervisionado (k-means) e classificação lexical assistiva (Deritiva).
          </p>
        </TiltCard>

        {/* Metric 2 */}
        <TiltCard glowColor="pink" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2.5 rounded-xl bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 border border-pink-100 dark:border-pink-800/60">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 border border-pink-200 dark:border-pink-800/60">
              CIA • UNICAP
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Centro de IA</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
            Pipelines documentais com LLMs, RAG, embeddings e OCR (LangGraph, PaddleOCR) + Docker em produção.
          </p>
        </TiltCard>

        {/* Metric 3 */}
        <TiltCard glowColor="blue" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800/60">
              <Binary className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60">
              Liderança &amp; Ensino
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Padawan &amp; Monitoria</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
            Coordenadora técnica no projeto Padawan, ministrante na Semana da Computação e monitora de Cálculo 1.
          </p>
        </TiltCard>

        {/* Metric 4 */}
        <TiltCard glowColor="both" className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/60">
              <Terminal className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
              Full-Stack
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Clean Arch &amp; SOLID</div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
            Python (FastAPI), TypeScript, Angular, React, Next.js, Node.js, PostgreSQL (pgvector) e Docker.
          </p>
        </TiltCard>
      </motion.div>
    </section>
  );
}
