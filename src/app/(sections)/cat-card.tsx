import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Cat } from '@/lib/data';

interface CatCardProps {
  cat: Cat;
  onInterestClick: () => void;
}

export default function CatCard({ cat, onInterestClick }: CatCardProps) {
  const catImage = PlaceHolderImages.find((img) => img.id === cat.imageId);

  return (
    <Card className="group relative bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-800 p-0">
      <div className="relative h-64 overflow-hidden">
        {catImage && (
          <Image
            src={catImage.imageUrl}
            alt={catImage.description}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={catImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/90 flex flex-col items-center justify-center p-6 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-white font-bold text-xl mb-2">Personalidad</h3>
          <p className="text-white text-sm leading-relaxed">{cat.personality}</p>
          <Button
            onClick={onInterestClick}
            className="mt-4 bg-white text-emerald-800 px-6 py-2 rounded-full font-bold text-sm shadow-lg h-auto"
          >
            Más detalles
          </Button>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {cat.name}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {cat.sex} • {cat.age}
            </p>
          </div>
          <Badge
            variant="outline"
            className="bg-primary/10 text-emerald-700 dark:text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border-0"
          >
            {cat.category}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {cat.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full text-xs font-medium"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
