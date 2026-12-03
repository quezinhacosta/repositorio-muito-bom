import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import InteractiveMeshBackground from "@/components/InteractiveMeshBackground";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Quezia Costa | Desenvolvedora Full-Stack & Engenharia de IA",
  description:
    "Portfólio de Quezia Beatriz da Silva Costa — Desenvolvedora Full-Stack Júnior, Estagiária no Centro de Inteligência Artificial da UNICAP e Pesquisadora PIBIC.",
  keywords: [
    "Quezia Costa",
    "Quezia Beatriz da Silva Costa",
    "Desenvolvedora Full-Stack",
    "Inteligência Artificial",
    "Machine Learning",
    "LangGraph",
    "RAG",
    "K-Means",
    "PIBIC",
    "UNICAP",
    "Next.js",
    "Angular",
    "Python",
    "FastAPI",
  ],
  authors: [{ name: "Quezia Beatriz da Silva Costa" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className="h-full antialiased font-sans"
    >
      <body className="min-h-full flex flex-col relative selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900/50 dark:selection:text-blue-100 bg-[#F8F9FA] dark:bg-[#090D16] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <ThemeProvider>
          <SmoothScroll>
            <InteractiveMeshBackground />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
