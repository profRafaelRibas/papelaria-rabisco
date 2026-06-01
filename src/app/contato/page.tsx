"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react"

export default function Contato() {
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

        {/* Grid Principal: 2 Colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Coluna Esquerda: Informações e Mapa */}
          <div className="space-y-8">
            {/* Bloco de Contatos e Endereço */}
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
                {/* E-mail, Telefone e Endereço */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 text-slate-600">
                    <div className="p-3 bg-slate-100 rounded-full">
                      <Mail className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">E-mail</p>
                      <p className="text-slate-800 font-medium">contato@papelariarabisco.com.br</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-slate-600">
                    <div className="p-3 bg-slate-100 rounded-full">
                      <Phone className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">Telefones</p>
                      <p className="text-slate-800 font-medium">(11) 4002-8922 / (11) 99999-8888</p>
                    </div>
                  </div>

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

                {/* Redes Sociais */}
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

            {/* Bloco do Mapa */}
            <Card className="overflow-hidden">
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

          {/* Coluna Direita: Formulário */}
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
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome Completo</Label>
                    <Input id="nome" placeholder="Digite seu nome completo" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input id="email" type="email" placeholder="seuemail@exemplo.com.br" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="assunto">Assunto</Label>
                    <Input id="assunto" placeholder="Ex: Dúvida sobre entrega, sugestão de produtos" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensagem">Mensagem</Label>
                    <Textarea id="mensagem" placeholder="Digite detalhadamente a sua mensagem..." className="min-h-[150px] resize-none" required />
                  </div>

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
