'use client';

import { ArrowLeft, Download, Gift } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const bonusItems = [
    'Códigos do Paladar Infantil',
    'Como Fazer Seu Filho Comer Saudável Sem Briga',
    'Crianças e Açúcar: O Que Ninguém Te Conta',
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

      <div className="flex justify-center">
        <Card className="w-full max-w-2xl card-shadow">
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                   <Gift className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl">Pacote de Bônus Completo</CardTitle>
                <CardDescription>Acesse os 3 guias essenciais em um único download para transformar a alimentação do seu filho.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
                <div className="bg-background rounded-lg p-6 w-full max-w-md mb-6">
                    <h3 className="font-semibold text-lg mb-3 text-center">Neste pacote você encontrará:</h3>
                    <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                        {bonusItems.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
                <Button asChild size="lg">
                    {/* TODO: Add your download link */}
                    <Link href="https://drive.google.com/drive/folders/1gr21Md0UdzKGUHu3UpGR1h7gSQQB510l?usp=sharing" target="_blank">
                        <Download className="mr-2 h-5 w-5" />
                        Baixar Pacote de Bônus (PDF)
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
