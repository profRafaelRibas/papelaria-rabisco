# Conceitos essenciais sobre o hook useState no React

Este documento apresenta o resumo conceitual consolidado do uso de estados no React com Next.js e TypeScript, servindo como base técnica para a formulação de questões de avaliação.

---

## 1. Variáveis locais convencionais versus variáveis de estado

* **Variáveis locais simples**: Variáveis criadas com declarações padrão (como `let` ou `const` dentro de um componente) modificam seu valor na memória da máquina quando alteradas por uma função. No entanto, o React não monitora essas variáveis locais simples. As alterações nelas não sinalizam ao framework a necessidade de atualizar a interface com o usuário (DOM). Além disso, essas variáveis são reiniciadas a cada renderização do componente.
* **Variáveis de estado**: São variáveis gerenciadas pelo ciclo de vida do React. Elas persistem na memória do componente entre as diferentes renderizações. Sempre que o valor de uma variável de estado é modificado por meio de sua função modificadora, o React é notificado automaticamente e executa a re-renderização do componente no navegador para atualizar a interface.

---

## 2. A anatomia do hook `useState`

O hook `useState` é uma função nativa da biblioteca do React com a seguinte assinatura:

```typescript
const [estado, funcaoModificadora] = useState(valorInicial);
```

1. **`estado` (leitura)**: Variável estática na renderização atual que disponibiliza o valor do estado para uso direto no componente (como exibições em tela ou condições).
2. **`funcaoModificadora` (escrita)**: Função responsável por atualizar o valor do estado. Executar essa função realiza duas etapas essenciais: define o novo valor na memória persistente do componente e solicita ao React que redesenhe a interface do usuário correspondente.
3. **`valorInicial`**: Argumento informado na inicialização do hook para definir o primeiro valor da variável quando o componente é carregado pela primeira vez.

---

## 3. Manipulação de inputs e componentes controlados

O desenvolvimento de formulários no React utiliza o conceito de **componentes controlados** (*controlled components*):

* O campo de entrada de texto (`<input>`) tem sua propriedade `value` diretamente vinculada a uma variável de estado.
* O evento de alteração `onChange` do elemento captura o caractere digitado por meio do evento nativo `evento.target.value`.
* A função executada pelo evento atualiza a variável de estado utilizando a função modificadora, criando um fluxo de dados de direção única (*one-way data binding*) que atualiza a visualização do caractere na tela de forma síncrona.

---

## 4. Gerenciamento de estados booleanos

Os estados lógicos (booleanos) armazenam valores como `true` ou `false` e são amplamente utilizados para:

* **Estilização condicional**: Inserir ou remover classes de estilização CSS (como Tailwind CSS) dependendo do estado lógico ativo.
* **Renderização condicional**: Exibir ou ocultar componentes inteiros na interface por meio de operadores lógicos (como `{condicao && <Componente />}`).
* **Inversão de estado**: Alternar valores utilizando o operador de negação lógica (ex: `setAtivo(anterior => !anterior)`), permitindo o desenvolvimento de botões com comportamento de interruptor.

---

## 5. Tipagem estrita com TypeScript

O TypeScript permite aplicar restrições ao tipo de dado que um estado pode armazenar:

* **Tipagem explícita**: Definida na chamada do hook utilizando generics (ex: `useState<number>(0)` ou `useState<string>("")`).
* **Uniões literais (Union Types)**: Permite restringir os dados a um conjunto restrito de opções textuais ou numéricas específicas (ex: `useState<"ativo" | "inativo">("inativo")`). Caso o desenvolvedor tente passar um argumento diferente destas opções para a função modificadora, o compilador do TypeScript exibirá um erro em tempo de desenvolvimento.

---

## 6. Imutabilidade em estruturas complexas (arrays e objetos)

No React, os estados devem ser tratados como imutáveis. Alterar diretamente elementos de um array ou chaves de um objeto (como `array.push()` ou `objeto.chave = valor`) não altera a referência do endereço de memória da estrutura original:

* Como a referência de memória não muda, o React assume que não houve alteração no dado e não dispara o processo de atualização visual.
* **Solução imutável**: É obrigatório criar uma nova referência de memória (um novo array ou objeto) contendo os dados anteriores copiados e as modificações adicionadas. O recurso mais utilizado para essa cópia é o operador de propagação (como `[...arrayAnterior, novoItem]`), que gera uma nova instância e garante a renderização correta da tela.
