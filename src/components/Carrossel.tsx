"use client";

import Image from "next/image";
import React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// 1. Defina a lista com o endereço das suas 3 imagens presentes na pasta public/carousel
const carouselImages = [
  { src: "/carousel/1.png", alt: "Ofertas de Cadernos e Agendas" },
  { src: "/carousel/2.png", alt: "Canetas e Materiais de Escrita" },
  { src: "/carousel/3.png", alt: "Novidades em Papelaria Fofa" },
];

export default function BannerCarousel() {

  const pluguin = React.useRef(Autoplay({delay: 3000, stopOnInteraction: true}))
  
  return (
    // O container principal mantém o mesmo preenchimento lateral (px-36) do seu layout
    <section className="w-full flex justify-center">
      {/* A classe "w-full" faz o carrossel ocupar o espaço disponível.
        O "opts={{ loop: true }}" é opcional e faz o carrossel voltar ao início ao chegar no fim.
      */}
      <Carousel
        className="w-full relative"
        plugins={[pluguin.current]}
        onMouseEnter={() => pluguin.current.stop()}
        onMouseLeave={() => pluguin.current.play()}
      >
        <CarouselContent>
          {carouselImages.map((image, index) => (
            <CarouselItem key={index}>
              {/* Estrutura de proporção (aspect-ratio) para garantir que o banner 
                seja responsivo e mantenha o formato retangular de destaque.
              */}
              <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden border border-slate-200">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Botões de navegação lateral */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-slate-800 border-slate-200" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-slate-800 border-slate-200" />
      </Carousel>
    </section>
  );
}
