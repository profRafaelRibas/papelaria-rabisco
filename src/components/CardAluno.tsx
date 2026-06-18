"use client"

import { useState } from "react"
import { UtensilsCrossed, Sparkles, Cpu, Dumbbell, Wrench, BookOpen, Code2, ExternalLink } from "lucide-react"

interface Aluno {
  id: string;
  aluno: string;
  repositorio: string;
  deploy: string;
}

interface CardAlunoProps {
  aluno: Aluno;
}

export function getProjectCategory(aluno: Aluno) {
  const repo = (aluno.repositorio || "").toLowerCase();
  const dep = (aluno.deploy || "").toLowerCase();

  // Alimentação
  if (
    repo.includes("doce") || dep.includes("doce") || 
    repo.includes("sodie") || dep.includes("sodie") ||
    repo.includes("confeitaria") || dep.includes("confeitaria") ||
    repo.includes("patisserie") || dep.includes("patisserie") ||
    repo.includes("peixaria") || dep.includes("peixaria") ||
    repo.includes("dinho") || dep.includes("dinho") ||
    repo.includes("espeto") || dep.includes("espeto") ||
    repo.includes("gepeto") || dep.includes("gepeto") ||
    repo.includes("frigorifico") || dep.includes("frigorifico") ||
    repo.includes("bah") || dep.includes("bah")
  ) {
    return {
      name: "Alimentação",
      icon: "UtensilsCrossed",
      color: "text-orange-600 bg-orange-50 border-orange-200",
      gradient: "from-amber-400 via-orange-400 to-orange-500",
    };
  }

  // Moda e beleza
  if (
    repo.includes("parfum") || dep.includes("parfum") ||
    repo.includes("pupo") || dep.includes("pupo") ||
    repo.includes("boutique") || dep.includes("boutique") ||
    repo.includes("militech") || dep.includes("militech") ||
    repo.includes("moda") || dep.includes("moda") ||
    repo.includes("cowntry") || dep.includes("cowntry") ||
    repo.includes("dress") || dep.includes("dress") ||
    repo.includes("tenis") || dep.includes("tenis") ||
    repo.includes("francisconi") || dep.includes("francisconi") ||
    repo.includes("lumiere-sora") || dep.includes("lumiere-sora")
  ) {
    return {
      name: "Moda e beleza",
      icon: "Sparkles",
      color: "text-rose-600 bg-rose-50 border-rose-200",
      gradient: "from-pink-400 via-rose-400 to-red-400",
    };
  }

  // Tecnologia e games
  if (
    repo.includes("eletro") || dep.includes("eletro") ||
    repo.includes("apple") || dep.includes("apple") ||
    repo.includes("lootbox") || dep.includes("lootbox") ||
    repo.includes("tech") || dep.includes("tech") ||
    repo.includes("ohmi") || dep.includes("ohmi") ||
    repo.includes("acoustix") || dep.includes("acoustix") ||
    repo.includes("lunari") || dep.includes("lunari")
  ) {
    return {
      name: "Tecnologia e games",
      icon: "Cpu",
      color: "text-blue-600 bg-blue-50 border-blue-200",
      gradient: "from-cyan-400 via-blue-400 to-indigo-500",
    };
  }

  // Saúde e esportes
  if (
    repo.includes("suplementos") || dep.includes("suplementos") ||
    repo.includes("suplementes") || dep.includes("suplementes") ||
    repo.includes("titan") || dep.includes("titan") ||
    repo.includes("farmacia") || dep.includes("farmacia") ||
    repo.includes("pyoi") || dep.includes("pyoi") ||
    repo.includes("soccer") || dep.includes("soccer") ||
    repo.includes("shirts") || dep.includes("shirts")
  ) {
    return {
      name: "Saúde e esportes",
      icon: "Dumbbell",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      gradient: "from-teal-400 via-emerald-400 to-emerald-500",
    };
  }

  // Serviços e casa
  if (
    repo.includes("construcao") || dep.includes("construcao") ||
    repo.includes("joao") || dep.includes("joao") ||
    repo.includes("petshop") || dep.includes("petshop") ||
    repo.includes("livia") || dep.includes("livia") ||
    repo.includes("bazar") || dep.includes("bazar") ||
    repo.includes("baltazar") || dep.includes("baltazar") ||
    repo.includes("plushie") || dep.includes("plushie") ||
    repo.includes("petit") || dep.includes("petit") ||
    repo.includes("flor") || dep.includes("flor") ||
    repo.includes("bella-flor") || dep.includes("bella-flor") ||
    repo.includes("abel") || dep.includes("abel") ||
    repo.includes("amigos") || dep.includes("amigos")
  ) {
    return {
      name: "Serviços e casa",
      icon: "Wrench",
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
      gradient: "from-indigo-400 via-violet-400 to-fuchsia-500",
    };
  }

  // Livros e cultura
  if (
    repo.includes("book") || dep.includes("book") ||
    repo.includes("garden") || dep.includes("garden") ||
    repo.includes("library") || dep.includes("library") ||
    repo.includes("remembrance") || dep.includes("remembrance")
  ) {
    return {
      name: "Livros e cultura",
      icon: "BookOpen",
      color: "text-purple-600 bg-purple-50 border-purple-200",
      gradient: "from-fuchsia-400 via-purple-400 to-violet-500",
    };
  }

  // Padrão Geral
  return {
    name: "Geral",
    icon: "Code2",
    color: "text-slate-600 bg-slate-50 border-slate-200",
    gradient: "from-slate-400 via-slate-500 to-slate-600",
  };
}

export function getIconComponent(iconName: string) {
  switch (iconName) {
    case "UtensilsCrossed": return UtensilsCrossed;
    case "Sparkles": return Sparkles;
    case "Cpu": return Cpu;
    case "Dumbbell": return Dumbbell;
    case "Wrench": return Wrench;
    case "BookOpen": return BookOpen;
    default: return Code2;
  }
}

export function getProjectName(aluno: Aluno) {
  let rawName = "";
  if (aluno.repositorio) {
    const cleanRepo = aluno.repositorio.split("?")[0];
    const parts = cleanRepo.split("/");
    const lastPart = parts[parts.length - 1];
    rawName = lastPart.replace(".git", "");
  } else if (aluno.deploy) {
    const cleanDeploy = aluno.deploy.split("?")[0];
    const hostname = cleanDeploy.replace("https://", "").replace("http://", "").split("/")[0];
    rawName = hostname.split(".")[0];
  }

  if (!rawName) {
    return "Projeto frontend";
  }

  return rawName
    .replace(/[-_]/g, " ")
    .split(" ")
    .map(word => {
      if (word.length <= 2 && ["de", "do", "da", "em", "e"].includes(word.toLowerCase())) {
        return word.toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export default function CardAluno({ aluno }: CardAlunoProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const category = getProjectCategory(aluno);
  const IconComponent = getIconComponent(category.icon);
  const projectName = getProjectName(aluno);

  const hasRepo = !!aluno.repositorio;
  const hasDeploy = !!aluno.deploy;

  // Corrige possíveis erros de digitação na URL do repositório (ex: hhttps://)
  const repoUrl = aluno.repositorio ? aluno.repositorio.replace(/^hhttp/, "http") : "";

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden">
      {/* Capa com imagem do site (screenshot) ou gradiente de fallback */}
      <div className={`h-36 w-full bg-gradient-to-br ${category.gradient} flex items-center justify-center relative overflow-hidden border-b border-slate-100`}>
        {/* Elemento de fundo geométrico sutil (visível se não houver imagem ou no fallback) */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        {/* Ícone flutuante no centro (visível no fallback) */}
        {(!hasDeploy || imageError) && (
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 transition-transform duration-500 group-hover:scale-110">
            <IconComponent className="h-8 w-8 text-white" />
          </div>
        )}

        {/* Captura de tela real do site (screenshot) com carregamento suave usando Eleventy Screenshot Service */}
        {hasDeploy && !imageError && (
          <>
            {/* Indicador de carregamento em esqueleto por trás */}
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse">
                <IconComponent className="h-6 w-6 text-slate-400 animate-bounce" />
              </div>
            )}
            <img
              src={`https://v1.screenshot.11ty.dev/${encodeURIComponent(aluno.deploy)}/medium/`}
              alt={`Captura de tela do projeto de ${aluno.aluno}`}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              loading="lazy"
            />
          </>
        )}
      </div>

      {/* Conteúdo do Card */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          {/* Badge de categoria */}
          <div className="flex justify-between items-center mb-3">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${category.color}`}>
              {category.name}
            </span>
            <span className="text-[10px] font-semibold text-slate-400">
              ID: {aluno.id}
            </span>
          </div>

          {/* Nome do projeto */}
          <h3 className="text-lg font-bold text-slate-800 tracking-tight line-clamp-1 group-hover:text-blue-600 transition-colors">
            {projectName}
          </h3>

          {/* Nome do Aluno */}
          <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
            <span>Aluno: {aluno.aluno}</span>
          </p>
        </div>

        {/* Links de Ações */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-slate-50">
          {hasRepo ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors border border-slate-200/50"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>Código</span>
            </a>
          ) : (
            <div className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 text-slate-300 text-xs font-semibold rounded-lg border border-slate-100 cursor-not-allowed">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>Privado</span>
            </div>
          )}

          {hasDeploy ? (
            <a
              href={aluno.deploy}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm hover:shadow transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Visualizar</span>
            </a>
          ) : (
            <div className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 text-slate-300 text-xs font-semibold rounded-lg border border-slate-100 cursor-not-allowed">
              <ExternalLink className="h-4 w-4" />
              <span>Indisponível</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
