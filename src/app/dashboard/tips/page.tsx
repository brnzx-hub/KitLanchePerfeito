import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const tipsAndTricks = [
  {
    title: 'Como envolver as crianças no preparo',
    category: 'Vídeo Curto',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'child cooking'
  },
  {
    title: 'Lista de Compras Inteligente',
    category: 'Checklist',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'shopping list'
  },
  {
    title: 'Armazenamento correto dos lanches',
    category: 'Guia Visual',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'food containers'
  },
  {
    title: '5 truques para "esconder" vegetais',
    category: 'Artigo',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'vegetable puree'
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tipsAndTricks.map((tip) => (
           <Card key={tip.title} className="overflow-hidden card-shadow group">
            <CardHeader className="p-0">
              <Image src={tip.image} alt={tip.title} width={600} height={400} className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={tip.dataAiHint} />
            </CardHeader>
            <CardContent className="p-4">
              <Badge variant="secondary" className="mb-2">{tip.category}</Badge>
              <CardTitle className="font-headline text-lg">{tip.title}</CardTitle>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
