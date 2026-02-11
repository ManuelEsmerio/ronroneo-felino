'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import AdoptableCats from '../(sections)/adoptable-cats';
import AdoptionProcess from '../(sections)/adoption-process';

function AdoptionPageContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search');

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
          Encuentra a tu{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600">
            nuevo mejor amigo
          </span>
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
          Cientos de ronroneos esperan por un hogar. Descubre la personalidad
          única de cada uno de nuestros rescatados.
        </p>
      </div>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-grow">
          <AdoptableCats initialSearchTerm={search} />
        </div>
        <aside className="lg:w-80 flex-shrink-0">
          <AdoptionProcess />
        </aside>
      </div>
    </main>
  );
}

export default function AdoptionPage() {
  return (
    <Suspense>
      <AdoptionPageContent />
    </Suspense>
  )
}
