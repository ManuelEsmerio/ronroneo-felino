import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { volunteers, sponsors, aboutStats } from '@/lib/data';
import { Heart } from 'lucide-react';

export default function AboutUsPage() {
  const aboutHeroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');
  return (
    <div className="bg-white dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative h-96 bg-slate-900">
        {aboutHeroImage && (
            <Image
            src={aboutHeroImage.imageUrl}
            alt={aboutHeroImage.description}
            fill
            className="object-cover opacity-30"
            data-ai-hint={aboutHeroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-6">
                Sobre Nosotros
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                Una pequeña organización con un gran corazón, dedicada a cambiar el mundo de los gatos, uno a la vez.
            </p>
            </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24" id="nuestra-mision">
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
        </div>
      </section>

       {/* Stats Section */}
      <section className="py-24 bg-card">
         <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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

      {/* Our Team Section */}
      <section className="py-24" id="nuestro-equipo">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
              Nuestro Equipo de Voluntarios
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              El corazón de Ronroneo Felino. Personas apasionadas que dedican su tiempo y amor a los gatitos.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {volunteers.map((volunteer) => {
                const volunteerImage = PlaceHolderImages.find((img) => img.id === volunteer.imageId);
                return (
                    <div key={volunteer.name} className="text-center">
                        <div className="relative w-48 h-48 mx-auto mb-4">
                            {volunteerImage && (
                                <Image
                                    src={volunteerImage.imageUrl}
                                    alt={`Foto de ${volunteer.name}`}
                                    fill
                                    className="rounded-full object-cover shadow-lg"
                                    sizes="192px"
                                    data-ai-hint={volunteerImage.imageHint}
                                />
                            )}
                        </div>
                        <h3 className="text-xl font-bold">{volunteer.name}</h3>
                        <p className="text-muted-foreground">{volunteer.role}</p>
                    </div>
                );
            })}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
       <section className="py-24 bg-primary/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">¿Quieres hacer la diferencia?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Tú también puedes ser parte de esta misión. Hay muchas formas de ayudar, desde donar hasta ofrecer tu tiempo.
          </p>
          <Button asChild size="lg" className="px-8 py-4 text-lg h-auto rounded-full shadow-xl shadow-primary/25 hover:shadow-2xl hover:-translate-y-1 transition-all">
            <Link href="/support">
              <Heart className="h-5 w-5 mr-2" />
              Únete y Apoya
            </Link>
          </Button>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-24" id="nuestros-aliados">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
              Nuestros Aliados
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              Agradecemos a las empresas y organizaciones que hacen posible nuestra labor con su generoso apoyo.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {sponsors.map((sponsor) => {
              const sponsorImage = PlaceHolderImages.find((img) => img.id === sponsor.imageId);
              return (
                <div key={sponsor.name} className="relative h-16 w-40 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                  {sponsorImage && (
                    <Image
                      src={sponsorImage.imageUrl}
                      alt={`Logo de ${sponsor.name}`}
                      fill
                      className="object-contain"
                      sizes="160px"
                      data-ai-hint={sponsorImage.imageHint}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
