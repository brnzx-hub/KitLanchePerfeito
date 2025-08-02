import { ArrowLeft, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const tips = [
  {
    title: 'Como congelar panquecas',
    category: 'Vídeo',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'pancakes stack',
    isVideo: true,
  },
  {
    title: 'Top 5 frutas para congelar',
    category: 'Guia',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'frozen berries',
    isVideo: false,
  },
  {
    title: 'Bolos que duram +7 dias',
    category: 'Receita',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'cake slice',
    isVideo: false,
  },
  {
    title: 'Descongelamento seguro',
    category: 'Dica Rápida',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'ice cubes',
    isVideo: false,
  },
];

export default function FreezingTipsPage() {
  return (
    <div className="container py-8">
      <Button asChild variant="ghost" className="mb-4 -ml-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="font-headline text-4xl">Congelamento Inteligente</h1>
      <p className="text-muted-foreground mt-2 mb-8">Dicas práticas, vídeos e passo a passo.</p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tips.map((tip) => (
          <Card key={tip.title} className="overflow-hidden card-shadow group">
            <CardHeader className="p-0 relative">
              <Image src={tip.image} alt={tip.title} width={600} height={400} className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={tip.dataAiHint} />
              {tip.isVideo && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-white/80" />
                </div>
              )}
            </CardHeader>
            <CardContent className="p-4">
              <Badge variant="secondary" className="mb-2 bg-accent/50 text-accent-foreground">{tip.category}</Badge>
              <CardTitle className="font-headline text-lg">{tip.title}</CardTitle>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
