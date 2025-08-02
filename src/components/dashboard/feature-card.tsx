import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FeatureCardProps {
  title: string;
  href: string;
  icon: React.ReactNode;
}

export default function FeatureCard({ title, href, icon }: FeatureCardProps) {
  return (
    <Link href={href} className="group">
      <Card className="h-full text-center transition-transform duration-300 ease-in-out hover:-translate-y-2 card-shadow">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            {icon}
          </div>
        </CardHeader>
        <CardContent>
          <CardTitle className="font-headline text-lg">{title}</CardTitle>
        </CardContent>
      </Card>
    </Link>
  );
}
