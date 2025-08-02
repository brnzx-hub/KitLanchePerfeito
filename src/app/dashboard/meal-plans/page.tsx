import { ArrowLeft, Printer, Utensils } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const weekData = [
  { day: 'Segunda', snack1: 'Maçã e Castanhas', snack2: 'Bolo de Cenoura' },
  { day: 'Terça', snack1: 'Iogurte com Morangos', snack2: 'Pão de Queijo' },
  { day: 'Quarta', snack1: 'Banana e Aveia', snack2: 'Muffin de Banana' },
  { day: 'Quinta', snack1: 'Pera e Amêndoas', snack2: 'Biscoito de Polvilho' },
  { day: 'Sexta', snack1: 'Melancia em cubos', snack2: 'Mini Sanduíche' },
];

const MealPlanWeek = () => (
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
    {weekData.map(({ day, snack1, snack2 }) => (
      <Card key={day} className="card-shadow">
        <CardHeader>
          <CardTitle className="font-headline text-center text-lg">{day}</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="p-4 text-sm space-y-3">
          <div className="flex items-center gap-2">
            <Utensils className="h-4 w-4 text-accent" />
            <span>{snack1}</span>
          </div>
          <div className="flex items-center gap-2">
            <Utensils className="h-4 w-4 text-accent" />
            <span>{snack2}</span>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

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
          <h1 className="font-headline text-4xl">Cardápios Prontos</h1>
          <p className="text-muted-foreground mt-2">Planos semanais para facilitar sua vida.</p>
        </div>
        <Button>
          <Printer className="mr-2 h-4 w-4" />
          Imprimir / Exportar PDF
        </Button>
      </div>

      <Tabs defaultValue="week1" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:w-auto sm:inline-flex mb-6">
          <TabsTrigger value="week1">Semana 1</TabsTrigger>
          <TabsTrigger value="week2">Semana 2</TabsTrigger>
        </TabsList>
        <TabsContent value="week1">
          <MealPlanWeek />
        </TabsContent>
        <TabsContent value="week2">
          <div className="text-center py-16 text-muted-foreground">
            <p>Cardápio da Semana 2 em breve!</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
