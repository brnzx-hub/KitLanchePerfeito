'use client';

import { ArrowLeft, Package, CheckCircle, Tag, Thermometer } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const freezingGuide = [
  {
    icon: <CheckCircle className="h-6 w-6 text-primary" />,
    title: '1. Preparação é a Chave',
    content: [
      'Resfrie completamente: Nunca congele alimentos quentes. Deixe-os atingir a temperatura ambiente e, se possível, refrigere por algumas horas antes de congelar.',
      'Porções individuais: Congele em porções que você usará de uma vez. Isso facilita o descongelamento e evita desperdício.',
      'Branqueamento de vegetais: Para vegetais, um rápido mergulho em água fervente seguido por um banho de água gelada (branqueamento) preserva a cor, o sabor e os nutrientes.',
    ],
  },
  {
    icon: <Package className="h-6 w-6 text-primary" />,
    title: '2. Embalagem Correta',
    content: [
      'Remova o ar: Use sacos de congelamento tipo zip e retire o máximo de ar possível antes de selar para evitar queimaduras de congelamento.',
      'Recipientes adequados: Potes de vidro temperado ou plástico livre de BPA com tampas herméticas são excelentes. Deixe um pequeno espaço vazio no topo para a expansão do alimento.',
      'Enrole bem: Para pães e bolos, enrole-os firmemente em filme plástico e depois coloque em um saco de congelamento.',
    ],
  },
  {
    icon: <Tag className="h-6 w-6 text-primary" />,
    title: '3. Etiquetar é Essencial',
    content: [
      'O que é?: Escreva o nome do alimento na embalagem.',
      'Quando foi feito?: Adicione a data de congelamento. A maioria dos alimentos dura de 3 a 6 meses no freezer.',
      'Como usar?: Se necessário, adicione uma breve instrução, como "Sopa de abóbora - Aqueça no fogão".',
    ],
  },
  {
    icon: <Thermometer className="h-6 w-6 text-primary" />,
    title: '4. Descongelamento Seguro',
    content: [
      'Na geladeira: A forma mais segura. Planeje com antecedência, pois pode levar várias horas ou um dia inteiro.',
      'No micro-ondas: Use a função "descongelar" e cozinhe o alimento imediatamente após o término.',
      'Em água fria: Coloque o alimento em uma embalagem à prova d\'água e mergulhe em água fria, trocando a água a cada 30 minutos.',
    ],
  },
];

export default function FreezingTipsPage() {
  return (
    <div className="container py-8">
      <Button asChild variant="ghost" className="mb-4 -ml-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="font-headline text-4xl">Guia de Congelamento Inteligente</h1>
      <p className="text-muted-foreground mt-2 mb-8">Aprenda a congelar seus lanches e refeições da maneira certa para manter o sabor e os nutrientes.</p>
      
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
          {freezingGuide.map((step, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="bg-card card-shadow rounded-lg mb-4 px-6 border-b-0">
              <AccordionTrigger className="font-headline text-lg text-primary hover:no-underline">
                <div className="flex items-center gap-4">
                  {step.icon}
                  <span>{step.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-base text-muted-foreground">
                <ul className="space-y-2 list-disc pl-5">
                  {step.content.map((point, pIndex) => (
                    <li key={pIndex}>{point}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
