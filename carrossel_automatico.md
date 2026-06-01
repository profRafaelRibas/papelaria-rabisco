# 🚀 Tutorial Notion: Como Criar um Carrossel Automático (Autoplay) no Next.js com Shadcn/UI

Olá, pessoal! 👋 Prontos para dar um upgrade no nosso projeto e deixar a nossa interface muito mais dinâmica e profissional?

Hoje vamos aprender a transformar o nosso carrossel estático em um **carrossel automático (com autoplay)**. Faremos isso de forma super elegante usando o **Embla Carousel** (a biblioteca fantástica que roda por baixo dos panos no componente de carrossel do Shadcn/UI).

Além de fazer os slides passarem sozinhos, vamos adicionar um toque especial de **experiência do usuário (UX)** e **acessibilidade**: o carrossel vai pausar automaticamente quando o usuário passar o mouse por cima (permitindo ler a oferta ou clicar no banner com tranquilidade) e voltará a rodar assim que o mouse sair!

Vamos ao passo a passo! 💻

---

## 🛠️ Passo 1: Instalar o plugin de Autoplay

O Embla Carousel funciona através de plugins opcionais. Para adicionar o recurso de transição automática, precisamos instalar o plugin oficial de autoplay.

Execute o comando abaixo no terminal do seu projeto:

```bash
npm install embla-carousel-autoplay
```
*(Se o seu projeto estiver utilizando **yarn** ou **pnpm**, use `yarn add embla-carousel-autoplay` ou `pnpm add embla-carousel-autoplay`)*

---

## 📝 Passo 2: Atualizar o Componente do Carrossel

Abra o arquivo onde está o seu componente de Carrossel (por exemplo: `src/components/Carrossel.tsx`) e faça as seguintes alterações:

### 1. Importar o React e o plugin `Autoplay`
No topo do arquivo, adicione as importações do `React` (necessário para usarmos referências) e do plugin `Autoplay`:

```tsx
import React from "react"
import Autoplay from "embla-carousel-autoplay"
```

### 2. Configurar o plugin com `useRef`
Dentro da função do seu componente, logo no início, vamos declarar e configurar o plugin de Autoplay dentro de um `useRef`. 

> **💡 Dica de Ouro do React:** Usamos o `useRef` para armazenar a instância do plugin. Isso garante que o temporizador do carrossel não seja reiniciado ou recriado toda vez que o componente renderizar, evitando travamentos e comportamentos estranhos!

```tsx
export default function Carrossel() {
  // Criamos a referência do plugin configurado para rodar a cada 3 segundos (3000ms)
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    // ... seu JSX
  )
}
```

### 3. Aplicar o plugin e os eventos no componente `<Carousel>`
Agora, passe o plugin para a propriedade `plugins` do componente `<Carousel>`. Também configuramos as funções para pausar e retomar o carrossel quando o mouse interagir com o banner.

> **⚠️ Atenção com o TypeScript:** Para evitar erros de tipagem entre os eventos de mouse do React e as configurações do plugin, chamamos as funções `.stop()` e `.reset()` dentro de funções de seta (**arrow functions**), como no exemplo abaixo:

```tsx
<Carousel 
  plugins={[plugin.current]}
  className="w-full relative"
  onMouseEnter={() => plugin.current.stop()}
  onMouseLeave={() => plugin.current.reset()}
>
```

---

## 🖼️ Importante: Caminho e Extensão das Imagens no Next.js!

Para que as imagens do seu carrossel carreguem perfeitamente sem dar erro 404 (imagem quebrada), lembre-se sempre de duas regras fundamentais do Next.js:

1. **Caminhos Absolutos a partir da pasta `public`**: A pasta `public` funciona como a raiz do seu servidor de arquivos estáticos. Portanto, o caminho deve iniciar diretamente com `/` (ex: `/carrossel/1.png`), e nunca com ponto relativo `./`.
2. **Atenção total às extensões reais**: Verifique na sua pasta de arquivos se as imagens são de fato `.png` ou `.jpg`. O Next.js diferencia letras maiúsculas/minúsculas e formatos, então uma imagem salva como `1.png` não carregará se no código estiver escrita como `1.jpg`.

---

## 🖥️ Código Completo Pronto para Uso

Aqui está o código final do arquivo estruturado, limpo e sem erros de TypeScript, prontinho para você comparar ou usar no seu projeto:

```tsx
"use client"

import Image from "next/image"
import React from "react"
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

// Caminhos absolutos apontando para public/carrossel/
const carrosselImagens = [
    { src: "/carrossel/1.png", alt: "Oferta com cupom" },
    { src: "/carrossel/2.png", alt: "Dia dos namorados" },
    { src: "/carrossel/3.png", alt: "Volta às aulas" },
]

export default function Carrossel() {
  // 1. Criamos a referência do plugin de Autoplay configurado para 3 segundos
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    <section className="w-full flex justify-center">
        {/* 2. Passamos o plugin e configuramos os eventos de interação com o mouse de forma segura */}
        <Carousel 
          plugins={[plugin.current]}
          className="w-full relative"
          onMouseEnter={() => plugin.current.stop()}
          onMouseLeave={() => plugin.current.reset()}
        >
            <CarouselContent>
                {carrosselImagens.map((imagem, index) => (
                    <CarouselItem key={index}>
                        <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden">
                            <Image
                              src={imagem.src}
                              alt={imagem.alt}
                              fill
                              className="object-cover"
                              priority={index === 0}
                            />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-slate-800 border-slate-200"/>
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-slate-800 border-slate-200"/>
        </Carousel>
    </section>
  )
}
```

---

## 🧐 Entendendo cada detalhe técnico 🧠

Para fixar o aprendizado e mandar muito bem em apresentações ou provas:

1. **`plugins={[plugin.current]}`**: O componente do Shadcn/UI é super moderno e aceita uma lista de plugins do Embla. Aqui injetamos nossa referência de autoplay ativa.
2. **`delay: 3000`**: Tempo de transição de cada slide em milissegundos (3000ms = 3 segundos).
3. **`stopOnInteraction: true`**: Se o usuário clicar manualmente nos botões de passar slide, o autoplay pausa de forma inteligente para não ficar "brigando" com o clique da pessoa.
4. **`() => plugin.current.stop()`**: Executado no `onMouseEnter` (quando o mouse passa por cima), pausando a contagem de tempo.
5. **`() => plugin.current.reset()`**: Executado no `onMouseLeave` (quando o mouse sai de cima do carrossel), reiniciando o timer do autoplay para voltar a rodar suavemente.

---

🔥 **Parabéns!** O seu carrossel agora é inteligente, automático, acessível e totalmente livre de erros. Teste no navegador e sinta o orgulho de ver esse comportamento rodando perfeitamente! ✨
