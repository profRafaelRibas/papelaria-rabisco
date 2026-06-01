# 📦 Tutorial: Criação da Página de Contato Responsiva com Shadcn/UI no Next.js

Neste tutorial, você aprenderá a criar do zero uma **Página de Contato** profissional e moderna no Next.js utilizando TypeScript, ícones da biblioteca Lucide, Tailwind CSS e componentes estruturados da **Shadcn/UI**.

A página será estruturada em um layout totalmente responsivo:
* **Visualização Desktop (Duas Colunas)**: Os canais de atendimento e o mapa integrado aparecem alinhados no lado esquerdo, enquanto o formulário de envio de mensagens ocupa a coluna da direita.
* **Visualização Mobile (Uma Coluna)**: Todos os elementos se reorganizam verticalmente de forma fluida para garantir a melhor usabilidade em dispositivos móveis.

---

## 🛠️ Passo 1: Instalando os Componentes do Shadcn/UI

Para garantir que todos os elementos visuais do formulário e das seções tenham uma aparência moderna e consistente, utilizaremos os componentes oficiais da Shadcn/UI.

Execute o seguinte comando no terminal na raiz do seu projeto para realizar a instalação conjunta das dependências necessárias:

```bash
npx shadcn@latest add card button input textarea label
```

> **💡 Nota Técnica:** Esse comando CLI adiciona automaticamente os arquivos de interface `card.tsx`, `button.tsx`, `input.tsx`, `textarea.tsx` e `label.tsx` dentro do diretório `src/components/ui/`.

---

## 📁 Passo 2: Criando o Componente da Página de Contato

No Next.js (App Router), as rotas são definidas por estruturas de pastas. Vamos criar a pasta de contato e estruturar a página principal.

1. Navegue até a pasta `src/app/`.
2. Certifique-se de que existe a subpasta **`contato`** (se não houver, crie-a).
3. Abra ou crie o arquivo **`page.tsx`** dentro da pasta `contato` (`src/app/contato/page.tsx`).
4. Escreva a estrutura completa da página de contato copiando o código abaixo:

```tsx
"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contato() {
  // Lógica de manipulação de envio do formulário
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Cabeçalho Principal */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
            Fale Conosco
          </h1>
          <p className="text-slate-500 mt-3 text-lg">
            Tem alguma dúvida, sugestão ou quer apenas dar um oi? Estamos prontos para atender você.
          </p>
        </div>

        {/* Grid Principal: 1 Coluna em dispositivos móveis | 2 Colunas em telas largas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Coluna Esquerda: Informações e Mapa */}
          <div className="space-y-8">
            
            {/* Canais de Atendimento e Redes Sociais */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-800">
                  Canais de Atendimento
                </CardTitle>
                <CardDescription>
                  Entre em contato diretamente através dos nossos telefones, e-mail ou redes sociais.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Lista de Contatos */}
                <div className="space-y-4">
                  
                  {/* E-mail */}
                  <div className="flex items-center space-x-4 text-slate-600">
                    <div className="p-3 bg-slate-100 rounded-full">
                      <Mail className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">E-mail</p>
                      <p className="text-slate-800 font-medium text-sm">contato@papelariarabisco.com.br</p>
                    </div>
                  </div>

                  {/* Telefones */}
                  <div className="flex items-center space-x-4 text-slate-600">
                    <div className="p-3 bg-slate-100 rounded-full">
                      <Phone className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">Telefones</p>
                      <p className="text-slate-800 font-medium">(11) 4002-8922 / (11) 99999-8888</p>
                    </div>
                  </div>

                  {/* Endereço Físico */}
                  <div className="flex items-center space-x-4 text-slate-600">
                    <div className="p-3 bg-slate-100 rounded-full">
                      <MapPin className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">Endereço</p>
                      <p className="text-slate-800 font-medium">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
                    </div>
                  </div>
                  
                </div>

                <hr className="border-slate-200" />

                {/* Bloco de Redes Sociais com Ícones SVG Robustos */}
                <div>
                  <p className="text-sm font-semibold text-slate-500 mb-3">Redes Sociais</p>
                  <div className="flex space-x-4">
                    
                    {/* Instagram */}
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-700 inline-block"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </a>

                    {/* Facebook */}
                    <a 
                      href="https://facebook.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-700 inline-block"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                      </svg>
                    </a>

                    {/* Youtube */}
                    <a 
                      href="https://youtube.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-700 inline-block"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                      </svg>
                    </a>
                    
                  </div>
                </div>
                
              </CardContent>
            </Card>

            {/* Mapa de Localização via Iframe */}
            <Card className="overflow-hidden shadow-sm">
              <CardContent className="p-0">
                <iframe
                  title="Mapa de Localização"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975870008537!2d-46.6521903246702!3d-23.56134967879893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d3657.1975870008537!2d-46.6521903246702!3d-23.56134967879893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1717270000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </CardContent>
            </Card>
            
          </div>

          {/* Coluna Direita: Formulário de Envio */}
          <div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-800">
                  Envie uma Mensagem
                </CardTitle>
                <CardDescription>
                  Preencha o formulário abaixo e retornaremos o contato em até 24 horas úteis.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Campo Nome */}
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome Completo</Label>
                    <Input id="nome" placeholder="Digite seu nome completo" required />
                  </div>

                  {/* Campo E-mail */}
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" placeholder="seuemail@exemplo.com.br" required />
                  </div>

                  {/* Campo Assunto */}
                  <div className="space-y-2">
                    <Label htmlFor="assunto">Assunto</Label>
                    <Input id="assunto" placeholder="Ex: Dúvida sobre entrega, sugestão de produtos" required />
                  </div>

                  {/* Campo Mensagem */}
                  <div className="space-y-2">
                    <Label htmlFor="mensagem">Mensagem</Label>
                    <Textarea 
                      id="mensagem" 
                      placeholder="Digite detalhadamente a sua mensagem..." 
                      className="min-h-[150px] resize-none" 
                      required 
                    />
                  </div>

                  {/* Botão de Envio */}
                  <Button type="submit" className="w-full font-semibold">
                    Enviar Mensagem
                  </Button>
                  
                </form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  )
}
```

> **⚠️ Detalhe de Implementação dos Ícones:** 
> Observe que optamos pelo uso de **SVGs inline** nativos para as marcas das redes sociais (Instagram, Facebook e Youtube) em vez de importá-los diretamente da biblioteca `lucide-react`. 
> Isso garante o funcionamento do código de maneira autossuficiente e evita problemas de compilação decorrentes de incompatibilidades de versões da biblioteca `lucide-react` instaladas no ambiente de cada estudante.

---

## 🖼️ Comparação Visual da Interface (Prints Reais do Sistema)

Utilize os prints reais capturados diretamente do navegador para comparar o resultado obtido na sua implementação local:

### 1. Visualização em Telas Desktop (Computadores)
Em telas de desktops e notebooks, o Tailwind CSS distribui os elementos em um grid de **duas colunas**. A coluna esquerda abriga as informações básicas e o mapa, enquanto o formulário de mensagem ocupa a totalidade da coluna direita.

![Interface Desktop](/tutorial/contato_desktop.png)

### 2. Visualização em Telas Mobile (Celulares)
Em telas de celulares ou tablets com largura reduzida, o grid responsivo adapta-se automaticamente, empilhando todos os cartões de interface de forma vertical para proporcionar uma leitura e navegação limpa por toque.

![Interface Mobile](/tutorial/contato_mobile.png)

---

## 🧐 Exercícios e Desafios Práticos

Para consolidar e testar os seus conhecimentos sobre manipulação de formulários em React, tente implementar os seguintes aprimoramentos técnicos:

1. **Monitoramento e Controle de Estado (`useState`)**:
   Substitua o comportamento de envio padrão do formulário. Crie estados do React para armazenar e monitorar em tempo real o que o usuário digita nos campos `nome`, `email`, `assunto` e `mensagem`. No método de envio (`handleSubmit`), exiba no alerta uma mensagem personalizada contendo o nome e o e-mail coletados da pessoa.
2. **Adicionando Atalho para Conversa via WhatsApp**:
   Adicione um novo ícone de telefone ou mensagem nos Canais de Atendimento. Faça com que o clique neste elemento abra automaticamente uma aba externa direcionando o usuário para o link de conversa direta no WhatsApp (`https://wa.me/seu-numero-aqui`).
3. **Explorando a Configuração de Foco Activo**:
   Abra os arquivos de componente do Shadcn em `src/components/ui/input.tsx` e `src/components/ui/textarea.tsx` e analise as classes aplicadas. Tente modificar as propriedades de foco (`focus-visible:ring-...`) para que a borda do campo ativo utilize a cor primária específica da Papelaria Rabisco.

---

Você concluiu a construção de uma página de contato responsiva avançada utilizando Shadcn/UI, consolidando boas práticas de grid CSS, integração de mapa externo de forma segura e estruturação de formulários modernos com TypeScript! 💻
