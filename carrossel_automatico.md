# 🚀 Tutorial: Implementação de carrossel automático (autoplay) no Next.js com Shadcn/UI

Neste tutorial, você aprenderá a configurar a reprodução automática (autoplay) no componente de carrossel do seu projeto Next.js. Faremos isso utilizando o plugin oficial do **Embla Carousel** (a biblioteca base que o Shadcn/UI utiliza internamente).

Além da transição automática de slides, implementaremos uma boa prática de usabilidade e acessibilidade: o carrossel pausará temporariamente quando o usuário posicionar o cursor do mouse sobre o banner (permitindo a leitura confortável do conteúdo) e retomará o ciclo de reprodução assim que o cursor for retirado.

---

## 🛠️ Passo 1: Instalar o plugin de autoplay

O Embla Carousel gerencia recursos avançados por meio de plugins opcionais. Para adicionar o autoplay, instale o pacote oficial executando o comando abaixo no terminal da pasta raiz do seu projeto:

```bash
npm install embla-carousel-autoplay
```
*(Se estiver utilizando **yarn** ou **pnpm**, execute `yarn add embla-carousel-autoplay` ou `pnpm add embla-carousel-autoplay`)*

---

## 📝 Passo 2: Configurar o componente do carrossel

Abra o arquivo do seu componente de carrossel (por exemplo: `src/components/Carrossel.tsx`) e siga o roteiro de implementação técnica abaixo:

### 1. Importar o React e o plugin de autoplay
No topo do arquivo, importe o `React` para ter acesso ao hook `useRef` e o plugin `Autoplay`:

```tsx
import React from "react"
import Autoplay from "embla-carousel-autoplay"
```

### 2. Declarar a referência do plugin
Dentro do escopo principal da função do componente, declare a instância do plugin encapsulada em um `useRef`.

> **💡 Nota técnica:** A utilização de `useRef` garante que a instância do plugin de autoplay persista de forma estável entre as renderizações do React. Isso evita que o temporizador (timer) seja reiniciado incorretamente a cada atualização visual do componente.

```tsx
export default function Carrossel() {
  // Configura o autoplay com intervalo de 3 segundos (3000ms)
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    // ... JSX do componente
  )
}
```

### 3. Associar o plugin e os eventos de interação ao componente `<Carousel>`
No retorno JSX, atualize a tag `<Carousel>` injetando o plugin e configurando os tratadores de eventos de mouse para pausar e retomar a rotação automática.

> **⚠️ Ajuste de tipagem no TypeScript:** Para evitar incompatibilidades de tipo entre as assinaturas de evento do React (`MouseEvent`) e os parâmetros esperados pelo plugin, chame os métodos `.stop()` e `.reset()` utilizando funções de seta anônimas (arrow functions).

```tsx
<Carousel 
  plugins={[plugin.current]}
  className="w-full relative"
  onMouseEnter={() => plugin.current.stop()}
  onMouseLeave={() => plugin.current.reset()}
>
```

---

## 🖥️ Código completo do componente

Aqui está o código final do arquivo `src/components/Carrossel.tsx` estruturado e revisado com suporte a TypeScript:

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
  // 1. Instanciação estável do plugin de Autoplay
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    <section className="w-full flex justify-center">
        {/* 2. Associação do plugin e eventos de controle por hover */}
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

## 🧐 Detalhamento técnico das propriedades 🧠

Para fins didáticos e fixação da lógica aplicada no componente:

1. **`plugins={[plugin.current]}`**: Propriedade do Shadcn/UI que aceita uma lista de plugins do Embla. Repassamos a referência do autoplay criada.
2. **`delay: 3000`**: Define o tempo de exposição de cada banner em milissegundos antes da transição automática (3000 milissegundos equivalem a 3 segundos).
3. **`stopOnInteraction: true`**: Configuração que pausa definitivamente a reprodução automática se o usuário interagir ativamente com a interface (como clicar nos botões de passar slide ou navegar por teclado). Isso impede conflito de navegação com a ação do usuário.
4. **`onMouseEnter={() => plugin.current.stop()}`**: Pausa a reprodução temporariamente quando o mouse do usuário entra no contêiner do carrossel.
5. **`onMouseLeave={() => plugin.current.reset()}`**: Reinicia o contador de tempo do autoplay quando o mouse é retirado da área do carrossel, retomando a transição automática de forma fluida.

---

Com esta implementação, o componente do carrossel passa a operar de forma autônoma, responsiva e alinhada com as melhores práticas de desenvolvimento front-end moderno. 💻
