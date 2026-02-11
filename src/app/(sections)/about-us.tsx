import { aboutStats } from '@/lib/data';

export default function AboutUs() {
  return (
    <section className="py-24 bg-white dark:bg-background-dark" id="sobre-nosotros">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-slate-900 dark:text-white">
          Nuestra Misión
        </h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-light italic">
          "En Ronroneo Felino creemos que no solo salvamos gatos, sino que
          construimos puentes de amor entre humanos y felinos. Nuestra labor va
          más allá del rescate; educamos para una tenencia responsable y un
          mundo más empático."
        </p>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="p-6">
              <div className="text-4xl font-extrabold text-primary mb-2">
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
