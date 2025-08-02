import { Bell } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function UpdateBanner() {
  return (
    <Card className="mb-8 bg-accent/50 p-4 border-accent card-shadow">
      <div className="flex items-center">
        <Bell className="h-5 w-5 mr-3 text-accent-foreground" />
        <p className="text-sm font-medium text-accent-foreground">
          Novas receitas adicionadas essa semana!{' '}
          <a href="#" className="font-bold underline">
            Veja agora 🍌🥯
          </a>
        </p>
      </div>
    </Card>
  );
}
