# Portfólio de projetos - SENAI

Este repositório centraliza e apresenta as interfaces de e-commerce e sites institucionais desenvolvidos pelos estudantes do curso técnico em Desenvolvimento de Sistemas do SENAI. A aplicação foi reestruturada para servir como um agregador dinâmico de projetos, permitindo a exploração dos trabalhos acadêmicos de frontend.

## Tecnologias utilizadas

A aplicação foi desenvolvida seguindo os padrões modernos do ecossistema React:

* **Next.js** (v16.2): Framework de produção com suporte a App Router para otimização de roteamento e renderização estática.
* **React** (v19.0): Biblioteca base para a construção das interfaces de usuário baseadas em componentes.
* **TypeScript**: Tipagem estática para maior robustez no fluxo de dados do portfólio.
* **Tailwind CSS**: Estilização responsiva e componentes modulares de design.
* **Lucide Icons**: Pacote de ícones vetoriais leves para a interface do sistema.
* **Eleventy Screenshot Service**: API de terceiros para a geração automática e estável das capturas de tela (thumbnails) dos sites dos alunos com cache em CDN.

---

## Funcionalidades principais

* **Carregamento assíncrono de miniaturas**: Cada cartão busca e exibe uma captura real da tela do site publicado. Há um indicador de carregamento (skeleton loader) e fallback transparente para gradientes coloridos caso o site esteja indisponível.
* **Filtros por categorias com contagem dinâmica**: Os projetos são catalogados por palavras-chave em categorias específicas (Alimentação, Moda e beleza, Tecnologia e games, Saúde e esportes, Serviços e casa, Livros e cultura, Geral). Cada filtro exibe uma badge contendo o número total de projetos pertencentes ao tema.
* **Busca em tempo real**: Campo de pesquisa rápido que filtra os cartões por nome do aluno ou nome do projeto.
* **Ordenação flexível**: Permite ordenar a listagem por ordem de cadastro ou em ordem alfabética (A-Z e Z-A).
* **Sanitização de caminhos**: Correção e formatação automática de protocolos (ex: URLs de repositórios digitadas incorretamente como `hhttps://`).
* **Visualização segura**: Botões de redirecionamento para repositórios do GitHub e deploys na Vercel protegidos com atributos de segurança (`target="_blank"` e `rel="noopener noreferrer"`).

---

## Estrutura do diretório

A arquitetura do projeto está organizada sob a pasta principal `src/`:

```text
src/
├── app/
│   ├── favicon.ico     # Ícone do portfólio
│   ├── globals.css     # Folhas de estilo globais e configurações do Tailwind
│   ├── layout.tsx      # Layout compartilhado e metadados globais
│   └── page.tsx        # Página principal com lógica de busca, filtros e ordenação
├── components/
│   ├── CardAluno.tsx   # Componente de cartão individual do projeto
│   ├── Footer.tsx      # Rodapé institucional do portfólio
│   └── Header.tsx      # Cabeçalho contendo a marca oficial do SENAI
└── lib/                # Arquivos auxiliares e configurações
```

As informações que alimentam a listagem estão armazenadas no arquivo `alunos.json` na raiz do repositório.

---

## Instruções de execução

Siga os passos abaixo para instalar as dependências e iniciar o servidor em ambiente local:

### Pré-requisitos
* Node.js (versão 18 ou superior recomendada)
* npm, yarn ou pnpm

### 1. Instalar as dependências
Navegue até o diretório do projeto e execute:
```bash
npm install
```

### 2. Iniciar o servidor de desenvolvimento
Inicie a aplicação local:
```bash
npm run dev
```
O servidor estará disponível no endereço [http://localhost:3000](http://localhost:3000).

### 3. Compilação para produção
Para gerar o build de produção otimizado:
```bash
npm run build
```
O Next.js gerará os arquivos compilados e estáticos sob a pasta `.next/`.

---

## Licença e autoria

Este projeto foi construído para fins estritamente educacionais e serve como instrumento de avaliação prática do curso de Desenvolvimento de Sistemas do SENAI. Todos os logotipos e marcas registradas exibidos pertencem à instituição SENAI.
