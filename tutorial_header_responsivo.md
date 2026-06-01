# 📦 Tutorial: Implementação de Cabeçalho e Rodapé Responsivos no Next.js

Neste tutorial, você aprenderá a transformar os elementos estruturais globais do seu projeto (o cabeçalho e o rodapé) em elementos totalmente responsivos utilizando Tailwind CSS e TypeScript.

Para proporcionar uma boa experiência de uso em qualquer tamanho de tela, implementaremos os seguintes comportamentos:
1. **Cabeçalho (`Header`)**: Em computadores, exibirá o menu tradicional com links horizontais. Em celulares, esses links serão ocultados e darão lugar a um **Menu Sanduíche** interativo (botão hambúrguer), que abrirá um menu vertical suspenso ao ser clicado.
2. **Rodapé (`Footer`)**: Em telas grandes, exibirá as informações de direitos autorais e créditos distribuídas de forma alinhada nas extremidades. Em dispositivos móveis, esses textos serão empilhados verticalmente e centralizados de forma elegante, evitando sobreposições de layout.

---

## 🛠️ Passo 1: O Papel dos Breakpoints na Responsividade (Tailwind CSS)

Para adaptar o comportamento visual com base na largura da tela do usuário, utilizaremos a técnica de breakpoints do Tailwind CSS:

* **`hidden` / `flex`**: Oculta ou exibe elementos de forma flexível por padrão em dispositivos móveis.
* **`md:flex`**: Aplica o comportamento Flexbox somente a partir de telas médias (como tablets e notebooks).
* **`md:hidden`**: Oculta elementos adicionais (como botões de controle de menu) a partir de telas desktop.
* **`flex-col md:flex-row`**: Altera a orientação dos elementos. Ficam empilhados verticalmente no celular e organizados horizontalmente em telas amplas.

---

## 📁 Passo 2: Implementando o Cabeçalho Dinâmico (`Header.tsx`)

Como o cabeçalho precisará lidar com a interação de abertura e fechamento do menu no navegador, ele precisa ser um **Client Component**.

1. Abra o arquivo **`src/components/Header.tsx`**.
2. Substitua o conteúdo original pelo código abaixo:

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

## 📁 Passo 3: Implementando o Rodapé Responsivo (`Footer.tsx`)

Originalmente, o rodapé utilizava um espaçamento fixado que quebrava a renderização e desalinhava os textos em telas estreitas. Vamos ajustá-lo para se adaptar dinamicamente.

1. Abra o arquivo **`src/components/Footer.tsx`**.
2. Substitua o conteúdo pelo código responsivo abaixo:

```tsx
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-slate-200 py-8 px-4 sm:px-6 lg:px-36">
      {/* Container Principal com alinhamento responsivo:
          Empilhado verticalmente no celular e alinhado horizontalmente em telas amplas 
      */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 text-center md:text-left">
        <p>&copy; {currentYear} Papelaria Rabisco. Todos os direitos reservados.</p>
        <p className="text-slate-300">Feito com carinho para você.</p>
      </div>
    </footer>
  );
}
```

---

## 🧐 Entendendo as Alterações Técnicas Efetuadas 🧠

### 1. No Cabeçalho (`Header.tsx`):
* **`"use client"`**: Diretiva que informa ao Next.js que este componente utilizará hooks de estado (`useState`) e eventos de clique do navegador do cliente.
* **Padding Responsivo (`px-4 sm:px-6 lg:px-36`)**: Substituímos o espaçamento lateral fixado em `px-36` por valores fluidos. Evita o estrangulamento do conteúdo em telas compactas.
* **Gerenciamento de Estado (`isOpen`)**: O clique no botão inverte a variável booleana (`!isOpen`), abrindo ou fechando a navegação.
* **`relative` e `absolute`**: O cabeçalho usa a classe `relative` para servir de âncora posicional. Quando o menu mobile abre, ele utiliza `absolute top-16` para flutuar perfeitamente sobreposto ao conteúdo principal da página, sem deformar a grade da tela.

### 2. No Rodapé (`Footer.tsx`):
* **`flex-col md:flex-row`**: No celular, os textos ficam empilhados em coluna para evitar colisão horizontal de textos. Em telas maiores, os textos alinham-se lado a lado.
* **`text-center md:text-left`**: Garante a centralização dos blocos de textos no mobile (proporcionando melhor legibilidade em uma coluna) e alinhamento à esquerda/direita padrão em desktops.
* **`px-4 sm:px-6 lg:px-36`**: Mantém a mesma consistência visual de preenchimento lateral adotada no cabeçalho.

---

## 📝 Exercícios de Aprimoramento

Para exercitar suas habilidades de front-end, realize os seguintes desafios práticos em seu código:

1. **Efeito de Transição Suave**:
   Pesquise e implemente classes de animação de transição do Tailwind (como `transition-all duration-300 ease-in-out` ou estilos de opacidade) para suavizar o surgimento do menu mobile suspenso no cabeçalho.
2. **Indicação Visual de Link Ativo**:
   Utilize hooks de roteamento do Next.js (como `usePathname` de `next/navigation`) para comparar a rota ativa e colorir o link correspondente com uma cor diferente no cabeçalho (ex: azul), destacando a página atual visitada pelo usuário no menu.
3. **Links no Rodapé**:
   Modifique a estrutura interna do `Footer.tsx`. Adicione um bloco de links rápidos (como "Políticas de Privacidade", "Termos de Uso" ou links para redes sociais) organizados de forma responsiva ao lado do texto de direitos autorais.

---

Você desenvolveu um cabeçalho e um rodapé modernos, flexíveis e totalmente responsivos utilizando Tailwind CSS e estado reativo do React! 💻
