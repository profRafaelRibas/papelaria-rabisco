# 📦 Tutorial: Renderização dinâmica com listas de produtos em JSON

Em aplicações web de grande porte, as informações que aparecem nas telas (como títulos, preços e imagens de produtos) geralmente são fornecidas por um banco de dados por meio de uma API. Durante o desenvolvimento e a prototipagem local, é uma excelente prática simular este comportamento utilizando arquivos de dados estruturados em formato **JSON (JavaScript Object Notation)**.

Neste tutorial, você aprenderá a:
1. Criar um arquivo de base de dados em formato JSON contendo produtos e propriedades específicas.
2. Importar este arquivo JSON na página principal e filtrar os dados para exibir dinamicamente apenas os produtos marcados como **destaque**.
3. Desenvolver como exercício uma página de listagem completa mostrando todos os itens da base.

---

## 📁 Passo 1: criando a base de dados `produtos.json`

O arquivo JSON funciona como o nosso banco de dados simplificado. As chaves definidas para cada produto devem seguir exatamente as propriedades esperadas pelo nosso componente `CardProdutoProps`.

1. Acesse a raiz do seu projeto.
2. Crie ou modifique um arquivo chamado **`produtos.json`**.
3. Adicione a seguinte estrutura de dados (observe a propriedade `"destaque"`, ela definirá quais itens aparecerão na página principal):

```json
[
  {
    "id": "1",
    "title": "Apontador Escolar",
    "description": "Apontador compacto com reservatório para aparas de lápis.",
    "price": 8.90,
    "imageSrc": "/produtos/Apontador.png",
    "destaque": false
  },
  {
    "id": "2",
    "title": "Borracha Escolar",
    "description": "Borracha macia de alta durabilidade, ideal para apagar sem danificar o papel.",
    "price": 6.50,
    "imageSrc": "/produtos/Borracha Escolar.png",
    "destaque": false
  },
  {
    "id": "3",
    "title": "Caderno Inteligente Pastel",
    "description": "Caderno com discos e folhas reposicionáveis. Capa premium em tons pastel.",
    "price": 89.90,
    "imageSrc": "/produtos/caderno.png",
    "destaque": true
  },
  {
    "id": "4",
    "title": "Kit Canetas Gel - 12 Cores",
    "description": "Escrita macia e cores vibrantes. Inclui cores básicas, pastel e tons neon.",
    "price": 45.00,
    "imageSrc": "/produtos/canetas.png",
    "destaque": true
  },
  {
    "id": "5",
    "title": "Estojo Holográfico Grande",
    "description": "Estojo espaçoso com divisórias organizadoras e acabamento reflexivo.",
    "price": 34.90,
    "imageSrc": "/produtos/estojo.png",
    "destaque": true
  },
  {
    "id": "6",
    "title": "Marcador de Texto Neon",
    "description": "Marcadores com cores neon de alto brilho para destaque de estudos.",
    "price": 14.90,
    "imageSrc": "/produtos/Marcador de Texto.png",
    "destaque": false
  }
]
```

---

## 🛠️ Passo 2: importando e filtrando os produtos na página principal

No Next.js (com o App Router), você pode importar arquivos JSON diretamente para dentro do seu código JavaScript/TypeScript.

Vamos alterar o arquivo da página inicial para que ele leia a base JSON, filtre os itens onde `destaque` é `true` e os desenhe na tela utilizando o método `.map()`.

1. Abra o arquivo **`src/app/page.tsx`**.
2. Substitua o conteúdo pelo código abaixo:

```tsx
import Carrossel from "@/components/Carrossel"
import CardProduto from "@/components/CardProduto"
import products from "../../produtos.json" // Importação direta da nossa base JSON

export default function Home() {
  // 1. Filtragem: Retorna apenas os produtos cujo atributo destaque seja igual a true
  const produtosEmDestaque = products.filter(
    (produto) => produto.destaque === true
  )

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
          Os materiais mais fofos e procurados selecionados para você
        </p>
      </div>

      {/* Grid Responsivo alimentado pelo loop do React */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        
        {/* 2. Loop de Renderização Dinâmica */}
        {produtosEmDestaque.map((produto) => (
          <CardProduto
            key={produto.id} // Elemento obrigatório do React para controle de reconciliação
            id={produto.id}
            title={produto.title}
            description={produto.description}
            price={produto.price}
            imageSrc={produto.imageSrc}
            destaque={produto.destaque}
          />
        ))}

      </div>
    </div>
  )
}
```

---

## 🧐 Entendendo a lógica dos métodos utilizados 🧠

1. **`import products from "../../produtos.json"`**: Traz todos os objetos declarados na lista do arquivo JSON para uma variável do TypeScript chamada `products` (que se comporta como um Array de objetos).
2. **`products.filter(...)`**: O método `.filter()` percorre cada item da lista e cria um novo array contendo apenas os elementos que satisfazem a regra fornecida (neste caso, o item deve ter a propriedade `destaque` estritamente igual a `true`).
3. **`produtosEmDestaque.map(...)`**: O método `.map()` transforma a lista filtrada de objetos em elementos de interface (tags HTML/Componentes JSX) de forma dinâmica. Para cada produto, ele cria uma instância de `<CardProduto />`.
4. **`key={produto.id}`**: Toda lista gerada no React precisa de uma propriedade `key` exclusiva no primeiro nível do componente renderizado. O React utiliza essa chave única para otimizar a atualização visual na tela quando itens são adicionados ou alterados, evitando re-renderizações desnecessárias.

---

## 📝 Exercício prático: vitrine de todos os produtos

Para consolidar as técnicas aprendidas, o seu objetivo é criar uma nova página em seu projeto para listar **todos os produtos** contidos na base JSON, sem a aplicação do filtro de destaques.

### Instruções para o exercício:

1. **Estrutura de rota**: No Next.js (App Router), as páginas são criadas dentro de pastas que definem o endereço URL. Crie a pasta `produtos` dentro de `src/app/`. Em seguida, crie o arquivo **`page.tsx`** dentro dela. O caminho do arquivo será: `src/app/produtos/page.tsx`.
2. **Importação**: No novo arquivo, importe o componente `CardProduto` e a lista `produtos.json` (atente-se para o caminho relativo correto do arquivo JSON).
3. **Renderização direta**: Renderize a lista completa de produtos diretamente usando o método `.map()`, sem utilizar o filtro `.filter()`.
4. **Layout**: Estruture a página com um cabeçalho próprio da vitrine (ex: "Nossos Produtos") e utilize a mesma estrutura de grid responsiva para que a exibição se comporte bem em computadores e celulares.

---

## 📂 Material de apoio: passo a passo para a criação da página de produtos

Se você encontrou dificuldades na execução do exercício prático ou deseja validar a sua solução, acompanhe o passo a passo a seguir para construir a página de vitrine completa de produtos de forma profissional.

### 1. Criando a estrutura de diretórios e arquivos
No Next.js (App Router), a URL `/produtos` é mapeada diretamente a partir da organização física de arquivos dentro do diretório `src/app/`.

1. Crie uma pasta chamada **`produtos`** dentro do diretório `src/app/`.
2. Dentro da pasta recém-criada, crie um arquivo chamado **`page.tsx`**.
3. O caminho final do arquivo de rota deverá ser exatamente: **`src/app/produtos/page.tsx`**.

### 2. Importando as dependências necessárias
Para este arquivo, precisaremos de duas importações básicas:
* O componente visual **`CardProduto`**, que desenha cada card de forma individualizada.
* A base de dados estruturada **`produtos.json`**. Lembre-se de calcular o caminho relativo correto (três níveis acima: `../../../produtos.json`).

### 3. Implementando o mapeamento dinâmico sem filtros
Diferente da página inicial (`src/app/page.tsx`), onde filtramos os produtos em destaque, na página de vitrine completa leremos o array original importado direto do arquivo JSON e realizaremos o mapeamento pelo método `.map()` diretamente.

### 4. Definindo a grade de exibição responsiva (Grid CSS)
Para dispor os produtos na tela de forma harmoniosa tanto em celulares quanto em monitores amplos:
* Usamos um contêiner de largura máxima (`max-w-7xl mx-auto`) para evitar que os cards fiquem espalhados excessivamente em monitores ultra-wide.
* Aplicamos recuos laterais responsivos (`px-4 sm:px-6 lg:px-36`) para garantir um visual limpo em telas menores, mantendo o recuo estético original em computadores.
* Estruturamos o grid responsivo (`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6`) que exibe 1 coluna no celular, 2 em telas médias-pequenas, 3 em telas médias e 4 em telas largas.

### 5. Código-fonte completo da página de produtos (`src/app/produtos/page.tsx`)

Copie e examine o código estruturado abaixo:

```tsx
import CardProduto from "@/components/CardProduto";
import products from "../../../produtos.json";

export default function Produtos() {
  return (
    // Recuos laterais responsivos (px-4 no mobile, escalando para px-36 em telas grandes)
    <div className="w-full min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-36">
      
      {/* Contêiner de limite de largura máxima centralizado */}
      <div className="max-w-7xl mx-auto">
        
        {/* Cabeçalho de Introdução da Vitrine */}
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Produtos da Papelaria Rabisco
          </h1>
          <p className="max-w-2xl text-slate-600 mx-auto md:mx-0">
            Encontre todos os itens disponíveis na nossa loja, com preços e descrições completas.
          </p>
        </header>

        {/* Grade de Layout Responsiva */}
        <section className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
            
            {/* Mapeamento dinâmico sem aplicação de filtros */}
            {products.map((product) => (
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
        </section>

      </div>
    </div>
  );
}
```

---

Este passo a passo consolida os conceitos fundamentais de roteamento baseado em pastas do Next.js e manipulação dinâmica de coleções de dados estruturadas, garantindo um código em conformidade com as regras de renderização limpa do React 19. 💻
