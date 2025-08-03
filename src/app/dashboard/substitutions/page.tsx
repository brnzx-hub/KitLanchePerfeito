'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const substitutions = [
  {
    ingredient: 'Farinha de Trigo Branca',
    options: 'Farinha de trigo integral, farinha de aveia, farinha de amêndoas (ajustar líquidos).',
  },
  {
    ingredient: 'Açúcar Refinado',
    options: 'Açúcar demerara, açúcar mascavo, mel, melado de cana, purê de tâmaras.',
  },
  {
    ingredient: 'Leite de Vaca',
    options: 'Leite de amêndoas, leite de coco, leite de aveia, iogurte natural.',
  },
  {
    ingredient: 'Ovos',
    options: '1/4 xícara de purê de maçã, 1/4 xícara de banana amassada, "ovo" de chia (1 colher de sopa de chia + 3 de água).',
  },
  {
    ingredient: 'Manteiga',
    options: 'Óleo de coco, azeite de oliva, purê de abacate, ghee.',
  },
];

export default function SubstitutionsPage() {
  return (
    <div className="container py-8">
      <Button asChild variant="ghost" className="mb-4 -ml-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="font-headline text-4xl">Guia de Substituições</h1>
      <p className="text-muted-foreground mt-2 mb-8">Trocas inteligentes para receitas mais saudáveis.</p>
      
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {substitutions.map((sub, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="bg-card card-shadow rounded-lg mb-4 px-6 border-b-0">
              <AccordionTrigger className="font-headline text-lg text-primary hover:no-underline">
                {sub.ingredient}
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-base text-muted-foreground">
                {sub.options}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
