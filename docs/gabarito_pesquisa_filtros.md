# 🗝️ Gabarito de respostas dos exercícios de pesquisa e filtros

Este documento contém as resoluções técnicas detalhadas para os exercícios de fixação propostos no final do tutorial de campos de pesquisa e filtros interativos. Ele serve como material de apoio pedagógico para auxiliar os estudantes na validação de suas soluções.

---

## 1. Exercício 1: filtro por destaque

O objetivo deste exercício é permitir que o usuário filtre a vitrine para exibir apenas os itens marcados como destaques (`"destaque": true`).

### Resolução técnica:

1. **Criação de estado**: Declaramos um estado booleano para controlar o acionamento do filtro. O valor inicial é `false` (mostra todos os produtos).
   ```tsx
   const [apenasDestaques, setApenasDestaques] = useState(false)
   ```

2. **Lógica de filtragem**: No método `.filter()`, inserimos a checagem condicional. Se `apenasDestaques` for `false`, o produto é mantido. Se for `true`, o produto só passa se `produto.destaque` for `true`.
   ```tsx
   const correspondeDestaque = !apenasDestaques || produto.destaque === true
   ```

3. **Interface visual**: Adicionamos um controle do tipo checkbox (caixa de seleção) no bloco de controles com estilos de acessibilidade.
   ```tsx
   <div className="flex items-center gap-2">
     <input
       id="filtro-destaque"
       type="checkbox"
       checked={apenasDestaques}
       onChange={(e) => setApenasDestaques(e.target.checked)}
       className="h-4 w-4 rounded-sm border-slate-300 text-slate-900 focus:ring-slate-900"
     />
     <label htmlFor="filtro-destaque" className="text-sm font-medium text-slate-700 cursor-pointer">
       Apenas itens em destaque
     </label>
   </div>
   ```

4. **Limpeza do estado**: Atualizamos a função `limparFiltros` para redefinir o estado.
   ```tsx
   setApenasDestaques(false)
   ```

---

## 2. Exercício 2: filtro por intervalo de preço

O objetivo deste exercício é limitar a exibição de produtos a uma faixa de preço máximo fornecida pelo usuário.

### Resolução técnica:

1. **Criação de estado**: Declaramos um estado de tipo string para armazenar o valor máximo digitado. Começa vazio (`""`), representando ausência de limite de preço.
   ```tsx
   const [precoMaximo, setPrecoMaximo] = useState("")
   ```

2. **Lógica de filtragem**: No método `.filter()`, verificamos se o valor máximo está vazio. Caso não esteja, comparamos se o preço do produto é menor ou igual ao preço limite convertido para número.
   ```tsx
   const correspondePreco = precoMaximo === "" || produto.price <= Number(precoMaximo)
   ```

3. **Interface visual**: Criamos um campo de entrada numérica (`type="number"`) na seção de controles para captura do valor máximo.
   ```tsx
   <div className="flex items-center gap-2">
     <label htmlFor="preco-maximo" className="text-sm font-medium text-slate-700">
       Preço máximo:
     </label>
     <input
       id="preco-maximo"
       type="number"
       value={precoMaximo}
       onChange={(e) => setPrecoMaximo(e.target.value)}
       placeholder="Ex: 50"
       className="w-20 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-hidden text-sm"
     />
   </div>
   ```

4. **Limpeza do estado**: Atualizamos a função `limparFiltros` para esvaziar o estado do preço limite.
   ```tsx
   setPrecoMaximo("")
   ```

---

## 3. Exercício 3: persistência leve com atualização do título da página

O objetivo deste exercício é fazer com que o título da aba do navegador se altere dinamicamente para mostrar o termo pesquisado pelo usuário.

### Resolução técnica:

1. **Efeito colateral com `useEffect`**: Como alterar o título da página (`document.title`) é uma operação que interage com uma API do navegador externa ao fluxo do React (efeito colateral), precisamos encapsular essa lógica no hook `useEffect`.
2. **Dependência**: Definimos o estado `searchTerm` na lista de dependências do efeito. Desse modo, o navegador executa a lógica novamente sempre que o usuário digita algo na barra de buscas.

```tsx
useEffect(() => {
  if (searchTerm !== "") {
    document.title = `Busca: "${searchTerm}" | Papelaria Rabisco`
  } else {
    document.title = "Produtos da Papelaria Rabisco"
  }
}, [searchTerm])
```

---

## 📂 Código-fonte completo com os exercícios implementados

Abaixo está o arquivo **`src/app/produtos/page.tsx`** com as resoluções dos três exercícios de fixação aplicadas de forma conjunta:

```tsx
"use client"

import { useState, useEffect } from "react"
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
  
  // 1. Estados adicionados para os exercícios de fixação
  const [apenasDestaques, setApenasDestaques] = useState(false)
  const [precoMaximo, setPrecoMaximo] = useState("")

  // 3. Efeito colateral para atualização dinâmica do título do navegador (Exercício 3)
  useEffect(() => {
    if (searchTerm !== "") {
      document.title = `Busca: "${searchTerm}" | Papelaria Rabisco`
    } else {
      document.title = "Produtos da Papelaria Rabisco"
    }
  }, [searchTerm])

  // Função para limpar todos os campos e restaurar os estados iniciais (incluindo estados dos exercícios)
  const limparFiltros = () => {
    setSearchTerm("")
    setCategoriaSelecionada("Todos")
    setOrdenacaoPreco("relevante")
    setApenasDestaques(false)
    setPrecoMaximo("")
  }

  // Filtragem combinada por busca textual, categoria, destaques e preço máximo
  const produtosFiltrados = (products as ProdutoProps[]).filter((produto) => {
    const correspondeTexto = 
      produto.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.description.toLowerCase().includes(searchTerm.toLowerCase())

    const correspondeCategoria = 
      categoriaSelecionada === "Todos" || produto.categoria === categoriaSelecionada

    // Validação condicional inserida no Exercício 1
    const correspondeDestaque = !apenasDestaques || produto.destaque === true

    // Validação condicional inserida no Exercício 2
    const correspondePreco = precoMaximo === "" || produto.price <= Number(precoMaximo)

    return correspondeTexto && correspondeCategoria && correspondeDestaque && correspondePreco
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

            {/* Controles de ordenação, preço e destaques */}
            <div className="flex items-center gap-6 flex-wrap">
              {/* Interface do Exercício 2: Preço máximo */}
              <div className="flex items-center gap-2">
                <label htmlFor="preco-maximo" className="text-sm font-medium text-slate-700">
                  Preço máximo:
                </label>
                <input
                  id="preco-maximo"
                  type="number"
                  value={precoMaximo}
                  onChange={(e) => setPrecoMaximo(e.target.value)}
                  placeholder="Ex: 50"
                  className="w-20 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-hidden text-sm"
                />
              </div>

              {/* Interface do Exercício 1: Filtro de Destaques */}
              <div className="flex items-center gap-2">
                <input
                  id="filtro-destaque"
                  type="checkbox"
                  checked={apenasDestaques}
                  onChange={(e) => setApenasDestaques(e.target.checked)}
                  className="h-4 w-4 rounded-sm border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer"
                />
                <label htmlFor="filtro-destaque" className="text-sm font-medium text-slate-700 cursor-pointer select-none">
                  Apenas destaques
                </label>
              </div>

              {/* Seletor de Ordenação */}
              <div className="flex items-center gap-2">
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
              </div>

              {/* Botão de redefinir seleções */}
              {(searchTerm !== "" || categoriaSelecionada !== "Todos" || ordenacaoPreco !== "relevante" || apenasDestaques || precoMaximo !== "") && (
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
                Não localizamos produtos com os filtros selecionados.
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
