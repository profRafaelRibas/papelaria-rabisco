# 📦 Tutorial Notion: Configuração e Uso do Card de Produto (`CardProduto`)

Olá, pessoal! 👋 Prontos para dar vida à vitrine da nossa papelaria? 

Hoje vamos aprender tudo sobre como gerenciar imagens de produtos, analisar a estrutura do nosso componente de **Card de Produto**, e no final, colocar **3 cards de forma manual** na nossa página principal para ver tudo funcionando lindamente.

Esse conhecimento é a base de qualquer e-commerce moderno e vai ajudar você a dominar a passagem de propriedades (Props) no React! 🚀

---

## 📁 Passo 1: Organizando as Imagens dos Produtos

No Next.js, todos os arquivos estáticos (como imagens, ícones e fontes) devem ficar dentro da pasta **`public`** na raiz do projeto. Isso permite que o navegador acesse as imagens de forma direta e super rápida.

Para manter nosso projeto organizado, siga estas etapas:

1. Acesse a pasta `public` na raiz do seu projeto.
2. Crie uma pasta chamada **`produtos`** dentro de `public`. O caminho final deve ser: `public/produtos/`.
3. Adicione as imagens dos seus produtos dentro desta pasta. Para o nosso exercício, vamos usar três imagens (certifique-se de que os nomes e extensões estão idênticos):
   * `caderno.png`
   * `estojo.png`
   * `canetas.png`

> **🚨 Dica de Ouro de Next.js:** 
> Quando formos passar o endereço da imagem para o nosso componente, nunca use caminhos relativos com ponto (como `./produtos/caderno.png`). 
> Use sempre caminhos absolutos que começam na raiz da pasta `public` (ex: `/produtos/caderno.png`). O Next.js já sabe que deve procurar dentro da pasta `public` automaticamente!

---

## 🔍 Passo 2: Analisando o Componente `CardProduto.tsx`

Abra o arquivo `src/components/CardProduto.tsx`. Vamos dar uma olhada e entender a fundo a estrutura do nosso card. 

O componente está estruturado em 3 grandes pilares:

### 1. A Tipagem das Props (`CardProdutoProps`)
Usamos o TypeScript para definir exatamente quais informações o nosso card precisa receber do componente pai (a página principal). Se esquecermos de passar alguma prop obrigatória, o editor nos avisa na hora!

```typescript
interface CardProdutoProps {
  id: string | number; // Identificador único do produto
  title: string;       // Nome do produto (ex: "Caderno Lindo")
  description: string; // Descrição curta das qualidades do produto
  price: number;       // Preço como número puro (ex: 89.90)
  imageSrc: string;    // O caminho da imagem na pasta public
  destaque?: boolean   // Opcional (com o '?'). Se for true, mostra um selo no card!
}
```

### 2. Formatação de Moeda Nativa (BRL 🇧🇷)
Para evitar que o preço apareça como um número cru (`89.9`), o componente usa a API nativa do JavaScript `Intl.NumberFormat` para formatar o número em Real Brasileiro automaticamente com o símbolo `R$` e duas casas decimais:

```typescript
const formattedPrice = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
}).format(price);
```

### 3. Exibição Condicional do Selo de Destaque
Graças ao operador lógico `&&` do React, a badge de **Destaque** só será desenhada na tela se a propriedade `destaque` for passada como `true`:

```tsx
{destaque && (
  <CardAction>
      <Badge variant="secondary">Destaque</Badge>
  </CardAction>
)}
```

---

## 🛠️ Passo 3: Instanciando os Cards Manualmente na Página Principal

Agora que compreendemos o componente e colocamos as imagens na pasta correta, vamos abrir o arquivo principal da nossa aplicação: **`src/app/page.tsx`**.

Vamos remover o carregamento automático por um momento e colocar **3 cards de forma manual** passando cada um dos parâmetros no código. Isso ajuda a fixar como injetamos valores nas props!

Substitua o conteúdo de `src/app/page.tsx` pelo código abaixo:

```tsx
import Carrossel from "@/components/Carrossel"
import CardProduto from "@/components/CardProduto"

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-slate-50 pb-12">
      {/* Nosso Carrossel Automático no Topo */}
      <Carrossel />

      {/* Seção de Título */}
      <div className="text-center my-10">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          ✨ Destaques da Papelaria
        </h1>
        <p className="text-slate-500 mt-2">
          Os materiais mais fofos e procurados para o seu dia a dia
        </p>
      </div>

      {/* Grid Responsivo para os Cards 
          No celular: 1 coluna | Tablets: 2 colunas | Computador: 3 colunas 
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        
        {/* 📚 CARD 1: Caderno em Destaque */}
        <CardProduto
          id={1}
          title="Caderno Inteligente Pastel"
          description="Caderno com discos e folhas reposicionáveis. Capa dura premium em tons pastel."
          price={89.90}
          imageSrc="/produtos/caderno.png"
          destaque={true} // Este card terá a badge de destaque!
        />

        {/* ✏️ CARD 2: Estojo Holográfico */}
        <CardProduto
          id={2}
          title="Estojo Holográfico Grande"
          description="Estojo super espaçoso com divisórias internas e acabamento brilhante incrível."
          price={34.90}
          imageSrc="/produtos/estojo.png"
          destaque={false}
        />

        {/* 🖋️ CARD 3: Kit de Canetas Gel */}
        <CardProduto
          id={3}
          title="Kit Canetas Gel - 12 Cores"
          description="Escrita super macia com fluxo constante de tinta gel. Inclui cores pastel e neon."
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

## 🧐 Desafio para a aula! 🧠

Agora que os cards estão na tela, experimente fazer essas modificações no código para testar seus novos superpoderes:

1. **Alterar Preços**: Altere o valor numérico da propriedade `price` de qualquer card (ex: de `89.90` para `75.50`) e observe o navegador atualizar e formatar a moeda sozinho.
2. **Ativar Destaques**: Mude a propriedade `destaque` do Estojo ou do Kit de Canetas para `true` e veja o selo de destaque surgir instantaneamente.
3. **Novas Fotos**: Tente colocar uma imagem diferente na pasta `public/produtos` e altere a propriedade `imageSrc` de um dos cards para apontar para ela.

---

🔥 **Excelente trabalho!** Você aprendeu a estruturar pastas públicas para arquivos estáticos, entendeu as propriedades de um componente React com TypeScript e estruturou um layout dinâmico e responsivo manualmente. Rumo ao topo! 🚀
