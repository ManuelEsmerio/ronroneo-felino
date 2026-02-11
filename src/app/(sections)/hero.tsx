import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Heart } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'heroKitten');

  return (
    <section
      className="relative bg-accent-beige dark:bg-slate-900/50 pt-16 pb-24 overflow-hidden"
      id="inicio"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
            Cada vida cuenta
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
            Transforma una vida, un{' '}
            <span className="text-primary italic">ronroneo</span> a la vez.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
            Somos un refugio dedicado al rescate, rehabilitación y búsqueda de
            hogares responsables para gatitos en situación de vulnerabilidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="px-8 py-4 text-lg h-auto rounded-full shadow-xl shadow-primary/25 hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              <Link href="#donar">
                <Heart className="h-5 w-5 mr-2" />
                Quiero ayudar
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white dark:bg-slate-800 px-8 py-4 text-lg h-auto rounded-full border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-all"
            >
              <Link href="#como-apoyar">Conocer más</Link>
            </Button>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent-pink dark:bg-secondary/20 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl opacity-60"></div>
          <div className="relative rounded-xl overflow-hidden shadow-2xl transform lg:rotate-2">
            {heroImage && (
              <div className="w-full h-full object-cover aspect-[4/5] relative">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint={heroImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
