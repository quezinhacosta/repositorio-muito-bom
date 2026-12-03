"use client";

import { motion } from "framer-motion";
import { 
  Briefcase, 
  GraduationCap, 
  Presentation, 
  Award, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ArrowUpRight 
} from "lucide-react";
import { LinkedinIcon } from "./Icons";
import TiltCard from "./TiltCard";

export default function ExperienceSection() {
  const experiences = [
    {
      role: "Estagiária de Engenharia de Software Full-Stack e IA",
      organization: "CIA — Centro de Inteligência Artificial da UNICAP",
      period: "Maio 2026 – Atual",
      tag: "Engenharia de Software & IA",
      tagColor: "pink",
      description:
        "Desenvolvimento de aplicações full-stack de IA com Python (FastAPI) no back-end e Angular / TypeScript no front-end, aplicando Clean Architecture e SOLID na estruturação de APIs RESTful.",
      highlights: [
        "Pipelines de processamento documental com LLMs, RAG, embeddings e OCR (LangGraph, PaddleOCR)",
        "APIs RESTful estruturadas com Clean Architecture e princípios SOLID",
        "Containerização com Docker e implantação em produção",
      ],
    },
    {
      role: "Pesquisadora de Iniciação Científica Voluntária (PIBIC)",
      organization: "Universidade Católica de Pernambuco (UNICAP)",
      period: "Ago 2026 – Atual",
      tag: "Pesquisa & Machine Learning",
      tagColor: "blue",
      description:
        "Pesquisa aplicada em aprendizado de máquina não supervisionado, avaliando processamento digital de sinais para reduzir iterações do algoritmo k-means com distância euclidiana quadrática.",
      highlights: [
        "Otimização de convergência do algoritmo k-means com distância euclidiana quadrática",
        "Aplicação de processamento digital de sinais em aprendizado não supervisionado",
      ],
    },
    {
      role: "Pesquisadora de Iniciação Científica Bolsista (PIBIC)",
      organization: "Universidade Católica de Pernambuco (UNICAP)",
      period: "Ago 2025 – Ago 2026",
      tag: "PIBIC • PLN & Acessibilidade",
      tagColor: "pink",
      description:
        "Desenvolveu algoritmo em Python (Pandas, spaCy) para classificação lexical de palavras por dificuldade voltado a estudantes com dislexia, criando a plataforma Deritiva.",
      highlights: [
        "Criação do app Deritiva para acessibilidade digital e apoio a estudantes com dislexia",
        "Artigo científico submetido à Revista AMAzônica",
        "Motor de PLN em Python (Pandas, spaCy) integrado a interface Next.js / React",
      ],
    },
    {
      role: "Coordenadora Técnica • Projeto de Extensão Padawan",
      organization: "Universidade Católica de Pernambuco (UNICAP)",
      period: "2026",
      tag: "Liderança Técnica",
      tagColor: "blue",
      description:
        "Coordenação técnica no projeto de extensão e mentoria Padawan, orientando estudantes em boas práticas de desenvolvimento full-stack, versionamento e arquitetura.",
      highlights: [
        "Mentoria técnica de equipes em projetos web e engenharia de software",
        "Revisão de código e condução de fluxos colaborativos com Git",
      ],
    },
    {
      role: "Palestras, Monitoria & Hackathons",
      organization: "UNICAP & Ecossistema de Inovação",
      period: "2025 – 2026",
      tag: "Comunidade & Reconhecimentos",
      tagColor: "pink",
      description:
        "Atuação ativa na comunidade acadêmica e em competições de inovação tecnológica, unindo ensino, liderança e prototipagem rápida de soluções.",
      highlights: [
        "Ministrante na Semana da Computação UNICAP (2025–2026) e Comunidade Front-end (2025)",
        "Monitora acadêmica de Cálculo 1 (UNICAP)",
        "Hackathons: Canastra Ventures (2026), Tako Converge (2026), UNICAP (2025) e BootCamp Magnus NOW!",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 border border-pink-200/60 dark:border-pink-800/60 text-xs font-mono font-medium mb-3">
          <Briefcase className="w-3.5 h-3.5" />
          TRAJETÓRIA PROFISSIONAL &amp; PESQUISA
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Experiências, Pesquisa &amp; Liderança
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-2">
          Vivência prática combinando rigor de iniciação científica (PIBIC) e engenharia de software full-stack com IA.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Timeline of Experiences (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard
                glowColor={exp.tagColor === "blue" ? "blue" : "pink"}
                className="p-6 md:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
                      exp.tagColor === "blue"
                        ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/60"
                        : "bg-pink-50 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800/60"
                    }`}
                  >
                    {exp.tag}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100">
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-3 flex items-center gap-1.5">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">{exp.organization}</span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {exp.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {exp.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Dedicated LinkedIn Showcase Card */}
        <div className="lg:sticky lg:top-24 space-y-6">
          <TiltCard glowColor="both" className="p-7">
            <div className="flex items-center justify-between mb-5">
              <span className="p-3 rounded-2xl bg-[#0A66C2]/10 dark:bg-[#0A66C2]/20 text-[#0A66C2] dark:text-blue-400">
                <LinkedinIcon className="w-6 h-6" />
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-1 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                CONEXÕES ABERTAS
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Vamos nos conectar no LinkedIn?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
              Acompanhe minhas publicações sobre Engenharia de Software, avanços em Machine Learning, artigos científicos e atualizações de projetos.
            </p>

            {/* Profile Preview Card inside */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/40 dark:from-slate-800/80 dark:to-blue-950/40 border border-slate-200/80 dark:border-slate-700/80 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold text-base shadow-md">
                  QC
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Quezia Costa</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    Full-Stack Jr • Engenharia de Software &amp; IA
                  </p>
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 mt-0.5">
                    <MapPin className="w-2.5 h-2.5" /> Recife, Pernambuco, Brasil
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
                <div className="p-2 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800">
                  <span className="block font-bold text-slate-900 dark:text-slate-100">UNICAP</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-400">6º Período • CC</span>
                </div>
                <div className="p-2 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800">
                  <span className="block font-bold text-slate-900 dark:text-slate-100">CIA</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-400">Centro de IA UNICAP</span>
                </div>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/quezia-costa-5195342b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white font-medium text-xs transition-colors shadow-md shadow-[#0A66C2]/20 group"
            >
              <span>Acessar perfil completo no LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </TiltCard>

          {/* Quick Academic Badge */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-3">
            <span className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">Bacharelado em Ciência da Computação</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">UNICAP • 6º período • Conclusão prevista: Dez 2027</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
