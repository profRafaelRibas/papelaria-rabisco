# 📦 Tutorial: Criação da Página de Contato Responsiva com Shadcn/UI no Next.js

Neste tutorial, você aprenderá a criar uma **Página de Contato** profissional e moderna do zero no Next.js utilizando TypeScript, ícones da biblioteca Lucide, Tailwind CSS e componentes estruturados da **Shadcn/UI**.

A página será estruturada em um layout responsivo de duas colunas em telas amplas e uma coluna em celulares:
* **Coluna Esquerda**: Contém os canais de atendimento (e-mail, telefones, endereço), botões de redes sociais e um mapa de localização integrado de forma nativa.
* **Coluna Direita**: Contém um formulário de contato completo para envio de mensagens com validação de campos.

---

## 🛠️ Passo 1: Instalando os Componentes do Shadcn/UI

Para garantir que todos os elementos visuais do formulário e das seções tenham uma aparência moderna e consistente, utilizaremos os componentes oficiais da Shadcn/UI.

Se você ainda não os possui instalados na pasta `components/ui/`, execute o seguinte comando no terminal na raiz do seu projeto:

```bash
npx shadcn@latest add card button input textarea label
```

> **💡 Nota Técnica:** Esse comando CLI adiciona automaticamente os arquivos de interface `card.tsx`, `button.tsx`, `input.tsx`, `textarea.tsx` e `label.tsx` dentro da sua pasta `src/components/ui/`.

---

## 📁 Passo 2: Criando o Componente da Página de Contato

Agora que todos os componentes necessários estão disponíveis, vamos estruturar o arquivo de rota da página de contato. No Next.js (App Router), as rotas são definidas por estruturas de pastas.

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
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react"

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
                      <p className="text-slate-800 font-medium font-mono text-sm">contato@papelariarabisco.com.br</p>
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

                {/* Bloco de Redes Sociais */}
                <div>
                  <p className="text-sm font-semibold text-slate-500 mb-3">Redes Sociais</p>
                  <div className="flex space-x-4">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-700">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-700">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-700">
                      <Youtube className="h-5 w-5" />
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

---

## 🖼️ Comparação Visual do Resultado Esperado

Utilize as imagens abaixo para verificar se o layout e o estilo da sua página estão idênticos ao padrão profissional estabelecido:

### 1. Bloco de Canais de Atendimento e Mapa
Abaixo está o resultado esperado para a coluna esquerda da sua página. Note o uso dos ícones circulares do Lucide, o alinhamento das informações de texto e a integração fluida da moldura do mapa do Google Maps na parte inferior.

![Canais de Atendimento e Mapa](/tutorial/contato_canais.png)

### 2. Formulário de Envio de Mensagem
Abaixo está o resultado visual esperado para o formulário de contato na coluna direita da sua tela. Observe os rótulos de campos estruturados com o componente `Label` do Shadcn, as bordas arredondadas e o destaque do botão em largura total.

![Formulário de Contato](/tutorial/contato_formulario.png)

---

## 🧐 Exercícios e Desafios Práticos

Para aprofundar os seus conhecimentos de desenvolvimento em React e manipulação de formulários, tente realizar as seguintes implementações:

1. **Controle de Estado Dinâmico (`useState`)**:
   Substitua o comportamento atual do formulário. Crie estados locais no componente para monitorar o que o usuário digita nos campos de `nome`, `email`, `assunto` e `mensagem` em tempo real. No momento do envio (`handleSubmit`), exiba no alerta uma mensagem personalizada contendo o nome e o e-mail coletados da pessoa.
2. **Integração de WhatsApp Direct**:
   Adicione um novo ícone de telefone ou balão de mensagens nos Canais de Atendimento. Faça com que o clique neste elemento abra automaticamente uma aba externa direcionando o usuário para o link de conversa do WhatsApp (`https://wa.me/seu-numero`).
3. **Estilização de Foco Activo**:
   Analise os arquivos gerados pela Shadcn/UI em `src/components/ui/input.tsx` e `src/components/ui/textarea.tsx`. Modifique a cor das bordas ativas (propriedades de foco) para combinar com a identidade visual da Papelaria Rabisco.

---

Você concluiu a construção de uma página de contato responsiva avançada utilizando Shadcn/UI, consolidou boas práticas de grid CSS, integração de mídia externa via iframe e estruturação de formulários profissionais em Next.js! 💻
