# 🖼️ Tutorial de capturas de tela automatizadas em cards de projetos

Este tutorial destina-se a orientar o corpo docente sobre como explicar e apoiar os alunos na implementação de capturas de tela (screenshots) automatizadas nos cards de exibição de projetos. Essa funcionalidade permite exibir o visual do site desenvolvido por cada estudante de forma dinâmica, consumindo a URL de publicação (deploy) na Vercel ou plataformas similares.

O tutorial cobre os aspectos de integração com serviços de terceiros, controle de estado de carregamento de recursos e estratégias robustas de tratamento de erro no React.

---

## 🧠 Funcionamento do serviço de capturas de tela

O método mais eficiente para obter capturas de tela de sites de forma automatizada sem a necessidade de infraestrutura de servidores própria é a utilização de APIs de terceiros especializadas. Neste projeto, o padrão de desenvolvimento adota o **Eleventy Screenshot Service**, uma ferramenta pública e gratuita mantida pela comunidade de software livre do gerador estático Eleventy.

### Como a API opera
A API funciona recebendo a URL do site de destino diretamente no endereço de requisição da imagem, seguindo o padrão de rota:

`https://v1.screenshot.11ty.dev/{URL_DO_DEPLOY_CODIFICADA}/{TAMANHO}/`

* **`URL_DO_DEPLOY_CODIFICADA`**: O link do deploy do aluno tratado pela função nativa do JavaScript `encodeURIComponent(url)`. Isso converte caracteres especiais como `/` e `:` para evitar erros de sintaxe na URL da API.
* **`TAMANHO`**: Define a dimensão da captura de tela retornada. Os parâmetros suportados são `small` (pequeno), `medium` (médio, recomendado para cards) e `large` (grande).

> **💡 Nota de arquitetura:** Na primeira requisição para uma URL específica, o servidor da API iniciará uma instância de navegador em segundo plano para renderizar o site e salvar a captura. Por esse motivo, a primeira requisição pode demorar alguns segundos a mais. As requisições seguintes utilizam cache em disco do próprio serviço, retornando a imagem de forma instantânea.

---

## 🛠️ Passo 1: configurando os estados no React

Para evitar que o usuário visualize imagens quebradas ou containers em branco durante a latência de captura da API, é necessário gerenciar os estados de ciclo de vida do carregamento do elemento de imagem.

Utilizamos dois estados locais via hook `useState`:
1. **`imageLoaded`**: Identifica se a imagem terminou de ser baixada da API. Começa como `false`.
2. **`imageError`**: Identifica se ocorreu falha ao renderizar a imagem da API (seja por queda de conexão, link de deploy quebrado ou tempo limite excedido). Começa como `false`.

```tsx
const [imageLoaded, setImageLoaded] = useState(false)
const [imageError, setImageError] = useState(false)
```

---

## 🎨 Passo 2: estruturando o esqueleto de carregamento com Tailwind CSS

A experiência do usuário (UX) é aprimorada quando implementamos um esqueleto de carregamento (skeleton). Enquanto a imagem é gerada e processada pela API (ou seja, enquanto `imageLoaded` for igual a `false`), exibimos uma caixa com animação de pulsação sutil na tela.

Para aplicar a animação e o carregamento suave, utilizamos a tag `<img>` nativa do HTML com propriedades de monitoramento de eventos:

```tsx
{/* 1. Elemento de carregamento de esqueleto (Skeleton) */}
{!imageLoaded && (
  <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse">
    {/* Ícone de carregamento ou logotipo do projeto */}
    <IconComponent className="h-6 w-6 text-slate-400 animate-bounce" />
  </div>
)}

{/* 2. Tag de imagem responsável por realizar a requisição à API */}
<img
  src={`https://v1.screenshot.11ty.dev/${encodeURIComponent(aluno.deploy)}/medium/`}
  alt={`Captura de tela do projeto de ${aluno.aluno}`}
  className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
    imageLoaded ? "opacity-100" : "opacity-0"
  }`}
  onLoad={() => setImageLoaded(true)}
  onError={() => setImageError(true)}
  loading="lazy"
/>
```

### Detalhes técnicos do código:
* **`onLoad={() => setImageLoaded(true)}`**: Disparado assim que os dados binários da imagem são recebidos por completo. O estado `imageLoaded` passa a ser `true`, o que remove o esqueleto e transiciona a opacidade da imagem para `100` via Tailwind CSS.
* **`onError={() => setImageError(true)}`**: Caso a API responda com erro (status HTTP diferente de 200) ou a rede falhe, este evento é acionado, permitindo substituir a visualização por um layout alternativo (fallback).
* **`loading="lazy"`**: Instrução nativa do navegador que posterga o carregamento da imagem até que o card esteja próximo da área de visualização da tela (viewport), diminuindo o consumo de dados da rede e o processamento inicial da página.

---

## ⚠️ Passo 3: tratando erros e definindo o fallback visual

Se a imagem falhar (`imageError` igual a `true`) ou se o aluno não tiver fornecido uma URL de deploy válida (`!hasDeploy`), o componente deve acionar uma alternativa visual segura de substituição (fallback).

Nesta circunstância, removemos a tag de imagem e exibimos um contêiner estilizado com um gradiente CSS de fundo e um ícone temático correspondente à categoria do projeto do estudante:

```tsx
{/* Condicional de fallback visual */}
{(!hasDeploy || imageError) && (
  <div className={`h-full w-full bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
    <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
      <IconComponent className="h-8 w-8 text-white" />
    </div>
  </div>
)}
```

---

## 📂 Código-fonte de referência para o professor

Abaixo está estruturado o código completo de um componente React com TypeScript demonstrando a arquitetura recomendada para a renderização do card com miniatura:

```tsx
"use client"

import { useState } from "react"
import { ExternalLink, Code2, Globe } from "lucide-react"

// Interface dos dados recebidos do aluno
interface Aluno {
  id: string;
  aluno: string;
  repositorio: string;
  deploy: string;
}

interface CardAlunoProps {
  aluno: Aluno;
}

export default function CardAluno({ aluno }: CardAlunoProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  const hasDeploy = !!aluno.deploy
  const hasRepo = !!aluno.repositorio

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden max-w-sm w-full">
      
      {/* Container da miniatura do projeto */}
      <div className="h-44 w-full bg-slate-100 relative overflow-hidden border-b border-slate-100">
        
        {/* Caso não tenha deploy ou aconteça erro de carregamento: exibe gradiente de fallback */}
        {(!hasDeploy || imageError) && (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
              <Globe className="h-8 w-8 text-white animate-pulse" />
            </div>
          </div>
        )}

        {/* Renderização da captura de tela dinâmica */}
        {hasDeploy && !imageError && (
          <>
            {/* Esqueleto de carregamento visualizado antes da conclusão do download */}
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-200 animate-pulse">
                <Globe className="h-6 w-6 text-slate-400 animate-bounce" />
              </div>
            )}
            
            <img
              src={`https://v1.screenshot.11ty.dev/${encodeURIComponent(aluno.deploy)}/medium/`}
              alt={`Captura de tela do projeto de ${aluno.aluno}`}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              loading="lazy"
            />
          </>
        )}
      </div>

      {/* Conteúdo descritivo do card */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase">
            ID: {aluno.id}
          </span>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight mt-1 line-clamp-1">
            Projeto de {aluno.aluno}
          </h3>
        </div>

        {/* Botões de navegação */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100">
          {hasRepo ? (
            <a
              href={aluno.repositorio}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200/50 transition-colors"
            >
              <Code2 className="h-4 w-4" />
              <span>Código</span>
            </a>
          ) : (
            <div className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 text-slate-300 text-xs font-semibold rounded-lg border border-slate-100 cursor-not-allowed">
              <Code2 className="h-4 w-4" />
              <span>Privado</span>
            </div>
          )}

          {hasDeploy ? (
            <a
              href={aluno.deploy}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Visualizar</span>
            </a>
          ) : (
            <div className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-50 text-slate-300 text-xs font-semibold rounded-lg border border-slate-100 cursor-not-allowed">
              <ExternalLink className="h-4 w-4" />
              <span>Indisponível</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
```

---

## 💡 Recomendações pedagógicas para orientação dos alunos

Ao abordar este conteúdo com a turma, é recomendável estruturar o aprendizado focando nos seguintes pilares conceituais:

1. **Codificação de caracteres em URLs**: Explique a necessidade da função `encodeURIComponent`. Demonstre como caracteres como `/`, `?` e `:` modificam o comportamento de caminhos de rede e como a função os converte de maneira segura.
2. **Tratamento de erros assíncronos**: Discuta que recursos de rede (imagens, dados de APIs) nem sempre estarão disponíveis. Mostre que tratar o erro com um fallback de design é a diferença entre uma aplicação com comportamento esperado e uma aplicação instável.
3. **Desempenho e Lazy Loading**: Ensine aos alunos o conceito de carregamento sob demanda. Explique que o carregamento preguiçoso (`loading="lazy"`) poupa banda e acelera o processamento inicial da página para o usuário.
