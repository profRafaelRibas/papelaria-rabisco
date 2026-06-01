# 🚀 Tutorial: Transformando seu Carrossel em Automático (Autoplay)

Olá, pessoal! 👋 Prontos para dar um upgrade no nosso projeto? 

Hoje vamos aprender a transformar o nosso carrossel estático em um **carrossel automático (com autoplay)** de forma super elegante e profissional usando a biblioteca oficial que o Shadcn/UI utiliza por baixo dos panos: o **Embla Carousel**.

Além de fazer os slides passarem sozinhos, vamos adicionar um toque de **experiência do usuário (UX)** de alto nível: quando o usuário passar o mouse sobre o carrossel, ele vai pausar para que a pessoa consiga ler ou clicar na oferta com calma. E quando o mouse sair, ele volta a rodar! Sensacional, né? 

Vamos ao passo a passo! 💻

---

## 🛠️ Passo 1: Instalar o plugin de Autoplay

Para projetos novos ou caso você esteja fazendo do zero, a primeira coisa que precisamos fazer é instalar o plugin de autoplay do Embla Carousel. 

No terminal do seu projeto, execute o seguinte comando:

```bash
npm install embla-carousel-autoplay
```
*(Se você estiver usando **yarn** ou **pnpm**, pode usar `yarn add embla-carousel-autoplay` ou `pnpm add embla-carousel-autoplay`)*

---

## 📝 Passo 2: Atualizar o arquivo do Carrossel

Abra o arquivo onde está o seu componente de Carrossel (por exemplo: `src/components/Carrossel.tsx`) e faça as seguintes alterações:

### 1. Importar o React e o plugin `Autoplay`
Lá no topo do arquivo, vamos importar o `React` para usar o hook `useRef`, e também importar o plugin `Autoplay`.

```tsx
import React from "react"
import Autoplay from "embla-carousel-autoplay"
```

### 2. Configurar o plugin com `useRef`
Dentro da nossa função `Carrossel()`, logo no início, vamos declarar e configurar o plugin de Autoplay dentro de um `useRef`. 

> **💡 Dica de Ouro do React:** Usamos o `useRef` aqui para garantir que a instância do nosso plugin não seja recriada toda vez que o componente renderizar. Isso evita bugs de tempo e travamentos no carrossel!

```tsx
export default function Carrossel() {
  // Criamos a referência para o autoplay rodar a cada 3 segundos (3000ms)
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    // ... seu JSX continua aqui
  )
}
```

### 3. Aplicar o plugin e os eventos no componente `<Carousel>`
Agora, vamos passar o plugin para a propriedade `plugins` do componente `<Carousel>` e configurar os eventos de mouse para pausar e continuar o carrossel. 

> **⚠️ Dica de TypeScript:** Precisamos chamar os métodos do plugin dentro de funções de seta anônimas (`() => plugin.current.stop()`). Se passarmos o método diretamente, o TypeScript dará erro porque os eventos de mouse do React (`MouseEvent`) não são compatíveis com os parâmetros que o plugin espera por padrão.

```tsx
<Carousel 
  plugins={[plugin.current]}
  className="w-full relative"
  onMouseEnter={() => plugin.current.stop()}
  onMouseLeave={() => plugin.current.reset()}
>
```

---

## 🖥️ Código Completo Atualizado

Aqui está o código final do arquivo prontinho para você comparar, ver a estrutura ou substituir no seu projeto:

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

const carrosselImagens = [
    { src: "/carrossel/1.jpg", alt: "Oferta com cupom" },
    { src: "/carrossel/2.jpg", alt: "Dia dos namorados" },
    { src: "/carrossel/3.jpg", alt: "Volta às aulas" },
]

export default function Carrossel() {
  // 1. Criamos a referência do plugin de Autoplay configurado para 3 segundos
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    <section className="w-full flex justify-center">
        {/* 2. Passamos o plugin e configuramos os eventos de interação com o mouse */}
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

## 🧐 Entendendo o que fizemos (Para a prova ou entrevistas! 🧠)

1. **`plugins={[plugin.current]}`**: O Shadcn/UI é extremamente flexível. Ele permite passar um array de plugins para o Embla Carousel. Aqui passamos o nosso plugin configurado.
2. **`delay: 3000`**: Tempo em milissegundos que cada slide ficará visível (3000ms = 3 segundos). Você pode alterar para o tempo que preferir!
3. **`stopOnInteraction: true`**: Se o usuário clicar manualmente nas setas de próximo/anterior, o carrossel automático é pausado temporariamente para não atrapalhar a navegação manual da pessoa. Isso é ótima usabilidade!
4. **`onMouseEnter={() => plugin.current.stop()}`** e **`onMouseLeave={() => plugin.current.reset()}`**:
   * **`onMouseEnter`**: Pausa o autoplay usando uma arrow function quando o cursor do mouse entra na área do carrossel.
   * **`onMouseLeave`**: Reinicia o timer do autoplay usando uma arrow function quando o cursor sai do carrossel, mantendo os tipos do TypeScript perfeitamente alinhados!

---

🔥 **Parabéns!** Agora o seu carrossel tem comportamento dinâmico e profissional, com uma acessibilidade e experiência de uso excelentes! Teste no seu navegador e veja a mágica acontecer! ✨
