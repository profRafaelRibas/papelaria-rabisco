# 📦 Tutorial: Implementação de Cabeçalho Responsivo (Menu Sanduíche) no Next.js

Neste tutorial, você aprenderá a transformar o cabeçalho (`Header`) do seu projeto em um elemento responsivo. 

Para proporcionar uma boa experiência de uso tanto em celulares quanto em telas amplas, implementaremos um padrão clássico de usabilidade:
* **Visualização Desktop**: Menu de links horizontais alinhado no lado direito.
* **Visualização Mobile**: Os links são ocultados e dão lugar a um **Menu Sanduíche** interativo (botão hambúrguer). O clique neste botão abre de forma suspensa um menu vertical de links abaixo do cabeçalho.

---

## 🛠️ Passo 1: Analisando o Papel da Responsividade no CSS (Tailwind)

Para alterar o comportamento do layout de acordo com a largura da tela do dispositivo, utilizaremos os **breakpoints** do Tailwind CSS:

* **`hidden`**: Oculta o elemento em telas de celular por padrão.
* **`md:flex`**: A partir de telas médias (tablets e computadores), redefine o elemento para ficar visível com comportamento Flexbox.
* **`md:hidden`**: Torna um elemento invisível assim que a tela atinge a largura de desktops, ocultando botões desnecessários na visualização maior.

---

## 📁 Passo 2: Implementando o Cabeçalho Dinâmico e Responsivo

Como o cabeçalho precisará lidar com a interação de abertura e fechamento do menu no navegador, ele precisa ser um **Client Component** (exibido e gerenciado no navegador).

1. Abra o arquivo **`src/components/Header.tsx`**.
2. Substitua o conteúdo original pelo código abaixo, estruturado de forma responsiva com gerenciamento de estado (`useState`) e suporte a ícones do `lucide-react`:

```tsx
"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"

export default function Header() {
  // Estado para controlar a abertura e fechamento do menu suspenso no celular
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <header className="relative w-full bg-white border-b border-slate-200 z-50">
      {/* Container de Alinhamento Centralizado com preenchimento lateral responsivo */}
      <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-36 flex items-center justify-between">
        
        {/* Bloco de Logotipo e Título */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo/logo.png"
            alt="Logo da empresa"
            width={50}
            height={50}
            className="h-8 w-auto object-contain"
          />
          <h1 className="text-lg font-bold text-blue-600">
            Papelaria Rabisco
          </h1>
        </div>

        {/* Menu de Navegação Desktop (Escondido no celular, visível a partir de telas 'md') */}
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Home
          </Link>
          <Link href="/produtos" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Produtos
          </Link>
          <Link href="/contato" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Contato
          </Link>
        </nav>

        {/* Botão de Menu Sanduíche (Visível apenas em telas menores que 'md') */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-blue-600 transition-colors focus:outline-none"
          aria-label={isOpen ? "Fechar Menu" : "Abrir Menu"}
        >
          {/* Altera o ícone dinamicamente com base no estado 'isOpen' */}
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

      </div>

      {/* Menu de Navegação Mobile (Exibido de forma suspensa quando isOpen for verdadeiro) */}
      {isOpen && (
        <nav className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 shadow-lg px-6 py-4 flex flex-col space-y-4 z-40">
          <Link 
            href="/" 
            onClick={() => setIsOpen(false)} // Fecha o menu ao clicar no link
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Home
          </Link>
          <Link 
            href="/produtos" 
            onClick={() => setIsOpen(false)}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
          >
            Produtos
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
```

---

## 🧐 Entendendo as Alterações Técnicas Efetuadas 🧠

1. **`"use client"`**: Diretiva necessária na primeira linha do arquivo para informar ao Next.js que este componente utilizará hooks de estado (`useState`) e eventos de clique do lado do cliente.
2. **Padding Responsivo (`px-4 sm:px-6 lg:px-36`)**: Substituímos o espaçamento lateral fixado em `px-36` por valores fluidos. Em telas de celulares o padding é de apenas 16px (`px-4`), subindo gradativamente até atingir o padding original em monitores amplos. Isso evita o estrangulamento do conteúdo em telas compactas.
3. **Gerenciamento de Estado (`isOpen`)**: Declaramos um estado booleano iniciado como `false`. O clique no botão inverte este valor (`!isOpen`), abrindo ou fechando a navegação de forma reativa.
4. **`relative` no Header e `absolute` no Menu Mobile**: O cabeçalho usa a classe `relative` para servir de âncora posicional. Quando o menu mobile abre, ele utiliza `absolute top-16` para flutuar perfeitamente sobreposto ao conteúdo principal da página, sem empurrar os elementos da tela para baixo.

---

## 📝 Exercícios de Aprimoramento

Para exercitar suas habilidades de front-end, realize os seguintes desafios práticos em seu código:

1. **Efeito de Transição Suave**:
   Pesquise e implemente classes de animação de transição do Tailwind (como `transition-all duration-300 ease-in-out` ou estilos de opacidade) para suavizar o surgimento do menu suspenso no celular.
2. **Indicação Visual de Link Ativo**:
   Utilize hooks de roteamento do Next.js (como `usePathname` de `next/navigation`) para comparar a rota ativa e colorir o link correspondente com uma cor diferente (ex: azul), destacando a página atual visitada pelo usuário no menu.

---

Você desenvolveu um cabeçalho moderno, flexível e totalmente responsivo utilizando breakpoints do Tailwind CSS e manipulação de estado reativo em React! 💻
