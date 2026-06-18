"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Code2 } from "lucide-react"

export default function Header() {
  // Estado para controlar a visibilidade do menu suspenso em dispositivos móveis
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="relative w-full bg-white border-b border-slate-100 z-50">
      {/* Container Principal */}
      <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Bloco de Logotipo e Título */}
        <div className="flex items-center gap-3">
          {/* Logo do SENAI */}
          <div className="flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-red-600 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93s3.05-7.44 7-7.93v2.06c-2.83.48-5 2.94-5 5.87s2.17 5.39 5 5.87v2.06zm2-2.06c2.83-.48 5-2.94 5-5.87s-2.17-5.39-5-5.87V4.07c3.95.49 7 3.85 7 7.93s-3.05 7.44-7 7.93v-2.06z"/>
            </svg>
            <span className="text-lg font-black text-red-600 tracking-tighter">SENAI</span>
          </div>

          {/* Divisor vertical */}
          <div className="h-6 w-[1px] bg-slate-200"></div>

          {/* Logo de Desenvolvimento de Sistemas */}
          <div className="flex items-center gap-1.5">
            <div className="p-1 bg-blue-50 text-blue-600 rounded">
              <Code2 className="h-4 w-4" />
            </div>
            <span className="text-xs font-bold text-slate-700 hidden sm:inline tracking-tight">
              Desenvolvimento de Sistemas
            </span>
            <span className="text-xs font-bold text-slate-700 sm:hidden tracking-tight">
              DS
            </span>
          </div>
        </div>

        {/* Menu de Navegação Desktop */}
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Início
          </Link>
          <Link href="/contato" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Contato
          </Link>
        </nav>

        {/* Botão de Menu Sanduíche */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-blue-600 transition-colors focus:outline-none"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

      </div>

      {/* Menu de Navegação Mobile */}
      {isOpen && (
        <nav className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-100 shadow-md px-6 py-4 flex flex-col space-y-4 z-40">
          <Link 
            href="/" 
            onClick={() => setIsOpen(false)}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Início
          </Link>
          <Link 
            href="/contato" 
            onClick={() => setIsOpen(false)}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Contato
          </Link>
        </nav>
      )}
    </header>
  )
}
