'use client';
import { Button } from '@/components/ui/button';
import { adoptionSidebarSteps } from '@/lib/data';
import Link from 'next/link';

export default function AdoptionProcess() {
  return (
    <div className="sticky top-28 bg-primary/5 dark:bg-primary/10 rounded-xl p-8 border border-primary/20">
      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8">
        Proceso de Adopción
      </h2>
      <div className="space-y-10 relative">
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-primary/20"></div>
        {adoptionSidebarSteps.map((step) => (
          <div key={step.title} className="relative flex gap-4">
            <div className="z-10 w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
              <step.icon className="h-6 w-6 text-slate-900" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-lg">
                {step.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/10 text-center">
        <p className="text-sm font-medium text-slate-500 mb-4">¿Tienes dudas?</p>
        <Button
          asChild
          variant="outline"
          className="w-full border-2 border-primary text-emerald-800 dark:text-primary font-bold py-3 h-auto rounded-full hover:bg-primary hover:text-white transition-all"
        >
          <Link href="/faq">Leer FAQs</Link>
        </Button>
      </div>
    </div>
  );
}
