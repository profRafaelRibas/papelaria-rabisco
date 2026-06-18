"use client"

import Link from "next/link"
import Image from "next/image"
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
          {/* Logo oficial do SENAI */}
          <div className="flex items-center">
            <Image
              src="/logo/senai.png"
              alt="Logo oficial do SENAI"
              width={110}
              height={32}
              className="h-7 w-auto object-contain"
              priority
            />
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
        </nav>
      )}
    </header>
  )
}
