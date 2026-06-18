# 📦 Tutorial: Criação, configuração e uso do card de produto (`CardProduto`)

Neste tutorial, você aprenderá a estruturar e criar do zero um componente de **Card de Produto** reutilizável no Next.js utilizando TypeScript e os componentes da biblioteca **Shadcn/UI**. 

Ao final do processo, você configurará o armazenamento de imagens estáticas do projeto e instanciará manualmente três cards de produtos na página principal para testar o comportamento e o layout responsivo.

---

## 🛠️ Passo 1: Instalando os componentes do Shadcn/UI

O nosso componente `CardProduto.tsx` é construído com base em elementos prontos da biblioteca **Shadcn/UI**. Para podermos utilizá-los, precisamos instalar três componentes específicos em nossa pasta de componentes de interface:

* **Card**: Estrutura de bordas, espaçamentos e organização do card.
* **Button**: Utilizado para renderizar o preço e a ação de compra.
* **Badge**: A etiqueta ou selo para indicar produtos em destaque.

Execute o comando a seguir no terminal na pasta raiz do seu projeto para realizar a instalação conjunta:

```bash
npx shadcn@latest add card button badge
```

> **💡 Nota técnica:** O comando CLI do Shadcn baixa os arquivos de estilo diretamente na pasta `src/components/ui/` do seu projeto. Você verá três novos arquivos criados: `badge.tsx`, `button.tsx` e `card.tsx`.

---

## 📁 Passo 2: Organizando as imagens dos produtos

No Next.js, arquivos estáticos como imagens, ícones e fontes devem ficar armazenados no diretório **`public`** na raiz do projeto para que fiquem acessíveis publicamente.

Siga as etapas abaixo para estruturar suas imagens:

1. Acesse o diretório `public` na raiz do projeto.
2. Crie uma subpasta chamada **`produtos`**. O caminho final deve ser: `public/produtos/`.
3. Salve as imagens dos produtos que deseja usar nesta pasta. Neste exercício, utilizaremos três imagens de exemplo (certifique-se de que os nomes e extensões correspondem exatamente aos arquivos físicos):
   * `caderno.png`
   * `estojo.png`
   * `canetas.png`

> **🚨 Importante sobre o Next.js:** 
> Ao referenciar o caminho da imagem no código do componente, evite o uso de caminhos relativos como `./produtos/caderno.png`. 
> Utilize caminhos absolutos baseados no diretório `public` (ex: `/produtos/caderno.png`). O Next.js resolve essa pasta automaticamente na raiz do servidor.

---

## 🔍 Passo 3: Criando o componente `CardProduto.tsx` do zero

Agora vamos criar a lógica e o visual do nosso componente de card de produto.

1. Navegue até a pasta `src/components/`.
2. Crie um novo arquivo chamado **`CardProduto.tsx`**.
3. Escreva o código do componente estruturado em etapas:

### 1. Definição da tipagem das props
Definimos com TypeScript as propriedades obrigatórias e opcionais que o componente deve receber para renderizar as informações corretas:

```typescript
interface CardProdutoProps {
  id: string | number; // Identificador único do produto
  title: string;       // Título ou nome do produto
  description: string; // Descrição detalhada ou características do produto
  price: number;       // Preço representado por número simples (ex: 89.9)
  imageSrc: string;    // Endereço absoluto da imagem (/produtos/...)
  destaque?: boolean   // Propriedade opcional. Se verdadeira, ativa um selo no card
}
```

### 2. Formatação da moeda
Para exibir o valor monetário de forma adequada para o público brasileiro, utilizamos a API nativa `Intl.NumberFormat` para formatar o preço em Real (BRL) automaticamente com o símbolo R$ e casas decimais ajustadas:

```typescript
const formattedPrice = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
}).format(price);
```

### 3. Escrevendo o código completo
Copie e cole a estrutura completa do componente no arquivo `CardProduto.tsx`:

```tsx
"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"

// 1. Tipagem das propriedades do produto
interface CardProdutoProps {
  id: string | number;
  title: string;
  description: string;
  price: number;
  imageSrc?: string;
  destaque?: boolean;
}

export default function CardProduto({ 
  title, 
  description, 
  price, 
  imageSrc, 
  id, 
  destaque 
}: CardProdutoProps) {
  // Estado local para armazenar o caminho da imagem de exibição, utilizando o placeholder como valor de fallback padrão
  const [imgSrc, setImgSrc] = useState<string>(imageSrc || "/produtos/placeholder.png");
  const imgRef = useRef<HTMLImageElement>(null);
  
  // Sincroniza o estado local caso a propriedade imageSrc externa seja atualizada ou alterada pelo componente pai
  useEffect(() => {
    setImgSrc(imageSrc || "/produtos/placeholder.png");
  }, [imageSrc]);

  // Corrige a condição de corrida de hidratação na Vercel (onde a imagem falha antes do JS carregar)
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth === 0) {
      setImgSrc("/produtos/placeholder.png");
    }
  }, []);
  
  // 2. Formatação de moeda BRL nativa
  const formattedPrice = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price);

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 overflow-hidden">
      {/* Selo de destaque absoluto sobreposto no canto superior direito do card */}
      {destaque && (
        <Badge variant="secondary" className="absolute top-3 right-3 z-30 shadow-sm">
          Destaque
        </Badge>
      )}

      {/* Container de imagem do produto com Image do Next.js para otimização e SEO */}
      <div className="relative w-full aspect-video mt-4">
        <Image
          ref={imgRef}
          src={imgSrc}
          alt={title}
          fill
          className="object-contain p-2"
          sizes="(max-width: 768px) 100vw, 384px"
          onError={() => setImgSrc("/produtos/placeholder.png")}
        />
      </div>
      
      <CardHeader>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <CardDescription className="text-sm text-slate-500">
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardFooter>
        {/* Exibição do botão com o preço formatado */}
        <Button className="w-full font-semibold">{formattedPrice}</Button>
      </CardFooter>
    </Card>
  )
}
```

---

## 🚀 Passo 4: Instanciando os cards manualmente na página principal

Com os componentes instalados e criados, o passo final é instanciar manualmente 3 cards de produtos diferentes na nossa página principal para ver o layout em funcionamento.

1. Abra o arquivo **`src/app/page.tsx`**.
2. Substitua o conteúdo pelo código abaixo, que utiliza uma estrutura de grid responsiva do Tailwind CSS:

```tsx
import Carrossel from "@/components/Carrossel"
import CardProduto from "@/components/CardProduto"

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-slate-50 pb-12">
      {/* Carrossel de Banner no Topo */}
      <Carrossel />

      {/* Título da Seção */}
      <div className="text-center my-10">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Produtos em destaque
        </h1>
        <p className="text-slate-500 mt-2">
          Os materiais mais procurados e organizados para sua rotina
        </p>
      </div>

      {/* Grid Responsivo para os Cards: 
          1 coluna no celular | 2 colunas no tablet | 3 colunas em telas grandes 
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        
        {/* Card 1: Caderno */}
        <CardProduto
          id={1}
          title="Caderno Inteligente Pastel"
          description="Caderno com discos e folhas reposicionáveis. Capa dura com acabamento premium em tons pastel."
          price={89.90}
          imageSrc="/produtos/caderno.png"
          destaque={true}
        />

        {/* Card 2: Estojo */}
        <CardProduto
          id={2}
          title="Estojo Holográfico Grande"
          description="Estojo espaçoso com divisórias internas organizadoras e material reflexivo de alta resistência."
          price={34.90}
          imageSrc="/produtos/estojo.png"
          destaque={false}
        />

        {/* Card 3: Canetas */}
        <CardProduto
          id={3}
          title="Kit Canetas Gel - 12 Cores"
          description="Escrita fluida com fluxo contínuo de tinta gel. Contém cores básicas, pastel e tons neon."
          price={45.00}
          imageSrc="/produtos/canetas.png"
          destaque={false}
        />

      </div>
    </div>
  )
}
```

---

## 🧐 Exercícios de fixação

Após a renderização dos cards na tela, faça as seguintes alterações de código para fixar os conceitos explicados:

1. **Prática de Props de Dados**: Modifique os valores numéricos da propriedade `price` nos cards de exemplo e certifique-se de que os valores atualizados aparecem formatados de forma correta.
2. **Controle Condicional**: Ative a propriedade `destaque` como `true` em outros componentes e verifique o comportamento do selo visual.
3. **Gerenciamento de Imagens**: Adicione uma nova imagem na pasta `public/produtos/`, crie uma nova instância do componente `<CardProduto />` em `page.tsx` com os dados correspondentes e valide o resultado no navegador.

---

Você aprendeu a instalar componentes pelo Shadcn/UI, a estruturar imagens públicas no Next.js, a criar um componente React com tipagem estática do zero e a utilizá-lo de forma flexível e responsiva em um layout real! 💻
