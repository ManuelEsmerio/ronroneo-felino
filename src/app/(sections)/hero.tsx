import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'heroCat');

  return (
    <section id="inicio" className="relative h-[calc(100vh-80px)] min-h-[600px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <div className="max-w-3xl mx-auto bg-black/30 backdrop-blur-sm p-8 rounded-lg">
            <h1 className="font-headline text-4xl font-bold md:text-5xl lg:text-6xl">
              ¡Tu ayuda es vital para seguir salvando vidas felinas!
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
              Por el momento NO podemos recibir más gatitos por falta de espacio y recursos.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="font-headline text-lg">
                <Link href="#adopcion">Ver Gatitos en Adopción</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-headline text-lg">
                <Link href="#apoyar">Cómo Apoyar</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
