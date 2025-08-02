import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import Logo from '@/components/logo';

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md text-center border-0 shadow-none bg-transparent sm:bg-card sm:border-solid sm:shadow-lg">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <Logo />
          </div>
          <h1 className="font-headline text-3xl text-primary">
            Bem-vindo(a) ao Kit Lanche Perfeito 🍎
          </h1>
          <p className="text-muted-foreground">
            Sua nova rotina começa agora: lancheiras organizadas, saudáveis e irresistíveis.
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button asChild size="lg">
            <Link href="/login">Entrar com Email</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/signup">Criar Conta</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
