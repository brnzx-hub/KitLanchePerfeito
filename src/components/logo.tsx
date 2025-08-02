import { Apple } from 'lucide-react';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/dashboard" className="flex items-center gap-2">
      <Apple className="h-8 w-8 text-primary" />
      <span className="font-headline text-xl text-foreground">
        Lanche Perfeito
      </span>
    </Link>
  );
};

export default Logo;
