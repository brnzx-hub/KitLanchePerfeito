'use client';

import { ArrowLeft, Download, Gift } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const bonusItems = [
    {
        title: 'Códigos do Paladar Infantil',
        description: 'Entenda os segredos por trás das preferências alimentares das crianças.',
        href: '#', // TODO: Add your download link
    },
    {
        title: 'Como Fazer Seu Filho Comer Saudável Sem Briga',
        description: 'Técnicas e estratégias para refeições mais tranquilas e nutritivas.',
        href: '#', // TODO: Add your download link
    },
    {
        title: 'Crianças e Açúcar: O Que Ninguém Te Conta',
        description: 'Um guia essencial sobre os impactos do açúcar e como lidar com ele.',
        href: '#', // TODO: Add your download link
    },
];

export default function BonusPage() {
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
          <h1 className="font-headline text-4xl">Bônus Exclusivos</h1>
          <p className="text-muted-foreground mt-2">Materiais extras para potencializar sua jornada.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bonusItems.map((item) => (
            <Card key={item.title} className="card-shadow flex flex-col">
                <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                           <Gift className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="font-headline text-xl leading-tight">{item.title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                    <CardDescription className="mb-6">{item.description}</CardDescription>
                    <Button asChild className="mt-auto">
                        <Link href={item.href} target="_blank">
                        <Download className="mr-2 h-5 w-5" />
                        Baixar Bônus
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
