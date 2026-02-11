import { cats } from '@/lib/data';
import CatCard from './cat-card';

export default function AdoptableCats() {
  return (
    <section id="adopcion" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">
            Conoce a tu Futuro Amigo
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Estos adorables gatitos están buscando un hogar lleno de amor.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cats.map((cat, index) => (
            <CatCard key={index} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}
