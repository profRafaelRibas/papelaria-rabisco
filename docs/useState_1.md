# Guia prático: criação de projeto Next.js e exercícios para treino do hook useState

Este tutorial guiará você na criação de um projeto Next.js do zero, na estruturação de uma página inicial com navegação e na implementação de cinco exercícios práticos de complexidade gradativa para o aprendizado e domínio do hook `useState` do React com TypeScript e Tailwind CSS.

---

## 1. Criar o novo projeto Next.js

Para iniciar, execute o comando de criação do Next.js no terminal do seu sistema operacional. Acesse a pasta onde deseja salvar o projeto e rode o seguinte comando:

```bash
npx create-next-app@latest meu-projeto-useState
```

Durante o processo de configuração no terminal, selecione as seguintes opções padrão:

* **Would you like to use TypeScript?** › Yes
* **Would you like to use ESLint?** › Yes
* **Would you like to use Tailwind CSS?** › Yes
* **Would you like to use `src/` directory?** › Yes
* **Would you like to use App Router? (recommended)** › Yes
* **Would you like to customize the default import alias (@/*)?** › No

Após o término da instalação das dependências, navegue para o diretório criado e inicie o servidor de desenvolvimento local:

```bash
cd meu-projeto-useState
npm run dev
```

Abra o navegador no endereço `http://localhost:3000` para visualizar a estrutura padrão em execução.

---

## 2. Configurar a página inicial de navegação

Para organizar os exercícios e permitir a navegação entre eles, substitua o arquivo da página principal por um painel de controle contendo links rápidos.

Abra o arquivo **`src/app/page.tsx`** e substitua todo o código padrão pelo seguinte conteúdo:

```tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl w-full text-center space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
            Treinamento prático de useState
          </h1>
          <p className="text-slate-400 text-lg">
            Selecione um dos exercícios abaixo para abrir a respectiva página e testar o funcionamento dos estados no React.
          </p>
        </div>

        <nav className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <Link
            href="/exercicio1"
            className="p-5 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition-all text-left group"
          >
            <h2 className="text-lg font-bold text-blue-400 group-hover:text-blue-300">
              Exercício 1: contador simples
            </h2>
            <p className="text-sm text-slate-450 mt-1">
              Incremento de valor ao clicar em uma imagem. Análise da diferença entre variáveis locais e variáveis de estado.
            </p>
          </Link>

          <Link
            href="/exercicio2"
            className="p-5 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition-all text-left group"
          >
            <h2 className="text-lg font-bold text-blue-400 group-hover:text-blue-300">
              Exercício 2: caixa de texto
            </h2>
            <p className="text-sm text-slate-450 mt-1">
              Atualização de string em tempo real com contador de caracteres baseado em entradas de teclado.
            </p>
          </Link>

          <Link
            href="/exercicio3"
            className="p-5 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition-all text-left group"
          >
            <h2 className="text-lg font-bold text-blue-400 group-hover:text-blue-300">
              Exercício 3: interruptor visual
            </h2>
            <p className="text-sm text-slate-450 mt-1">
              Uso de estados booleanos para ligar e desligar um componente visual e modificar estilos CSS condicionalmente.
            </p>
          </Link>

          <Link
            href="/exercicio4"
            className="p-5 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition-all text-left group"
          >
            <h2 className="text-lg font-bold text-blue-400 group-hover:text-blue-300">
              Exercício 4: painel de cores
            </h2>
            <p className="text-sm text-slate-450 mt-1">
              Restrição de valores de estado utilizando uniões literais (Union Types) do TypeScript.
            </p>
          </Link>

          <Link
            href="/exercicio5"
            className="p-5 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition-all text-left group md:col-span-2"
          >
            <h2 className="text-lg font-bold text-blue-400 group-hover:text-blue-300 text-center md:text-left">
              Exercício 5: lista de tarefas
            </h2>
            <p className="text-sm text-slate-450 mt-1 text-center md:text-left">
              Adição e exclusão de itens em um estado do tipo array de objetos, respeitando o princípio de imutabilidade.
            </p>
          </Link>
        </nav>
      </div>
    </main>
  );
}
```

---

## 3. Exercício 1: contador simples com imagem

Neste exercício, criaremos um contador numérico associado ao clique em uma imagem. Primeiramente, testaremos um código utilizando variáveis locais clássicas para entender o problema da renderização no React. Em seguida, implementaremos a solução correta com `useState`.

### Lógica inicial sem o uso de `useState`

Crie uma pasta chamada `exercicio1` dentro do diretório `src/app/`. Em seguida, dentro dela, crie o arquivo `page.tsx`. O caminho final do arquivo deve ser: `src/app/exercicio1/page.tsx`.

Adicione o código abaixo, que tenta atualizar o contador utilizando uma variável local simples do JavaScript:

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";

export default function Exercicio1() {
  // Variável local convencional
  let contador = 0;

  function incrementar() {
    contador++;
    console.log("Valor do contador no console:", contador);
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 space-y-6">
      <Link href="/" className="text-sm text-blue-400 hover:underline">
        ← Voltar para a página inicial
      </Link>

      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col items-center space-y-6 max-w-sm w-full text-center">
        <h1 className="text-xl font-bold">Exercício 1: contador sem useState</h1>
        
        {/* Clique na imagem executa a função que modifica a variável local */}
        <div 
          onClick={incrementar}
          className="relative w-32 h-32 cursor-pointer border-2 border-slate-650 hover:border-blue-500 rounded-lg overflow-hidden transition-all bg-slate-700 flex items-center justify-center"
        >
          <Image 
            src="/next.svg"
            alt="Logotipo Next.js"
            width={80}
            height={80}
            className="dark:invert object-contain p-2"
          />
        </div>

        <div className="space-y-2">
          <p className="text-slate-400">Cliques registrados na tela:</p>
          <span className="text-4xl font-extrabold text-white">{contador}</span>
        </div>
      </div>
    </main>
  );
}
```

#### Testando o comportamento
1. Salve o arquivo e acesse `http://localhost:3000/exercicio1` no navegador.
2. Abra o terminal do desenvolvedor no seu navegador (pressionando a tecla `F12` e selecionando a aba **Console**).
3. Clique repetidas vezes na imagem do logotipo.

Observe o comportamento: no console do navegador, o valor é incrementado sequencialmente a cada clique, mas o número renderizado na interface visual permanece travado em `0`.

<!-- [INSERIR PRINT: console do navegador exibindo os logs com o valor do contador subindo, enquanto a tela do navegador continua exibindo o número 0] -->

---

### Entendendo os conceitos do `useState`

O problema observado ocorre porque o React não monitora variáveis locais comuns para fins de atualização de interface. 

Quando um componente é renderizado na tela, o React executa a função do componente, gera o HTML correspondente e o insere na árvore DOM. Se modificamos uma variável interna como `let contador = 0`, a memória do computador muda, mas o React não tem conhecimento dessa alteração e não atualiza o DOM automaticamente.

Para resolver este problema, utilizamos o hook **`useState`**. Ele é uma função nativa da biblioteca do React que permite a associação de dados persistentes ao ciclo de vida do componente.

#### A sintaxe do hook
```tsx
const [estado, funcaoModificadora] = useState(valorInicial);
```

1. **`estado`** (leitura): a variável que guarda o valor atual do estado. Ela é estática durante a renderização corrente.
2. **`funcaoModificadora`** (escrita): a função que utilizamos para definir um novo valor para o estado. Chamar essa função faz duas ações fundamentais:
   - Substitui o valor do estado pelo novo argumento fornecido.
   - Solicita ao React que re-renderize o componente para processar a mudança visual.
3. **`valorInicial`**: o valor que o estado assumirá assim que o componente for exibido na tela pela primeira vez.

---

### Lógica corrigida com o uso de `useState`

Para corrigir o comportamento, precisamos importar o `useState` do React e reestruturar a declaração da variável. Substitua o código do arquivo `src/app/exercicio1/page.tsx` pelo código a seguir:

```tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Exercicio1() {
  // Inicialização do estado numérico com valor inicial igual a 0
  const [contador, setContador] = useState<number>(0);

  function incrementar() {
    // Atualização correta do estado através da função modificadora
    setContador(contador + 1);
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 space-y-6">
      <Link href="/" className="text-sm text-blue-400 hover:underline">
        ← Voltar para a página inicial
      </Link>

      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col items-center space-y-6 max-w-sm w-full text-center">
        <h1 className="text-xl font-bold">Exercício 1: contador com useState</h1>
        
        {/* Clique na imagem aciona a função de incremento */}
        <div 
          onClick={incrementar}
          className="relative w-32 h-32 cursor-pointer border-2 border-slate-650 hover:border-blue-500 rounded-lg overflow-hidden transition-all bg-slate-700 flex items-center justify-center"
        >
          <Image 
            src="/next.svg"
            alt="Logotipo Next.js"
            width={80}
            height={80}
            className="dark:invert object-contain p-2"
          />
        </div>

        <div className="space-y-2">
          <p className="text-slate-400">Cliques registrados na tela:</p>
          <span className="text-4xl font-extrabold text-blue-400">{contador}</span>
        </div>
      </div>
    </main>
  );
}
```

#### Testando o comportamento atualizado
1. Salve as alterações e atualize a página.
2. Clique na imagem.

Observe que o contador exibido na interface agora atualiza imediatamente a cada clique efetuado. O React detectou a chamada de `setContador`, alterou o valor persistido na memória do componente, renderizou novamente o HTML necessário e atualizou o elemento correspondente no navegador de forma otimizada.

<!-- [INSERIR PRINT: tela atualizada do Exercício 1 com o contador de cliques exibindo o número incrementado após interações] -->

---

## 4. Exercício 2: caixa de texto com atualização síncrona

Neste exercício, utilizaremos o `useState` para criar um campo de texto cujo valor digitado é replicado de forma dinâmica em outra área da tela, acompanhado do número total de caracteres digitados no momento.

Crie o arquivo **`src/app/exercicio2/page.tsx`** e adicione a estrutura completa:

```tsx
"use client";

import { useState, ChangeEvent } from "react";
import Link from "next/link";

export default function Exercicio2() {
  // Inicialização do estado de string com um texto vazio
  const [texto, setTexto] = useState<string>("");

  function lidarComMudanca(evento: ChangeEvent<HTMLInputElement>) {
    // Captura o valor digitado no input e atualiza o estado correspondente
    setTexto(evento.target.value);
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 space-y-6">
      <Link href="/" className="text-sm text-blue-400 hover:underline">
        ← Voltar para a página inicial
      </Link>

      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col space-y-6 max-w-md w-full">
        <h1 className="text-xl font-bold text-center">Exercício 2: caixa de texto em tempo real</h1>

        <div className="space-y-2">
          <label htmlFor="input-texto" className="text-sm text-slate-450 block">
            Digite alguma frase abaixo:
          </label>
          <input
            id="input-texto"
            type="text"
            value={texto}
            onChange={lidarComMudanca}
            placeholder="Digite aqui..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="p-4 bg-slate-750 rounded-lg border border-slate-700 space-y-3">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Texto digitado:</p>
            <p className="text-lg font-semibold text-white break-all min-h-[1.75rem]">
              {texto || <span className="text-slate-500 italic text-base">Nenhum texto digitado ainda</span>}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-700 flex justify-between text-xs text-slate-400">
            <span>Total de caracteres:</span>
            <span className="font-mono text-blue-450 font-bold">{texto.length}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
```

---

## 5. Exercício 3: interruptor de status visual

Este exercício ensina a manipular valores booleanos (`true` ou `false`) para alternar a exibição física de elementos e classes de estilização CSS a partir da interação do usuário.

Crie o arquivo **`src/app/exercicio3/page.tsx`** e insira o código:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Exercicio3() {
  // Inicialização de estado booleano com valor inicial desligado (false)
  const [estaLigado, setEstaLigado] = useState<boolean>(false);

  function alternarInterruptor() {
    // Inverte o valor booleano atual utilizando a negação lógico
    setEstaLigado(valorAnterior => !valorAnterior);
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 space-y-6">
      <Link href="/" className="text-sm text-blue-400 hover:underline">
        ← Voltar para a página inicial
      </Link>

      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col items-center space-y-6 max-w-sm w-full text-center">
        <h1 className="text-xl font-bold">Exercício 3: interruptor visual</h1>

        {/* Painel que muda de cor de acordo com o estado do interruptor */}
        <div
          className={`w-32 h-32 rounded-full border-4 transition-all duration-300 flex items-center justify-center shadow-lg ${
            estaLigado
              ? "bg-yellow-450 border-yellow-300 shadow-yellow-500/20"
              : "bg-slate-700 border-slate-600 shadow-black/30"
          }`}
        >
          <span className={`text-4xl select-none transition-transform duration-300 ${estaLigado ? "scale-110" : "scale-100"}`}>
            {estaLigado ? "💡" : "🔌"}
          </span>
        </div>

        <div className="space-y-4 w-full">
          <div>
            <p className="text-slate-400 text-sm">O status atual do sistema é:</p>
            <span className={`text-lg font-bold ${estaLigado ? "text-yellow-400" : "text-slate-450"}`}>
              {estaLigado ? "LIGADO" : "DESLIGADO"}
            </span>
          </div>

          <button
            onClick={alternarInterruptor}
            className={`w-full py-2.5 rounded-lg font-semibold transition-all border ${
              estaLigado
                ? "bg-yellow-550 hover:bg-yellow-500 text-slate-900 border-yellow-400"
                : "bg-slate-700 hover:bg-slate-650 text-white border-slate-600"
            }`}
          >
            {estaLigado ? "Desligar dispositivo" : "Ligar dispositivo"}
          </button>
        </div>
      </div>
    </main>
  );
}
```

---

## 6. Exercício 4: painel de cores com restrição de valores em TypeScript

Neste exercício, exploraremos o poder do TypeScript ao definir uma tipagem estrita para o `useState`. Em vez de aceitar qualquer string arbitrária, o estado aceitará apenas um grupo predefinido de valores possíveis (Union Types).

Crie o arquivo **`src/app/exercicio4/page.tsx`** e adicione o código abaixo:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";

// Definição das opções estritas aceitas pelo sistema
type OpcaoCor = "vermelho" | "verde" | "azul" | "cinza";

export default function Exercicio4() {
  // Inicialização do estado tipado com a união literal e valor padrão "cinza"
  const [corSelecionada, setCorSelecionada] = useState<OpcaoCor>("cinza");

  // Dicionário para traduzir a cor selecionada em classes Tailwind CSS
  const coresCSS: Record<OpcaoCor, string> = {
    vermelho: "bg-red-600 border-red-500 text-red-200",
    verde: "bg-emerald-600 border-emerald-500 text-emerald-200",
    azul: "bg-blue-600 border-blue-500 text-blue-200",
    cinza: "bg-slate-700 border-slate-650 text-slate-300",
  };

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 space-y-6">
      <Link href="/" className="text-sm text-blue-400 hover:underline">
        ← Voltar para a página inicial
      </Link>

      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col items-center space-y-6 max-w-md w-full text-center">
        <h1 className="text-xl font-bold">Exercício 4: painel com Union Types</h1>

        {/* Caixa de exibição que reage à cor armazenada no estado */}
        <div
          className={`w-full py-8 px-4 rounded-xl border-2 transition-all duration-350 ${coresCSS[corSelecionada]}`}
        >
          <p className="text-xs uppercase tracking-wider opacity-85">Estado atual:</p>
          <p className="text-2xl font-black capitalize mt-1">{corSelecionada}</p>
        </div>

        {/* Conjunto de botões seletores */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <button
            onClick={() => setCorSelecionada("vermelho")}
            className={`py-2 px-3 rounded-lg text-sm font-semibold border transition-all ${
              corSelecionada === "vermelho"
                ? "bg-red-650 text-white border-red-500 ring-2 ring-red-400/30"
                : "bg-slate-750 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
          >
            Vermelho
          </button>

          <button
            onClick={() => setCorSelecionada("verde")}
            className={`py-2 px-3 rounded-lg text-sm font-semibold border transition-all ${
              corSelecionada === "verde"
                ? "bg-emerald-650 text-white border-emerald-500 ring-2 ring-emerald-400/30"
                : "bg-slate-750 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
          >
            Verde
          </button>

          <button
            onClick={() => setCorSelecionada("azul")}
            className={`py-2 px-3 rounded-lg text-sm font-semibold border transition-all ${
              corSelecionada === "azul"
                ? "bg-blue-650 text-white border-blue-500 ring-2 ring-blue-400/30"
                : "bg-slate-750 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
          >
            Azul
          </button>

          <button
            onClick={() => setCorSelecionada("cinza")}
            className={`py-2 px-3 rounded-lg text-sm font-semibold border transition-all ${
              corSelecionada === "cinza"
                ? "bg-slate-650 text-white border-slate-500 ring-2 ring-slate-450/30"
                : "bg-slate-750 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
          >
            Cinza
          </button>
        </div>
      </div>
    </main>
  );
}
```

---

## 7. Exercício 5: lista de tarefas com manipulação imutável

No desenvolvimento com React, os estados devem ser considerados imutáveis. Isso significa que nunca devemos alterar diretamente o valor de um array ou objeto existente na memória (como utilizar `array.push()` ou `objeto.chave = valor`), pois o React não conseguirá detectar a alteração de referência da estrutura na memória e não disparará a atualização visual.

Neste exercício avançado, manipularemos uma coleção de objetos estruturados e utilizaremos operações de cópia imutável (operador de propagação ou spread operator).

Crie o arquivo **`src/app/exercicio5/page.tsx`** e adicione o código correspondente:

```tsx
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

// Definição da estrutura de cada item de tarefa
interface Tarefa {
  id: number;
  texto: string;
}

export default function Exercicio5() {
  // Inicialização de estado do tipo array de tarefas
  const [listaTarefas, setListaTarefas] = useState<Tarefa[]>([]);
  // Estado auxiliar para controlar o texto de entrada do formulário
  const [entradaTarefa, setEntradaTarefa] = useState<string>("");

  function adicionarTarefa(evento: FormEvent) {
    evento.preventDefault();

    // Validação básica para evitar entradas sem conteúdo útil
    if (entradaTarefa.trim() === "") {
      return;
    }

    const novaTarefa: Tarefa = {
      id: Date.now(), // Gerador simplificado de identificador único numérico
      texto: entradaTarefa.trim(),
    };

    // Atualização imutável: criamos um novo array contendo os itens anteriores + o novo item
    setListaTarefas(listaAnterior => [...listaAnterior, novaTarefa]);
    
    // Limpa o campo de entrada de texto
    setEntradaTarefa("");
  }

  function limparLista() {
    // Redefine o estado para uma lista vazia
    setListaTarefas([]);
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 space-y-6">
      <Link href="/" className="text-sm text-blue-400 hover:underline">
        ← Voltar para a página inicial
      </Link>

      <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 flex flex-col space-y-6 max-w-md w-full">
        <h1 className="text-xl font-bold text-center">Exercício 5: lista de tarefas imutável</h1>

        {/* Formulário de inserção */}
        <form onSubmit={adicionarTarefa} className="flex gap-2">
          <input
            type="text"
            value={entradaTarefa}
            onChange={(e) => setEntradaTarefa(e.target.value)}
            placeholder="Nova tarefa..."
            className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 border border-blue-500 rounded-lg font-semibold transition-all"
          >
            Adicionar
          </button>
        </form>

        {/* Exibição da coleção */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Itens salvos:</h2>
            {listaTarefas.length > 0 && (
              <button
                onClick={limparLista}
                className="text-xs text-red-400 hover:text-red-300 font-semibold"
              >
                Limpar tudo
              </button>
            )}
          </div>

          {listaTarefas.length === 0 ? (
            <div className="py-8 text-center text-slate-500 border-2 border-dashed border-slate-700 rounded-lg">
              Nenhuma tarefa adicionada no momento.
            </div>
          ) : (
            <ul className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {listaTarefas.map((tarefa) => (
                <li
                  key={tarefa.id}
                  className="px-4 py-2.5 bg-slate-750 border border-slate-700 rounded-lg flex items-center justify-between group hover:border-slate-600 transition-colors"
                >
                  <span className="text-slate-200">{tarefa.texto}</span>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-800 py-0.5 px-2 rounded-md">
                    ID: {tarefa.id}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
```
