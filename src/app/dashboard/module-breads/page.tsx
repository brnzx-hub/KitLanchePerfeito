import { ArrowLeft, Download, FileText } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ModulePage() {
  return (
    <div className="container py-8">
      <Button asChild variant="ghost" className="mb-4 -ml-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Link>
      </Button>
      <h1 className="font-headline text-4xl">Pães e Bolinhos Saudáveis</h1>
      <p className="text-muted-foreground mt-2 mb-8">
        Aqui você encontrará as receitas deste módulo.
      </p>

      <Card className="card-shadow">
        <CardContent className="p-8 text-center flex flex-col items-center gap-6">
          <FileText className="h-24 w-24 text-primary" />
          <h2 className="font-headline text-2xl">Ebook Completo Disponível</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Todas as receitas, incluindo as deste módulo, estão disponíveis no nosso ebook completo. Baixe agora para ter acesso a todo o conteúdo!
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard/meal-plans">
              <Download className="mr-2 h-5 w-5" />
              Ir para a página de Download
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
