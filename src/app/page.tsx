"use client"

import { useState } from "react"
import { Search, SlidersHorizontal, ArrowUpDown, X, FolderGit, Layout, Globe, Users } from "lucide-react"
import alunos from "../../alunos.json"
import CardAluno, { getProjectCategory, getProjectName } from "@/components/CardAluno"

export default function Home() {
  const [busca, setBusca] = useState("")
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos")
  const [ordenacao, setOrdenacao] = useState("id")

  // Categorias disponíveis para filtro
  const categorias = [
    "Todos",
    "Alimentação",
    "Moda e beleza",
    "Tecnologia e games",
    "Saúde e esportes",
    "Serviços e casa",
    "Livros e cultura",
    "Geral"
  ]

  // Filtragem dos alunos
  const alunosFiltrados = alunos.filter((aluno) => {
    const nomeProjeto = getProjectName(aluno).toLowerCase()
    const nomeAluno = aluno.aluno.toLowerCase()
    const categoria = getProjectCategory(aluno).name
    const termoBusca = busca.toLowerCase()

    const bateBusca = nomeAluno.includes(termoBusca) || nomeProjeto.includes(termoBusca)
    const bateCategoria = categoriaAtiva === "Todos" || categoria === categoriaAtiva

    return bateBusca && bateCategoria
  })

  // Ordenação dos alunos
  const alunosOrdenados = [...alunosFiltrados].sort((a, b) => {
    if (ordenacao === "nome-asc") {
      return a.aluno.localeCompare(b.aluno)
    }
    if (ordenacao === "nome-desc") {
      return b.aluno.localeCompare(a.aluno)
    }
    return parseInt(a.id) - parseInt(b.id)
  })

  // Estatísticas rápidas
  const totalAlunos = alunos.length
  const totalPublicados = alunos.filter(a => !!a.deploy).length
  const totalRepositorios = alunos.filter(a => !!a.repositorio).length

  // Função para contar a quantidade de projetos pertencentes a cada categoria
  const obterQuantidadePorCategoria = (categoria: string) => {
    if (categoria === "Todos") {
      return alunos.length
    }
    return alunos.filter((aluno) => getProjectCategory(aluno).name === categoria).length
  }

  return (
    <div className="w-full min-h-screen bg-slate-50/50 pb-16">
      {/* Seção Hero de Introdução */}
      <div className="bg-white border-b border-slate-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-red-50 text-red-600 rounded-full border border-red-100">
              Curso Técnico
            </span>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
              Portfólio de projetos - Frontend
            </h1>
            <p className="text-slate-500 mt-4 text-base leading-relaxed">
              Este espaço apresenta as interfaces de e-commerce e sites institucionais desenvolvidos
              de forma autônoma pelos estudantes do curso técnico em Desenvolvimento de Sistemas do SENAI.
              Os projetos utilizam o framework Next.js e incorporam conceitos estruturais de componentização,
              estilização responsiva com CSS, acessibilidade por meio de atributos ARIA,
              gerenciamento de estados com React, TypeScript e manipulação dinâmica de dados.
            </p>
          </div>

          {/* Cards de Estatísticas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Estudantes</p>
                <p className="text-lg font-bold text-slate-800">{totalAlunos}</p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Sites ativos</p>
                <p className="text-lg font-bold text-slate-800">{totalPublicados}</p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
                <FolderGit className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Repositórios</p>
                <p className="text-lg font-bold text-slate-800">{totalRepositorios}</p>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
              <div className="p-2.5 bg-purple-50 text-purple-600 rounded-lg">
                <Layout className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Resultados</p>
                <p className="text-lg font-bold text-slate-800">{alunosOrdenados.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Área de Filtros e Busca */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-5">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Campo de Busca */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Pesquisar por aluno ou projeto..."
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all text-slate-700 placeholder-slate-400"
              />
              {busca && (
                <button
                  onClick={() => setBusca("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Controle de Ordenação */}
            <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
              <ArrowUpDown className="h-4 w-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Ordenar por:</span>
              <select
                value={ordenacao}
                onChange={(e) => setOrdenacao(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all cursor-pointer"
              >
                <option value="id">Ordem de cadastro</option>
                <option value="nome-asc">Nome do aluno (A-Z)</option>
                <option value="nome-desc">Nome do aluno (Z-A)</option>
              </select>
            </div>
          </div>

          {/* Filtros de Categoria */}
          <div className="border-t border-slate-50 pt-4">
            <div className="flex items-center gap-2 mb-3">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Filtrar por categoria</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categorias.map((cat) => {
                const isActive = categoriaAtiva === cat
                const quantidade = obterQuantidadePorCategoria(cat)
                return (
                  <button
                    key={cat}
                    onClick={() => setCategoriaAtiva(cat)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                        : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-600"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold transition-colors ${
                      isActive
                        ? "bg-blue-500 text-white"
                        : "bg-slate-200/80 text-slate-500"
                    }`}>
                      {quantidade}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Grid de Cards dos Alunos */}
        {alunosOrdenados.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {alunosOrdenados.map((aluno) => (
              <CardAluno key={aluno.id} aluno={aluno} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-2xl py-16 px-4 text-center mt-8 max-w-xl mx-auto shadow-sm">
            <div className="inline-flex items-center justify-center p-4 bg-slate-50 rounded-2xl text-slate-400 mb-4 border border-slate-100">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              Nenhum projeto encontrado
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Não encontramos projetos correspondentes aos termos buscados ou filtros ativos. 
              Tente alterar os termos da pesquisa ou selecione outra categoria.
            </p>
            <button
              onClick={() => {
                setBusca("")
                setCategoriaAtiva("Todos")
              }}
              className="mt-5 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-sm cursor-pointer"
            >
              Redefinir filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}