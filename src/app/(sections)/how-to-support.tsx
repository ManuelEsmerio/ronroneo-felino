import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { helpMethods } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function HowToSupport() {
  return (
    <section
      className="py-24 bg-accent-pink/30 dark:bg-slate-900/30"
      id="como-apoyar"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            ¿Cómo puedes apoyar?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            No necesitas mucho para hacer una gran diferencia. Tu aporte llega
            directamente a los gatitos.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {helpMethods.map((method) => (
            <div
              key={method.title}
              className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-slate-100 dark:border-slate-700 flex flex-col"
            >
              <div
                className={cn(
                  'w-16 h-16 rounded-full flex items-center justify-center mb-6',
                  method.colorClass
                )}
              >
                <method.icon className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{method.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">
                {method.description}
              </p>
              <Link
                href={method.link}
                className="text-primary font-bold flex items-center gap-1 group mt-auto"
              >
                {method.linkText}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
