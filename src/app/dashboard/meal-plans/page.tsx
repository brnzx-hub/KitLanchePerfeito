import { ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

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
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            Todas as 140 receitas, dicas de congelamento, substituições e muito mais, compilado em um único lugar para você.
          </p>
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
