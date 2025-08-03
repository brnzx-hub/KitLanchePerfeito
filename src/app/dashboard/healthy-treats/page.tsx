'use client';

import { ArrowLeft, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HealthyTreatsPage() {
  return (
    <div className="container py-8">
      <Button asChild variant="ghost" className="mb-4 -ml-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="font-headline text-4xl">Docinhos Saudáveis</h1>
      <p className="text-muted-foreground mt-2 mb-8">Uma oferta especial para você.</p>
      
      <div className="flex justify-center">
        <Card className="w-full max-w-2xl card-shadow overflow-hidden">
          <CardHeader className="p-0">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Docinhos Saudáveis" 
              width={600} 
              height={400} 
              className="object-cover w-full"
              data-ai-hint="healthy sweets" 
            />
          </CardHeader>
          <CardContent className="p-6 text-center">
            <CardTitle className="font-headline text-2xl text-primary mb-2">Oferta Especial: Docinhos Saudáveis (sem açúcar)</CardTitle>
            <CardDescription className="text-lg mb-6">
              Aproveite esta oportunidade para adquirir nosso e-book exclusivo com receitas deliciosas e saudáveis!
            </CardDescription>
            <Button size="lg" asChild>
              <Link href="https://go.disruptybr.com.br/5klvaamwak" target="_blank">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Comprar Agora
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
