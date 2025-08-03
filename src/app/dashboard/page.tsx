import { Snowflake, Replace, CakeSlice, Lightbulb, Sandwich, Soup, Apple, Carrot, Milk } from 'lucide-react';
import FeatureCard from '@/components/dashboard/feature-card';

const features = [
  {
    title: 'Pães e Bolinhos',
    href: '/dashboard/module-breads',
    icon: <Sandwich className="h-8 w-8" />,
  },
  {
    title: 'Snacks Salgados',
    href: '/dashboard/module-snacks',
    icon: <Soup className="h-8 w-8" />,
  },
  {
    title: 'Frutas Divertidas',
    href: '/dashboard/module-fruits',
    icon: <Apple className="h-8 w-8" />,
  },
  {
    title: 'Pastinhas e Cremes',
    href: '/dashboard/module-pastes',
    icon: <Carrot className="h-8 w-8" />,
  },
  {
    title: 'Bebidas Saudáveis',
    href: '/dashboard/module-drinks',
    icon: <Milk className="h-8 w-8" />,
  },
  {
    title: 'Congelamento Inteligente',
    href: '/dashboard/freezing-tips',
    icon: <Snowflake className="h-8 w-8" />,
  },
  {
    title: 'Guia de Substituições',
    href: '/dashboard/substitutions',
    icon: <Replace className="h-8 w-8" />,
  },
  {
    title: 'Docinhos Saudáveis',
    href: '/dashboard/healthy-treats',
    icon: <CakeSlice className="h-8 w-8" />,
  },
  {
    title: 'Dicas & Truques',
    href: '/dashboard/tips',
    icon: <Lightbulb className="h-8 w-8" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="container py-8">
      <h1 className="font-headline text-4xl mb-2">O que vamos preparar hoje?</h1>
      <p className="text-muted-foreground mb-8 text-lg">Selecione uma das opções abaixo para começar.</p>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </div>
  );
}
