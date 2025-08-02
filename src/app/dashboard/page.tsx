import { ShoppingBasket, Snowflake, Replace, CakeSlice, Lightbulb } from 'lucide-react';
import FeatureCard from '@/components/dashboard/feature-card';
import UpdateBanner from '@/components/dashboard/update-banner';

const features = [
  {
    title: 'Cardápios Prontos',
    href: '/dashboard/meal-plans',
    icon: <ShoppingBasket className="h-8 w-8" />,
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
      
      <UpdateBanner />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </div>
  );
}
