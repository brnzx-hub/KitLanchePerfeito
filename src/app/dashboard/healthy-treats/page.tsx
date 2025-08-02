import { ArrowLeft, Heart, CheckCircle2, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const treats = [
  {
    title: 'Muffins de Banana com Gotas de Chocolate',
    description: 'Adoçados naturalmente com bananas maduras.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'banana muffins',
    tag: 'Sem Açúcar',
  },
  {
    title: 'Brownie de Batata Doce',
    description: 'Um clássico delicioso e super nutritivo.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'chocolate brownie',
    tag: 'Sem Glúten',
  },
  {
    title: 'Sorvete de Manga Cremoso',
    description: 'Apenas 2 ingredientes para um sorvete incrível.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'mango sorbet',
    tag: 'Sem Lactose',
  },
  {
    title: 'Bolinhas Energéticas de Tâmara',
    description: 'Perfeitas para um lanche rápido e cheio de energia.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'energy balls',
    tag: 'Vegano',
  },
];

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
      <p className="text-muted-foreground mt-2 mb-8">Opções deliciosas para festas e ocasiões especiais.</p>

      <Card className="mb-8 card-shadow bg-accent/50 border-accent">
        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="flex-shrink-0">
            <Image 
              src="https://placehold.co/200x250.png"
              alt="Ebook de Festas"
              width={150}
              height={188}
              className="rounded-md shadow-lg"
              data-ai-hint="dessert recipe book"
            />
          </div>
          <div className="flex-grow">
            <h2 className="font-headline text-2xl text-primary mb-2">✨ Oferta Especial: Ebook de Festas!</h2>
            <p className="text-foreground/90 mb-4 max-w-2xl">
              Leve agora um ebook exclusivo com 30 receitas de bolos e doces para festas de aniversário, com opções sem glúten e sem lactose. Surpreenda seus convidados!
            </p>
            <Button size="lg" asChild>
              <Link href="/link-para-seu-produto">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Quero o Ebook de Festas Agora!
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {treats.map((treat, index) => (
          <Card key={treat.title} className="overflow-hidden card-shadow flex flex-col">
            <CardHeader className="p-0">
              <Image src={treat.image} alt={treat.title} width={600} height={400} className="object-cover" data-ai-hint={treat.dataAiHint} />
            </CardHeader>
            <CardContent className="p-4 flex-grow">
              <Badge className="mb-2 bg-primary/20 text-primary hover:bg-primary/30">{treat.tag}</Badge>
              <CardTitle className="font-headline text-lg">{treat.title}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">{treat.description}</p>
            </CardContent>
            <CardFooter className="p-4 bg-background/50 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Checkbox id={`tested-${index}`} />
                <Label htmlFor={`tested-${index}`} className="text-sm font-medium flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-primary" /> Já testei
                </Label>
              </div>
              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5 text-muted-foreground hover:text-destructive hover:fill-destructive" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
