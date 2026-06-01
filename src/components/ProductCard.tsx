"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, Plus, Minus } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Tipagem das propriedades do produto
interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  price: number;
  imageSrc: string;
}

export default function ProductCard({ id, title, description, price, imageSrc }: ProductCardProps) {
  const [quantity, setQuantity] = useState<number>(1);

  // Formata o preço para o padrão brasileiro (R$ 10,00)
  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price);

  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    console.log(`Adicionado ao carrinho: ${quantity}x ${title} (ID: ${id})`);
    // Aqui você integraria com o seu estado global de carrinho (Context, Redux, Zustand, etc.)
  };

  return (
    <Card className="w-full max-w-[280px] overflow-hidden flex flex-col justify-between border border-slate-200 bg-white transition-all hover:shadow-md">
      
      {/* 1. FOTO DO PRODUTO */}
      <div className="relative w-full aspect-square bg-slate-50 overflow-hidden border-b border-slate-100">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-contain p-4 transition-transform duration-300 hover:scale-105"
          sizes="(max-width: 280px) 100vw, 280px"
        />
      </div>

      {/* 2. TEXTOS (TÍTULO E DESCRIÇÃO) */}
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-base font-bold text-slate-800 line-clamp-1">
          {title}
        </CardTitle>
        <CardDescription className="text-xs text-slate-500 line-clamp-2 min-h-[32px]">
          {description}
        </CardDescription>
      </CardHeader>

      {/* 3. VALOR E QUANTIDADE */}
      <CardContent className="p-4 pt-0 pb-3 flex flex-col gap-3">
        {/* Preço em destaque */}
        <div className="text-lg font-extrabold text-blue-600">
          {formattedPrice}
        </div>

        {/* Seletor de Quantidade Estilizado */}
        <div className="flex items-center justify-between border border-slate-200 rounded-md p-1 bg-slate-50">
          <span className="text-xs font-medium text-slate-500 pl-2">Qtd:</span>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-sm text-slate-600 hover:bg-slate-200"
              onClick={handleDecrease}
              disabled={quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </Button>
            
            <span className="text-sm font-semibold w-6 text-center text-slate-800 select-none">
              {quantity}
            </span>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-sm text-slate-600 hover:bg-slate-200"
              onClick={handleIncrease}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>

      {/* 4. BOTÃO DE COMPRA */}
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm flex items-center justify-center gap-2"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4" />
          Comprar
        </Button>
      </CardFooter>

    </Card>
  );
}