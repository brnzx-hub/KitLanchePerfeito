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
    options: 'Farinha de trigo integral, farinha de aveia, farinha de amêndoas, farinha de grão-de-bico, farinha de arroz. Lembre-se de que cada farinha tem uma absorção de líquidos diferente, então pode ser necessário ajustar a receita.',
  },
  {
    ingredient: 'Açúcar Refinado',
    options: 'Açúcar demerara, açúcar mascavo, mel, melado de cana, açúcar de coco, purê de tâmaras ou bananas maduras amassadas para um doce natural.',
  },
  {
    ingredient: 'Leite de Vaca',
    options: 'Leites vegetais como de amêndoas, coco, aveia, castanha-de-caju ou soja. Iogurte natural ou kefir também podem ser usados em algumas preparações.',
  },
  {
    ingredient: 'Ovos',
    options: 'Para substituir 1 ovo: 1/4 xícara de purê de maçã (sem açúcar), 1 banana pequena amassada, ou um "ovo" de chia/linhaça (1 colher de sopa da semente moída + 3 colheres de sopa de água, deixar descansar por 10 min).',
  },
  {
    ingredient: 'Manteiga / Margarina',
    options: 'Óleo de coco, azeite de oliva (para salgados), purê de abacate, ghee, ou pasta de amendoim/castanhas em bolos e cookies.',
  },
  {
    ingredient: 'Óleo de Soja / Girassol',
    options: 'Azeite de oliva extravirgem (para refogados e saladas), óleo de coco (para assados e frituras), óleo de abacate.',
  },
  {
    ingredient: 'Creme de Leite',
    options: 'Creme de castanha-de-caju (castanhas de molho em água quente, depois batidas com um pouco de água), creme de leite de coco (parte sólida da lata de leite de coco refrigerada), iogurte grego natural.',
  },
  {
    ingredient: 'Achocolatado em Pó',
    options: 'Cacau em pó 100% (sem açúcar) misturado com um pouco do adoçante de sua preferência. Você controla a doçura e evita aditivos.',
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
      <p className="text-muted-foreground mt-2 mb-8">Trocas inteligentes para receitas mais saudáveis e inclusivas.</p>
      
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
          {substitutions.map((sub, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="bg-card card-shadow rounded-lg mb-4 px-6 border-b-0">
              <AccordionTrigger className="font-headline text-lg text-primary hover:no-underline text-left">
                {sub.ingredient}
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-base text-muted-foreground">
                <p className="font-semibold mb-2">Pode substituir por:</p>
                <p>{sub.options}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
