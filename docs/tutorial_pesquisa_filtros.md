# 🔍 Tutorial de campo de pesquisa e filtros interativos no Next.js

Neste tutorial, você aprenderá a implementar filtros interativos de pesquisa e ordenação na vitrine de produtos da Papelaria Rabisco. Essa funcionalidade permite que os usuários busquem itens por texto, filtrem por categoria e ordenem por faixa de preço, proporcionando um comportamento dinâmico de busca semelhante ao de grandes e-commerces.

Você aprenderá a:
1. Atualizar a base de dados JSON para suportar categorias de produtos.
2. Utilizar o estado do React (`useState`) para monitorar as interações do usuário.
3. Criar uma interface responsiva para os campos de entrada de dados.
4. Calcular de forma dinâmica a quantidade de itens pertencentes a cada categoria.
5. Aplicar métodos de manipulação de vetores em JavaScript (`.filter()`, `.sort()` e `.map()`) de forma combinada para exibir o conteúdo correto.

---

## 🛠️ Passo 1: atualizando a base de dados produtos.json

Para criar um sistema de filtros por categoria, precisamos garantir que cada produto da nossa base de dados pertença a um grupo específico (como "Escrita", "Organização" ou "Acessórios").

1. Abra o arquivo **`produtos.json`** localizado na raiz do projeto.
2. Atualize o arquivo adicionando a propriedade `"categoria"` em cada um dos itens. Utilize a estrutura abaixo como referência:

```json
[
  {
    "id": "1",
    "title": "Apontador Escolar",
    "description": "Apontador compacto com reservatório para aparas de lápis.",
    "price": 8.90,
    "imageSrc": "/produtos/Apontador.png",
    "destaque": false,
    "categoria": "Acessórios"
  },
  {
    "id": "2",
    "title": "Borracha Escolar",
    "description": "Borracha macia de alta durabilidade, ideal para apagar sem danificar o papel.",
    "price": 6.50,
    "imageSrc": "/produtos/Borracha Escolar.png",
    "destaque": false,
    "categoria": "Acessórios"
  },
  {
    "id": "3",
    "title": "Caderno Inteligente Pastel",
    "description": "Caderno com discos e folhas reposicionáveis. Capa premium em tons pastel.",
    "price": 89.90,
    "imageSrc": "/produtos/caderno.png",
    "destaque": true,
    "categoria": "Cadernos"
  },
  {
    "id": "4",
    "title": "Kit Canetas Gel - 12 Cores",
    "description": "Escrita macia e cores vibrantes. Inclui cores básicas, pastel e tons neon.",
    "price": 45.00,
    "imageSrc": "/produtos/canetas.png",
    "destaque": true,
    "categoria": "Escrita"
  },
  {
    "id": "5",
    "title": "Estojo Holográfico Grande",
    "description": "Estojo espaçoso com divisórias organizadoras e acabamento reflexivo.",
    "price": 34.90,
    "imageSrc": "/produtos/estojo.png",
    "destaque": true,
    "categoria": "Organização"
  },
  {
    "id": "6",
    "title": "Marcador de Texto Neon",
    "description": "Marcadores com cores neon de alto brilho para destaque de estudos.",
    "price": 14.90,
    "imageSrc": "/produtos/Marcador de Texto.png",
    "destaque": false,
    "categoria": "Escrita"
  }
]
```

---

## 💻 Passo 2: configurando a página como Client Component

Por padrão, as páginas criadas no diretório `app` do Next.js são renderizadas no lado do servidor (Server Components). Como os campos de filtro e pesquisa exigem interações em tempo real através do teclado e cliques do mouse, precisamos transformar este arquivo em um componente de cliente (Client Component).

1. Abra o arquivo **`src/app/produtos/page.tsx`**.
2. Adicione a diretiva `"use client"` na primeira linha do arquivo.
3. Importe os hooks necessários do React e os ícones do pacote `lucide-react`:

```tsx
"use client"

import { useState } from "react"
import { Search, RotateCcw } from "lucide-react"
import CardProduto from "@/components/CardProduto"
import products from "../../../produtos.json"
```

---

## 🧠 Entendendo o comportamento dinâmico dos estados

Para controlar o que o usuário digita ou clica, precisamos armazenar essas seleções temporariamente na memória do navegador. O padrão de projeto utilizado para este propósito no React é o hook `useState`. 

Declararemos três estados na página:
* **`searchTerm`**: string que armazena o texto digitado na barra de pesquisa. Começa vazia (`""`).
* **`categoriaSelecionada`**: string que define o filtro por grupo de produtos. O valor inicial é `"Todos"`.
* **`ordenacaoPreco`**: string que define o critério de classificação de preços. O valor padrão é `"relevante"`.

Dentro da função principal da sua página, adicione a declaração destes estados:

```tsx
export default function Produtos() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos")
  const [ordenacaoPreco, setOrdenacaoPreco] = useState("relevante")

  // ... (o restante do código virá nas etapas a seguir)
}
```

---

## ⚙️ Passo 3: implementando a lógica de filtragem e ordenação combinadas

Toda vez que qualquer um dos estados acima for alterado pelo usuário, o React executará a função do componente novamente (re-renderização), aplicando as regras de filtragem no array de produtos.

Abaixo da declaração dos estados, adicione a lógica de processamento dos dados estruturados:

```tsx
  // 1. Definição da tipagem das propriedades dos produtos
  interface ProdutoProps {
    id: string | number;
    title: string;
    description: string;
    price: number;
    imageSrc: string;
    destaque: boolean;
    categoria?: string;
  }

  // 2. Filtragem combinada por busca textual e categoria
  const produtosFiltrados = (products as ProdutoProps[]).filter((produto) => {
    // Converte o termo de busca e as informações do produto para minúsculas para evitar conflito com letras maiúsculas
    const correspondeTexto = 
      produto.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.description.toLowerCase().includes(searchTerm.toLowerCase())

    // Se o filtro selecionado for "Todos", ignora a checagem de categoria. Caso contrário, verifica se corresponde
    const correspondeCategoria = 
      categoriaSelecionada === "Todos" || produto.categoria === categoriaSelecionada

    return correspondeTexto && correspondeCategoria
  })

  // 3. Ordenação dos dados filtrados com base no preço
  const produtosOrdenados = [...produtosFiltrados].sort((a, b) => {
    if (ordenacaoPreco === "menor-preco") {
      return a.price - b.price
    }
    if (ordenacaoPreco === "maior-preco") {
      return b.price - a.price
    }
    return 0 // Mantém a ordem original do arquivo JSON
  })

  // 4. Função para obter o total de produtos cadastrados em cada categoria de forma dinâmica
  const obterTotalCategoria = (categoria: string) => {
    if (categoria === "Todos") {
      return products.length
    }
    return (products as ProdutoProps[]).filter((p) => p.categoria === categoria).length
  }
```

---

## 🎨 Passo 4: estruturando a interface visual dos filtros com Tailwind CSS

Agora que a lógica matemática e de estado está pronta, precisamos construir a estrutura visual. Criaremos uma barra de pesquisa com um ícone de lupa, uma lista de botões para filtrar as categorias e um menu suspenso (`<select>`) para ordenar por preço.

Abaixo, veja a estrutura de interface e as classes condicionais utilizadas:

* **Ícone de busca**: Posicionado de forma absoluta dentro do container da barra de entrada de texto.
* **Estilo condicional das categorias e badges**: Usamos um operador ternário no Tailwind CSS para aplicar um fundo escuro (`bg-slate-900 text-white`) ao botão da categoria ativa, e um fundo claro (`bg-slate-100 text-slate-600`) para os botões inativos. A badge com o total de itens (`totalItens`) adota uma coloração semitransparente na aba ativa (`bg-white/20 text-white`) e cinza sutil na aba inativa (`bg-slate-200 text-slate-500`).
* **Estado de lista vazia**: Quando a busca não retorna nenhum resultado, uma interface de aviso com um botão para limpar os filtros é exibida em substituição ao grid de produtos.

---

## 📂 Código-fonte completo da página de produtos

Para validar a sua implementação ou comparar os trechos de código, analise o código estruturado completo do arquivo **`src/app/produtos/page.tsx`** abaixo:

```tsx
"use client"

import { useState } from "react"
import { Search, RotateCcw } from "lucide-react"
import CardProduto from "@/components/CardProduto"
import products from "../../../produtos.json"

// Definição da tipagem das propriedades dos produtos
interface ProdutoProps {
  id: string | number;
  title: string;
  description: string;
  price: number;
  imageSrc: string;
  destaque: boolean;
  categoria?: string;
}

export default function Produtos() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos")
  const [ordenacaoPreco, setOrdenacaoPreco] = useState("relevante")

  // Função para limpar todos os campos e restaurar os estados iniciais
  const limparFiltros = () => {
    setSearchTerm("")
    setCategoriaSelecionada("Todos")
    setOrdenacaoPreco("relevante")
  }

  // Filtragem combinada por busca textual e categoria
  const produtosFiltrados = (products as ProdutoProps[]).filter((produto) => {
    const correspondeTexto = 
      produto.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.description.toLowerCase().includes(searchTerm.toLowerCase())

    const correspondeCategoria = 
      categoriaSelecionada === "Todos" || produto.categoria === categoriaSelecionada

    return correspondeTexto && correspondeCategoria
  })

  // Ordenação dos dados filtrados com base no preço
  const produtosOrdenados = [...produtosFiltrados].sort((a, b) => {
    if (ordenacaoPreco === "menor-preco") {
      return a.price - b.price
    }
    if (ordenacaoPreco === "maior-preco") {
      return b.price - a.price
    }
    return 0
  })

  // Função para obter o total de produtos cadastrados em cada categoria
  const obterTotalCategoria = (categoria: string) => {
    if (categoria === "Todos") {
      return products.length
    }
    return (products as ProdutoProps[]).filter((p) => p.categoria === categoria).length
  }

  const listaCategorias = ["Todos", "Escrita", "Cadernos", "Organização", "Acessórios"]

  return (
    <div className="w-full min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-36">
      <div className="max-w-7xl mx-auto">
        
        {/* Cabeçalho da página */}
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Produtos da Papelaria Rabisco
          </h1>
          <p className="max-w-2xl text-slate-600 mx-auto md:mx-0">
            Encontre todos os itens disponíveis na nossa loja, com preços e descrições completas.
          </p>
        </header>

        {/* Bloco de controles e filtros */}
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            {/* Campo de pesquisa de texto */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search className="h-5 w-5" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquisar produtos..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-slate-400 focus:bg-white transition-all text-sm"
              />
            </div>

            {/* Controles de ordenação e ação de limpeza */}
            <div className="flex items-center gap-4 flex-wrap">
              <label htmlFor="ordenar-preco" className="text-sm font-medium text-slate-700">
                Ordenar por:
              </label>
              <select
                id="ordenar-preco"
                value={ordenacaoPreco}
                onChange={(e) => setOrdenacaoPreco(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-950 text-sm rounded-lg focus:ring-slate-400 focus:border-slate-400 p-2 focus:outline-hidden"
              >
                <option value="relevante">Mais relevantes</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
              </select>

              {/* Botão de redefinir seleções (exibido apenas quando há algum filtro ativo) */}
              {(searchTerm !== "" || categoriaSelecionada !== "Todos" || ordenacaoPreco !== "relevante") && (
                <button
                  onClick={limparFiltros}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Limpar filtros
                </button>
              )}
            </div>

          </div>

          {/* Filtros rápidos de categoria com badges de contagem de itens */}
          <div className="flex gap-2 flex-wrap mt-6 pt-6 border-t border-slate-100">
            {listaCategorias.map((categoria) => {
              const isActive = categoriaSelecionada === categoria
              const totalItens = obterTotalCategoria(categoria)
              return (
                <button
                  key={categoria}
                  onClick={() => setCategoriaSelecionada(categoria)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <span>{categoria}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full transition-all ${
                      isActive ? "bg-white/20 text-white" : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {totalItens}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Seção indicadora do número de resultados */}
        <div className="mb-6 flex justify-between items-center text-sm text-slate-500">
          <span>
            {produtosOrdenados.length === 1
              ? "1 produto encontrado"
              : `${produtosOrdenados.length} produtos encontrados`}
          </span>
        </div>

        {/* Grade de exibição dos produtos */}
        <section className="w-full">
          {produtosOrdenados.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
              {produtosOrdenados.map((product) => (
                <CardProduto
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  description={product.description}
                  price={product.price}
                  imageSrc={product.imageSrc}
                  destaque={product.destaque}
                />
              ))}
            </div>
          ) : (
            // Exibição amigável para quando o filtro não encontrar resultados
            <div className="w-full bg-white border border-slate-200 rounded-xl p-12 text-center shadow-xs">
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                Nenhum produto foi encontrado
              </h3>
              <p className="text-slate-500 text-sm mb-6 max-w-sm mx-auto">
                Não localizamos produtos com o termo "{searchTerm}" na categoria "{categoriaSelecionada}".
              </p>
              <button
                onClick={limparFiltros}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all cursor-pointer"
              >
                Ver todos os produtos
              </button>
            </div>
          )}
        </section>

      </div>
    </div>
  )
}
```

---

## 🧐 Exercícios de fixação

Para consolidar as práticas aprendidas, realize as seguintes tarefas de aprimoramento no seu projeto:

1. **Filtro por destaque**: Crie um botão ou caixa de seleção para filtrar exclusivamente itens marcados como `"destaque": true` no arquivo JSON.
2. **Filtro por intervalo de preço**: Desenvolva uma lógica para permitir que o usuário digite um valor máximo e exiba apenas itens cujo preço seja igual ou menor ao informado.
3. **Persistência leve**: Investigue como utilizar a propriedade `searchTerm` para atualizar o título da página do navegador de forma dinâmica.

---

Você aprendeu a converter um componente de servidor em componente de cliente, a criar controles interativos utilizando `useState`, a manipular matrizes de objetos aplicando regras de busca e ordenação em JavaScript e a estilizar de forma condicional os elementos de interface com Tailwind CSS. 💻
