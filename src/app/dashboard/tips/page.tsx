'use client';

import { ArrowLeft, Zap, ShoppingCart, Users, Leaf, CookingPot } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const tipsAndTricks = [
  {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: 'Envolva as Crianças no Preparo',
    content: 'Deixe as crianças ajudarem em tarefas simples como lavar frutas, misturar ingredientes ou usar cortadores de biscoito para criar formatos divertidos. Quando elas participam, ficam mais animadas para comer.',
  },
  {
    icon: <ShoppingCart className="h-6 w-6 text-primary" />,
    title: 'Compras Inteligentes, Lanches Prontos',
    content: 'Dedique um tempo no fim de semana para planejar os lanches da semana e fazer as compras. Lave e pique frutas e vegetais e guarde em potes na geladeira. Ter tudo à mão facilita muito a montagem da lancheira na correria da manhã.',
  },
  {
    icon: <CookingPot className="h-6 w-6 text-primary" />,
    title: 'Cozinhe em Lotes',
    content: 'Prepare grandes quantidades de muffins, pães de queijo, ou bolinhos e congele em porções individuais. Assim, você sempre terá uma opção saudável e caseira pronta para ser incluída no lanche.',
  },
  {
    icon: <Leaf className="h-6 w-6 text-primary" />,
    title: 'Truques para "Esconder" Vegetais',
    content: 'Adicione purês de vegetais como abóbora, cenoura ou espinafre em massas de bolos, panquecas e molhos. Eles adicionam nutrientes e umidade sem alterar muito o sabor.',
  },
  {
    icon: <Zap className="h-6 w-6 text-primary" />,
    title: 'Lancheira Divertida',
    content: 'Use cortadores com formatos diferentes para frutas, queijos e sanduíches. Espetinhos coloridos com uvas, tomates cereja e cubos de queijo também são um sucesso e fáceis de comer.',
  },
];

export default function TipsPage() {
  return (
    <div className="container py-8">
      <Button asChild variant="ghost" className="mb-4 -ml-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="font-headline text-4xl">Dicas &amp; Truques</h1>
      <p className="text-muted-foreground mt-2 mb-8">Pequenos segredos que fazem uma grande diferença.</p>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
          {tipsAndTricks.map((tip, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="bg-card card-shadow rounded-lg mb-4 px-6 border-b-0">
              <AccordionTrigger className="font-headline text-lg text-primary hover:no-underline text-left">
                <div className="flex items-center gap-4">
                  {tip.icon}
                  <span>{tip.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-base text-muted-foreground">
                {tip.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
