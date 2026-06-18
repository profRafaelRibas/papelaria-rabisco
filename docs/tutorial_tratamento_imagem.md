# Tutorial de tratamento de erro no carregamento de imagens no CardProduto

Este tutorial descreve a abordagem técnica utilizada para tratar falhas no carregamento de imagens no componente `CardProduto`. O objetivo é assegurar que a interface permaneça consistente e visualmente agradável, mesmo quando uma imagem de produto estiver ausente no banco de dados ou falhar ao ser carregada no navegador do usuário.

## 1. Contexto técnico

O componente `CardProduto` exibe informações detalhadas de um produto, incluindo seu preço, título, descrição e imagem. Em sistemas reais, podem ocorrer dois cenários problemáticos relacionados às imagens dos produtos:
1. **Ausência da imagem no cadastro**: O produto é cadastrado temporariamente sem imagem, tornando o atributo correspondente no banco de dados opcional.
2. **Falha de carregamento em tempo de execução**: A URL da imagem está corrompida, o servidor de arquivos está indisponível ou ocorrem erros de conexão durante a requisição da mídia.

Para resolver essas falhas, foi desenvolvida uma lógica de substituição automática (fallback) que exibe uma imagem padrão de placeholder (`/produtos/placeholder.png`) nesses cenários.

## 2. Conversão para Client Component

Para monitorar eventos dinâmicos ocorridos no navegador (como a falha de download de uma imagem) e manipular o estado do componente em tempo de execução, é necessário converter o componente `CardProduto` em um Client Component. 

Isso é realizado adicionando a diretiva `"use client"` na primeira linha do arquivo:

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
```

## 3. Ajuste da tipagem das propriedades

A interface de propriedades (`CardProdutoProps`) definia `imageSrc` como um campo obrigatório. Para suportar produtos que não possuem imagem cadastrada, o campo foi alterado para opcional adicionando o caractere `?` na definição:

```typescript
interface CardProdutoProps {
  id: string | number;
  title: string;
  description: string;
  price: number;
  imageSrc?: string; // Propriedade opcional
  destaque?: boolean;
}
```

## 4. Conceitos fundamentais do React: hooks, useState e useEffect

Para programar interações dinâmicas e gerenciar mudanças no comportamento dos componentes no lado do cliente, o React utiliza funções específicas conhecidas como Hooks. Abaixo estão explicados os conceitos dos recursos utilizados nesta implementação, juntamente com analogias para facilitar a compreensão.

### O que é um hook?
Os Hooks (do inglês, ganchos) são funções especiais do React que permitem conectar os componentes funcionais a recursos do ciclo de vida e gerenciamento de dados da biblioteca. Um componente funcional clássico é apenas uma função pura que recebe propriedades e retorna interface estática. Os Hooks servem como extensores que fornecem comportamento dinâmico aos componentes.

> [!NOTE]
> **Analogia prática**: Imagine um boneco modular de montar. Por si só, o boneco é uma estrutura estática. No entanto, se você acoplar acessórios nas conexões padrão dele — como uma lanterna funcional ou rodas articuladas —, ele passa a ter novas capacidades e comportamentos. Os Hooks são como esses acessórios acopláveis: eles estendem as funções simples do React com recursos avançados.

### O que é o useState?
O `useState` é o Hook responsável por armazenar informações na memória local do componente que podem mudar ao longo do tempo. Quando atualizamos o valor de uma variável declarada com `useState`, o React automaticamente detecta a mudança e renderiza (redesenha) o componente na tela do usuário para refletir as novas informações.

O `useState` retorna duas coisas em um array:
1. A variável que contém o valor atual do estado.
2. A função modificadora que deve ser usada para atualizar esse valor.

> [!NOTE]
> **Analogia prática**: Pense em um painel eletrônico de senha de um consultório. O painel possui duas partes fundamentais: o visor digital que exibe o número atual (o valor do estado) e um controle remoto com botões utilizado pela recepção para trocar o número (a função modificadora). Quando o botão de alteração é pressionado, o visor redesenha instantaneamente a tela com o novo número de chamada. O `useState` fornece o visor e o controle remoto para gerenciar esse dado.

### O que é o useEffect?
O `useEffect` é o Hook utilizado para executar ações ou sincronizações adicionais que ocorrem como resposta a eventos no ciclo de vida do componente ou a alterações de valores específicos. Ele garante que o componente reaja a mudanças externas ou internas sem interromper o fluxo principal de renderização.

O `useEffect` aceita dois argumentos:
1. Uma função contendo a lógica a ser executada.
2. Um array de dependências que lista quais variáveis devem ser monitoradas. A função interna será reexecutada apenas se algum valor contido nesse array sofrer alteração.

> [!NOTE]
> **Analogia prática**: Pense em um sensor de presença inteligente instalado em um corredor residencial. O sensor monitora a área e permanece inativo na maior parte do tempo. Apenas quando detecta movimento na região configurada (as variáveis de dependência), ele envia um sinal para acionar as lâmpadas (a função de ação). O `useEffect` atua de forma similar: ele observa as variáveis do array e executa sua lógica apenas quando há mudanças nesses dados.

---

## 5. Gerenciamento do estado da imagem

Dentro do componente, foi introduzido um estado local denominado `imgSrc` para gerenciar a URL ativa da imagem exibida.

* **Inicialização**: O estado é inicializado com a propriedade `imageSrc` recebida. Caso o valor seja nulo, indefinido ou uma string vazia, o estado adota o caminho do placeholder padrão (`/produtos/placeholder.png`).
* **Sincronização**: Para garantir que o card responda a eventuais mudanças dinâmicas na propriedade `imageSrc` (por exemplo, em uma filtragem ou reordenação de produtos sem recarregamento de página), utiliza-se o hook `useEffect` para atualizar o estado local sempre que a propriedade externa for modificada.

```tsx
export default function CardProduto({
  title,
  description,
  price,
  imageSrc,
  id,
  destaque
}: CardProdutoProps) {
  // Estado local com inicialização de fallback
  const [imgSrc, setImgSrc] = useState<string>(imageSrc || "/produtos/placeholder.png");
  const imgRef = useRef<HTMLImageElement>(null);

  // Sincronização com alterações da propriedade externa
  useEffect(() => {
    setImgSrc(imageSrc || "/produtos/placeholder.png");
  }, [imageSrc]);

  // Corrige a condição de corrida de hidratação na Vercel (onde a imagem falha antes do JS carregar)
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth === 0) {
      setImgSrc("/produtos/placeholder.png");
    }
  }, []);
  
  // ... restante da lógica do componente
}
```

---

## 6. Utilização do evento onError no componente Image e tratamento de hidratação

O componente `<Image>` do Next.js fornece uma propriedade nativa chamada `onError`. Esta propriedade recebe um callback executado quando o navegador detecta uma falha na requisição da imagem de origem após a inicialização do React.

No entanto, em ambientes de produção como a Vercel, a página HTML gerada pelo servidor (SSR) é carregada muito rapidamente. Isso faz com que o navegador tente baixar a imagem e falhe antes mesmo do JavaScript do React terminar de baixar e executar a hidratação (hydration) no cliente. Quando a hidratação ocorre, o evento `error` nativo já foi disparado e perdido pelo React, impedindo que o callback `onError` seja executado.

Para solucionar essa condição de corrida, utilizamos uma referência `useRef` e uma verificação imediata no hook `useEffect` de montagem. O `useEffect` é acionado no cliente assim que a hidratação é finalizada. Nesse momento, verificamos se o elemento de imagem já completou seu fluxo de carregamento (`complete`) e se o tamanho natural do arquivo é zero (`naturalWidth === 0`), o que indica uma falha de download prévia à hidratação.

Ao detectar a falha em qualquer um dos cenários, atualizamos o estado local `imgSrc` para a URL da imagem de placeholder:

```tsx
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
```

---

## 7. Validação e testes

Para testar a implementação no ambiente de desenvolvimento, foi adicionada uma massa de dados simulada no arquivo `produtos.json`:

```json
  {
    "id": "7",
    "title": "Lápis de Escrever de Teste (Sem Imagem)",
    "description": "Produto de teste para verificar a ausência de caminho de imagem no JSON.",
    "price": 2.50,
    "destaque": false
  },
  {
    "id": "8",
    "title": "Corretivo Escolar de Teste (Imagem Inválida)",
    "description": "Produto de teste para verificar o comportamento de fallback após erro de carregamento da imagem.",
    "price": 5.90,
    "imageSrc": "/produtos/imagem-invalida-teste.png",
    "destaque": false
  }
```

### Comportamento esperado
1. O produto de ID `7` não envia a propriedade `imageSrc` para o componente. A verificação lógica do estado local detecta a ausência do valor e renderiza imediatamente o arquivo `/produtos/placeholder.png`.
2. O produto de ID `8` tenta inicialmente carregar o arquivo inexistente `/produtos/imagem-invalida-teste.png`. O navegador gera uma falha de carregamento (geralmente um erro HTTP 404), o que dispara o manipulador `onError` e substitui o caminho pelo placeholder padrão de forma transparente para o usuário final.
