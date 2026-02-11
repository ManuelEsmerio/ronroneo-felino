import { aboutStats } from '@/lib/data';

export default function AboutUs() {
  return (
    <section className="py-24 bg-white dark:bg-background-dark" id="sobre-nosotros">
      <div className="max-w-7xl mx-auto px-6">
         <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            Nuestra Misión y Nuestro Impacto
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-light italic max-w-4xl mx-auto">
          "En Ronroneo Felino creemos que no solo salvamos gatos, sino que
          construimos puentes de amor entre humanos y felinos. Nuestra labor va
          más allá del rescate; educamos para una tenencia responsable y un
          mundo más empático."
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="p-6 text-center">
              <div className="text-5xl font-extrabold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
