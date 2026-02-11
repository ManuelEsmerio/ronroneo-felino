import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Cat } from '@/lib/data';

interface CatCardProps {
  cat: Cat;
}

export default function CatCard({ cat }: CatCardProps) {
  const catImage = PlaceHolderImages.find((img) => img.id === cat.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="aspect-square relative w-full">
          {catImage && (
            <Image
              src={catImage.imageUrl}
              alt={catImage.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={catImage.imageHint}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6">
        <CardTitle className="font-headline text-2xl">{cat.name}</CardTitle>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="secondary">{cat.age}</Badge>
          <Badge variant={cat.status.startsWith('Esterilizado') ? 'default' : 'outline'} className={cat.status.startsWith('Esterilizado') ? 'bg-primary/80 text-primary-foreground' : ''}>
            {cat.status}
          </Badge>
        </div>
        <p className="mt-4 text-muted-foreground">{cat.personality}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button className="w-full font-headline">Estoy interesado</Button>
      </CardFooter>
    </Card>
  );
}
