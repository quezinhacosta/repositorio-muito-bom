"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  GitBranch,
  GitCommit,
  ExternalLink,
  RefreshCw,
  Terminal,
  Clock,
  BookMarked,
  Users,
} from "lucide-react";
import TiltCard from "./TiltCard";

interface CommitEvent {
  id: string;
  repo: string;
  message: string;
  time: string;
  url: string;
  sha: string;
}

interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  bio: string | null;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
}

const GITHUB_USERNAME = "quezinhacosta";

const FALLBACK_COMMITS: CommitEvent[] = [
  {
    id: "f1",
    repo: "quezinhacosta/JarvisIA",
    message: "feat(llm): implement dynamic agent prompt pipelines & context memory",
    time: "recente",
    url: "https://github.com/quezinhacosta/JarvisIA",
    sha: "8a4f21b",
  },
  {
    id: "f2",
    repo: "quezinhacosta/algoritmo-analisador-palavras",
    message: "feat(deritiva): lexical difficulty classification with spaCy & Pandas",
    time: "recente",
    url: "https://github.com/quezinhacosta/algoritmo-analisador-palavras",
    sha: "c3d9021",
  },
  {
    id: "f3",
    repo: "quezinhacosta/repositorio-muito-bom",
    message: "feat(portfolio): add light/dark mode and live GitHub integration",
    time: "recente",
    url: "https://github.com/quezinhacosta/repositorio-muito-bom",
    sha: "main",
  },
  {
    id: "f4",
    repo: "quezinhacosta/padawan-projeto",
    message: "chore: modularize full-stack API controllers & database models",
    time: "recente",
    url: "https://github.com/quezinhacosta/padawan-projeto",
    sha: "90b1fa8",
  },
];

function formatRelativeOrDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "recente";
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function GitHubActivity() {
  const [commits, setCommits] = useState<CommitEvent[]>([]);
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const fetchGithubData = async () => {
    setLoading(true);
    try {
      const headers = { Accept: "application/vnd.github.v3+json" };
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=4`, { headers }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=30`, { headers }),
      ]);

      let liveSuccess = false;

      if (userRes.ok) {
        const userData: GitHubProfile = await userRes.json();
        setProfile(userData);
        liveSuccess = true;
      }

      let latestRepos: GitHubRepo[] = [];
      if (reposRes.ok) {
        const reposData: GitHubRepo[] = await reposRes.json();
        latestRepos = reposData.filter((r) => !r.name.startsWith("."));
        setRepos(latestRepos.slice(0, 3));
        liveSuccess = true;
      }

      let mappedEvents: CommitEvent[] = [];
      if (eventsRes.ok) {
        const eventsData = await eventsRes.json();
        if (Array.isArray(eventsData)) {
          mappedEvents = eventsData
            .filter((ev: any) =>
              ["PushEvent", "CreateEvent", "PullRequestEvent"].includes(ev.type)
            )
            .slice(0, 5)
            .map((ev: any, idx: number): CommitEvent => {
              const time = formatRelativeOrDate(ev.created_at);
              const repoName = ev.repo?.name || `${GITHUB_USERNAME}/repositorio`;

              if (ev.type === "PushEvent") {
                const payloadCommits = ev.payload?.commits;
                if (Array.isArray(payloadCommits) && payloadCommits.length > 0) {
                  const lastCommit = payloadCommits[payloadCommits.length - 1];
                  return {
                    id: ev.id || String(idx),
                    repo: repoName,
                    message: lastCommit.message.split("\n")[0],
                    time,
                    url: `https://github.com/${repoName}/commit/${lastCommit.sha}`,
                    sha: String(lastCommit.sha).substring(0, 7),
                  };
                }
                const headSha = ev.payload?.head || "main";
                return {
                  id: ev.id || String(idx),
                  repo: repoName,
                  message: `Push para ${String(ev.payload?.ref || "refs/heads/main").replace("refs/heads/", "")}`,
                  time,
                  url: `https://github.com/${repoName}/commit/${headSha}`,
                  sha: String(headSha).substring(0, 7),
                };
              }

              if (ev.type === "PullRequestEvent") {
                const pr = ev.payload?.pull_request;
                return {
                  id: ev.id || String(idx),
                  repo: repoName,
                  message: `PR #${ev.payload?.number || ""}: ${pr?.title || "Pull Request"}`,
                  time,
                  url: pr?.html_url || `https://github.com/${repoName}`,
                  sha: "PR",
                };
              }

              return {
                id: ev.id || String(idx),
                repo: repoName,
                message: `Criou ${ev.payload?.ref_type || "repositório"} ${ev.payload?.ref || ""}`.trim(),
                time,
                url: `https://github.com/${repoName}`,
                sha: "new",
              };
            });
        }
        liveSuccess = true;
      }

      if (mappedEvents.length > 0) {
        setCommits(mappedEvents);
      } else if (latestRepos.length > 0) {
        // Fallback to recently pushed repositories if public events feed is empty
        setCommits(
          latestRepos.slice(0, 4).map((repo) => ({
            id: String(repo.id),
            repo: repo.full_name,
            message: repo.description || `Atualização recente em ${repo.name}`,
            time: formatRelativeOrDate(repo.pushed_at),
            url: repo.html_url,
            sha: repo.language || "repo",
          }))
        );
      } else {
        setCommits(FALLBACK_COMMITS);
      }

      setIsLive(liveSuccess);
    } catch {
      setCommits(FALLBACK_COMMITS);
      setIsLive(false);
    } finally {
      setLoading(false);
      setLastUpdated(
        new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
      );
    }
  };

  useEffect(() => {
    fetchGithubData();
  }, []);

  return (
    <section id="github" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60 text-xs font-mono font-medium mb-3">
            <Terminal className="w-3.5 h-3.5" />
            LIVE TELEMETRY
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Live GitHub &amp; Latest Commits
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-xl">
            Sincronização em tempo real via GitHub REST API. Transparência contínua de desenvolvimento e pesquisa.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchGithubData}
            disabled={loading}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-500 text-xs font-medium transition-all shadow-sm active:scale-95"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-blue-600 dark:text-blue-400" : ""}`} />
            <span>Atualizar</span>
          </button>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs font-medium transition-colors shadow-sm"
          >
            <span>Ver perfil no GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Terminal Live Feed */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-5 shadow-xl text-slate-200 font-mono text-xs overflow-hidden h-full flex flex-col justify-between">
            <div>
              {/* Terminal Topbar */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-slate-400 text-[11px]">
                    {GITHUB_USERNAME}@github:~ git log --oneline --graph
                  </span>
                </div>
                <span
                  className={`flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full border ${
                    isLive
                      ? "text-emerald-400 bg-emerald-950/60 border-emerald-800"
                      : "text-amber-300 bg-amber-950/60 border-amber-800"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                      isLive ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                  {isLive ? "LIVE STREAM" : "OFFLINE CACHE"}
                </span>
              </div>

              {/* Commits List */}
              <div className="space-y-3.5 min-h-[220px]">
                {loading && commits.length === 0 ? (
                  <div className="flex items-center justify-center py-12 text-slate-400">
                    <RefreshCw className="w-5 h-5 animate-spin mr-2 text-blue-400" />
                    <span>Consultando eventos da API do GitHub...</span>
                  </div>
                ) : (
                  commits.map((commit, idx) => (
                    <motion.div
                      key={commit.id || idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-900 transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex items-start gap-3">
                        <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 mt-0.5 sm:mt-0">
                          <GitCommit className="w-4 h-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-slate-100 group-hover:text-blue-300 transition-colors">
                              {commit.repo}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-pink-400 border border-slate-700">
                              {commit.sha}
                            </span>
                          </div>
                          <p className="text-slate-300 text-[11px] mt-1 line-clamp-1 font-sans">
                            {commit.message}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 text-[11px] text-slate-400 pl-9 sm:pl-0 shrink-0">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          {commit.time}
                        </span>
                        <a
                          href={commit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-blue-400 p-1"
                          title="Ver no GitHub"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
              <span>
                Status: {isLive ? "200 OK (API GitHub)" : "Fallback local"} • Sincronizado às {lastUpdated || "agora"}
              </span>
              <span className="text-pink-400 font-mono">Branch: main</span>
            </div>
          </div>
        </div>

        {/* GitHub Metrics & Focus Card */}
        <div className="space-y-4 flex flex-col justify-between">
          <TiltCard glowColor="blue" className="p-5 flex-1">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase">
                {repos.length > 0 ? "Repositórios Recentes" : "Repositórios & Foco"}
              </span>
              <GitBranch className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>

            {repos.length > 0 ? (
              <div className="space-y-3">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/70 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between gap-2">
                      <span className="truncate">{repo.name}</span>
                      {repo.language && (
                        <span className="text-blue-600 dark:text-blue-400 font-mono text-[10px] shrink-0">
                          {repo.language}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {repo.description || "Repositório no GitHub"}
                    </p>
                  </a>
                ))}
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/70">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                    <span>IA, RAG, OCR &amp; ML</span>
                    <span className="text-blue-600 dark:text-blue-400 font-mono">Python</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    LangGraph, PaddleOCR, k-means, classificação lexical (Deritiva) e pipelines de LLMs.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/70">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                    <span>Full-Stack Web &amp; APIs</span>
                    <span className="text-pink-600 dark:text-pink-400 font-mono">TS / React / Angular</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    FastAPI, Node.js, Next.js, Clean Architecture, SOLID e containerização com Docker.
                  </p>
                </div>
              </div>
            )}
          </TiltCard>

          <TiltCard glowColor="pink" className="p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {profile?.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatar_url}
                    alt={profile.name || "Quezia Costa"}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shadow-md shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-pink-500/20 font-bold shrink-0">
                    QC
                  </div>
                )}
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm truncate">
                    {profile?.name || "Quezia Costa"}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    github.com/{GITHUB_USERNAME}
                  </p>
                </div>
              </div>

              {profile && (
                <div className="flex items-center gap-3 text-[11px] text-slate-600 dark:text-slate-300 shrink-0">
                  <span className="flex items-center gap-1" title="Repositórios públicos">
                    <BookMarked className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    {profile.public_repos}
                  </span>
                  <span className="flex items-center gap-1" title="Seguidores">
                    <Users className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
                    {profile.followers}
                  </span>
                </div>
              )}
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
