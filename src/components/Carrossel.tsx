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
    { src: "/carrossel/1.png", alt: "Oferta com cupom" },
    { src: "/carrossel/2.png", alt: "Dia dos namorados" },
    { src: "/carrossel/3.png", alt: "Volta às aulas" },
]

const carrosselImagensReponsivas = [
    { src: "/carrossel/1r.png", alt: "Oferta com cupom" },
    { src: "/carrossel/2r.png", alt: "Dia dos namorados" },
    { src: "/carrossel/3r.png", alt: "Volta às aulas" },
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
              {/* Carrossel com alternância de imagens devido a responsividade */}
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

                {carrosselImagensReponsivas.map((imagem, index) => (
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