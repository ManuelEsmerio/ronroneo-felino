import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { volunteers, sponsors, aboutStats, values } from '@/lib/data';
import { Heart, Info, HeartHandshake } from 'lucide-react';

export default function AboutUsPage() {
  const aboutHeroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');
  const aboutMissionImage = PlaceHolderImages.find((img) => img.id === 'about-mission');
  
  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        {aboutHeroImage && (
            <Image
                src={aboutHeroImage.imageUrl}
                alt={aboutHeroImage.description}
                fill
                className="absolute inset-0 w-full h-full object-cover"
                data-ai-hint={aboutHeroImage.imageHint}
                priority
            />
        )}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">Nuestra Historia</h1>
            <p className="text-xl md:text-2xl text-slate-100 font-medium leading-relaxed">Una pequeña organización con un gran corazón, dedicada a cambiar el mundo de los gatos, uno a la vez.</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full -z-10 animate-pulse"></div>
                <div className="rounded-3xl overflow-hidden shadow-2xl transform transition-transform hover:scale-[1.02]">
                    {aboutMissionImage && (
                         <Image
                            alt={aboutMissionImage.description}
                            className="w-full aspect-[4/5] object-cover"
                            src={aboutMissionImage.imageUrl}
                            width={600}
                            height={750}
                            data-ai-hint={aboutMissionImage.imageHint}
                        />
                    )}
                </div>
                <div className="absolute -bottom-8 -right-8 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 hidden sm:block">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                            <HeartHandshake />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Desde 2018</p>
                            <p className="font-bold">Rescatando Vidas</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-bold text-sm uppercase tracking-wider">
                    <Info className="text-lg" />
                    ¿Cómo empezamos?
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight dark:text-white">Nuestra Misión</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed italic border-l-4 border-primary pl-6">
                    "En Ronroneo Felino creemos que no solo salvamos gatos, sino que construimos puentes de amor entre humanos y felinos. Nuestra labor va más allá del rescate; educamos para una tenencia responsable y un mundo más empático."
                </p>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                    Nacimos de la necesidad de dar voz a aquellos que no la tienen. Lo que comenzó como un pequeño grupo de amigos ayudando a gatos callejeros en su vecindario, se ha convertido hoy en una comunidad autogestionada que trabaja incansablemente por el bienestar animal.
                </p>
            </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-extrabold mb-4 dark:text-white">Nuestros Valores</h2>
                <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                {values.map((value) => (
                    <div key={value.title} className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all group">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                            <value.icon className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 dark:text-white">{value.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400">{value.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

       {/* Stats Section */}
      <section className="py-24">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {aboutStats.map((stat) => (
                    <div key={stat.label} className="bg-emerald-50 dark:bg-emerald-950/20 p-8 rounded-[2rem] text-center border border-emerald-100 dark:border-emerald-900/30">
                        <div className="text-primary text-5xl font-extrabold mb-2">
                            {stat.value}
                        </div>
                        <div className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* Our Team Section */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-extrabold mb-4 dark:text-white">Nuestro Equipo de Voluntarios</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-16 max-w-2xl mx-auto">El corazón de Ronroneo Felino. Personas apasionadas que dedican su tiempo y amor a los gatitos.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
                {volunteers.map((volunteer) => {
                    const volunteerImage = PlaceHolderImages.find((img) => img.id === volunteer.imageId);
                    return (
                        <div key={volunteer.name} className="group relative">
                            <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-xl ring-4 ring-white dark:ring-slate-800 group-hover:ring-primary transition-all duration-300">
                                {volunteerImage && (
                                    <Image
                                        src={volunteerImage.imageUrl}
                                        alt={`Foto de ${volunteer.name}`}
                                        fill
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                        sizes="192px"
                                        data-ai-hint={volunteerImage.imageHint}
                                    />
                                )}
                                <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4">
                                  <p className="text-white text-sm font-medium italic">"{volunteer.quote}"</p>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold dark:text-white">{volunteer.name}</h3>
                            <p className="text-slate-500 text-sm">{volunteer.role}</p>
                        </div>
                    );
                })}
            </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-24 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-4 dark:text-white">
            Nuestros Aliados
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-12">
            Agradecemos a las empresas que hacen posible nuestra labor.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
            {sponsors.map((sponsor) => {
              const sponsorImage = PlaceHolderImages.find((img) => img.id === sponsor.imageId);
              return (
                <div key={sponsor.name} className="relative h-12 w-32">
                  {sponsorImage && (
                    <Image
                      src={sponsorImage.imageUrl}
                      alt={`Logo de ${sponsor.name}`}
                      fill
                      className="object-contain"
                      sizes="128px"
                      data-ai-hint={sponsorImage.imageHint}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
       <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/10 dark:bg-emerald-500/5 -z-10"></div>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 dark:text-white">¿Quieres hacer la diferencia?</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            Tú también puedes ser parte de esta misión. Hay muchas formas de ayudar, desde donar hasta ofrecer tu tiempo como voluntario.
          </p>
          <Button asChild size="lg" className="px-10 py-5 text-lg h-auto rounded-full shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-105 transition-all">
            <Link href="/support">
              <Heart className="h-5 w-5 mr-2" />
              Únete y Apoya
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
