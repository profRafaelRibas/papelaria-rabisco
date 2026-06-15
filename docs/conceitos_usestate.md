# Conceitos essenciais sobre o hook useState no React
Este documento resume os conceitos sobre estados no React com Next.js e TypeScript para a geração de questionários.
## 1. Variáveis locais convencionais versus variáveis de estado
* **Variáveis locais simples**: Criadas com declarações padrão (como `let` ou `const` dentro de um componente), modificam seu valor na memória quando alteradas por uma função. O React não monitora essas variáveis locais. As alterações nelas não sinalizam ao framework a necessidade de atualizar a interface com o usuário (DOM). Além disso, essas variáveis são reiniciadas a cada renderização do componente.
* **Variáveis de estado**: Gerenciadas pelo ciclo de vida do React, persistem na memória do componente entre as renderizações. Sempre que o valor de uma variável de estado é modificado por meio de sua função modificadora, o React é notificado e executa a re-renderização do componente no navegador para atualizar a interface visual.
## 2. A anatomia do hook useState
O hook `useState` é uma função nativa da biblioteca do React com a assinatura: `const [estado, funcaoModificadora] = useState(valorInicial);`
* **`estado` (leitura)**: Variável estática na renderização atual que disponibiliza o valor do estado para uso direto no componente.
* **`funcaoModificadora` (escrita)**: Função que atualiza o valor do estado na memória persistente do componente e solicita ao React que redesenhe a interface do usuário correspondente.
* **`valorInicial`**: Argumento informado na inicialização do hook para definir o primeiro valor da variável quando o componente é carregado.
## 3. Manipulação de inputs e componentes controlados
O desenvolvimento de formulários no React utiliza o conceito de componentes controlados (*controlled components*): o campo de entrada de texto (`<input>`) tem a propriedade `value` vinculada a uma variável de estado. O evento `onChange` captura o valor digitado por meio do evento nativo `evento.target.value`. A função executada atualiza a variável de estado utilizando a função modificadora, criando um fluxo de dados de direção única que atualiza o caractere na tela.
## 4. Gerenciamento de estados booleanos
Os estados lógicos (booleanos) armazenam valores como `true` ou `false` e são utilizados para:
* **Estilização condicional**: Inserir ou remover classes de estilização CSS (como Tailwind CSS) dependendo do estado ativo.
* **Renderização condicional**: Exibir ou ocultar componentes na interface por meio de operadores lógicos (como `{condicao && <Componente />}`).
* **Inversão de estado**: Alternar valores utilizando o operador de negação lógica (ex: `setAtivo(anterior => !anterior)`), permitindo o desenvolvimento de botões com comportamento de interruptor.
## 5. Tipagem estrita com TypeScript
O TypeScript permite aplicar restrições ao tipo de dado que um estado pode armazenar:
* **Tipagem explícita**: Definida na chamada do hook utilizando generics (ex: `useState<number>(0)` ou `useState<string>("")`).
* **Uniões literais (Union Types)**: Restringe os dados a opções textuais ou numéricas específicas (ex: `useState<"ativo" | "inativo">("inativo")`). Caso o desenvolvedor passe um argumento diferente destas opções para a função modificadora, o compilador do TypeScript exibirá um erro em tempo de desenvolvimento.
## 6. Imutabilidade em estruturas complexas (arrays e objetos)
No React, os estados devem ser tratados como imutáveis. Alterar diretamente elementos de um array ou chaves de um objeto (como `array.push()` ou `objeto.chave = valor`) não altera a referência do endereço de memória original. Como a referência de memória não muda, o React assume que não houve alteração no dado e não dispara o processo de atualização visual.
* **Solução imutável**: É obrigatório criar uma nova referência de memória (um novo array ou objeto) contendo os dados anteriores copiados e as modificações adicionadas. O recurso mais utilizado para essa cópia é o operador de propagação (como `[...arrayAnterior, novoItem]`), que gera uma nova instância e garante a renderização correta da tela.
