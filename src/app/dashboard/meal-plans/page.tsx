import { ArrowLeft, Download, ChevronsRight, Leaf, Sandwich, Carrot, Milk, Soup } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const modules = [
    {
        title: 'Módulo 1 – Pães e Bolinhos Saudáveis',
        icon: <Sandwich className="h-6 w-6 text-primary" />,
    },
    {
        title: 'Módulo 2 – Snacks Salgados Saudáveis',
        icon: <Soup className="h-6 w-6 text-primary" />,
    },
    {
        title: 'Módulo 3 – Frutas Divertidas',
        icon: <Leaf className="h-6 w-6 text-primary" />,
    },
    {
        title: 'Módulo 4 – Pastinhas e Cremes',
        icon: <Carrot className="h-6 w-6 text-primary" />,
    },
    {
        title: 'Módulo 5 – Bebidas Saudáveis',
        icon: <Milk className="h-6 w-6 text-primary" />,
    },
];

export default function MealPlansPage() {
  return (
    <div className="container py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <Button asChild variant="ghost" className="mb-2 -ml-4">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Link>
          </Button>
          <h1 className="font-headline text-4xl">140 Receitas Exclusivas</h1>
          <p className="text-muted-foreground mt-2">Acesse o ebook completo com todas as receitas.</p>
        </div>
      </div>

      <Card className="card-shadow">
        <CardContent className="p-8 text-center flex flex-col items-center">
          <Image 
            src="https://placehold.co/300x400.png" 
            alt="Capa do Ebook" 
            width={300} 
            height={400} 
            className="rounded-lg mb-6 shadow-lg"
            data-ai-hint="recipe book cover"
          />
          <h2 className="font-headline text-2xl mb-2">Ebook Lanche Perfeito</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Todas as 140 receitas, dicas de congelamento, substituições e muito mais, compilado em um único lugar para você. Veja os módulos abaixo:
          </p>

          <div className="w-full max-w-md mx-auto text-left mb-8">
            <ul className="space-y-3">
                {modules.map((module) => (
                    <li key={module.title} className="flex items-center gap-4 p-3 bg-background rounded-lg">
                        {module.icon}
                        <span className="font-medium">{module.title}</span>
                    </li>
                ))}
            </ul>
          </div>
          
          <Button size="lg" asChild>
            <Link href="/path-to-your/ebook.pdf" target="_blank">
              <Download className="mr-2 h-5 w-5" />
              Baixar Ebook de Receitas (PDF)
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
