'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  HeartPulse,
  List,
  Lock,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SupportPage() {
  const supportHeroImage = PlaceHolderImages.find(
    (img) => img.id === 'support-hero'
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <header className="flex flex-col md:flex-row items-center gap-12 mb-20">
        <div className="flex-1 space-y-6">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold tracking-wider uppercase">
            Tu ayuda salva vidas
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Cada ronroneo <br />
            <span className="text-primary">es gracias a ti.</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
            Somos una organización dedicada al rescate y rehabilitación de
            gatitos en situación de calle. Descubre cómo puedes ser parte de su
            historia hoy mismo.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg" className="px-8 py-4 text-lg h-auto font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                <Link href="#financial">Ayuda Económica</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8 py-4 text-lg h-auto font-bold border-2 border-primary/20 hover:border-primary transition-colors">
                <Link href="#material">Ayuda Material</Link>
            </Button>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="absolute -inset-4 bg-primary/20 rounded-xl blur-2xl"></div>
          {supportHeroImage && (
            <Image
              alt={supportHeroImage.description}
              className="relative z-10 w-full aspect-square object-cover rounded-xl shadow-2xl"
              src={supportHeroImage.imageUrl}
              width={600}
              height={600}
              data-ai-hint={supportHeroImage.imageHint}
            />
          )}
          <div className="absolute -bottom-6 -left-6 z-20 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-xl flex items-center gap-4 border border-primary/10">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
              <Heart />
            </div>
            <div>
              <p className="font-bold text-2xl">+1,200</p>
              <p className="text-xs text-slate-500 uppercase font-semibold">
                Gatitos rescatados
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="mb-24" id="material">
        <div className="flex items-end justify-between mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold">Ayuda Material</h2>
            <p className="text-slate-500 max-w-md">
              Suministros esenciales que necesitamos día a día en nuestro
              refugio.
            </p>
          </div>
          <div className="hidden md:block">
            <Link
              className="text-primary font-bold flex items-center gap-2 hover:underline"
              href="#"
            >
              Ver Wishlist Completa <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-lg border border-primary/10 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
              <Utensils className="text-primary group-hover:text-primary-foreground h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Comida Seca y Húmeda</h3>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed">
              Necesitamos alimento de calidad para gatitos de todas las edades,
              especialmente comida húmeda para los más peques.
            </p>
            <Button className="w-full" asChild>
                <Link href="#">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Amazon Wishlist
                </Link>
            </Button>
          </div>
          <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-lg border border-primary/10 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
              <Sparkles className="text-primary group-hover:text-primary-foreground h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Arena Aglomerante</h3>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed">
              El consumo de arena es constante. Preferimos marcas que no
              levanten polvo para proteger sus vías respiratorias.
            </p>
            <Button className="w-full" asChild>
                <Link href="#">
                    <List className="mr-2 h-4 w-4" />
                    Ver Marcas
                </Link>
            </Button>
          </div>
          <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-lg border border-primary/10 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
              <HeartPulse className="text-primary group-hover:text-primary-foreground h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Medicinas y Cuidado</h3>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed">
              Desparasitantes, gasas, suero y vitaminas. Las medicinas son
              vitales para los recién llegados.
            </p>
            <Button className="w-full" asChild>
                <Link href="#">
                    <List className="mr-2 h-4 w-4" />
                    Ver Listado
                </Link>
            </Button>
          </div>
        </div>
      </section>

      <section
        className="mb-24 bg-primary/5 dark:bg-slate-800/30 rounded-xl p-8 md:p-16"
        id="financial"
      >
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold mb-4">Ayuda Económica</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Tu aporte financiero nos permite pagar facturas veterinarias
            críticas y mantener el refugio en óptimas condiciones.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-white dark:bg-slate-900 p-10 rounded-lg shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary px-6 py-2 rounded-bl-lg font-bold text-primary-foreground text-xs tracking-widest uppercase">
              Más impacto
            </div>
            <h3 className="text-2xl font-extrabold mb-4">Apadrina un Gatito</h3>
            <p className="text-slate-500 mb-8">
              Conviértete en el ángel guardián de un gato con necesidades
              especiales mediante una donación mensual.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 text-sm font-medium">
                <CheckCircle2 className="text-primary h-5 w-5" />
                Actualizaciones mensuales por email
              </li>
              <li className="flex items-center gap-3 text-sm font-medium">
                <CheckCircle2 className="text-primary h-5 w-5" />
                Cubre comida y atención veterinaria
              </li>
              <li className="flex items-center gap-3 text-sm font-medium">
                <CheckCircle2 className="text-primary h-5 w-5" />
                Certificado de padrino digital
              </li>
            </ul>
            <Button size="lg" className="w-full text-lg h-auto font-bold">
              Apadrinar desde 10€/mes
            </Button>
          </div>
          <div className="space-y-6">
            <div className="bg-white/50 dark:bg-slate-800/50 p-8 rounded-lg border-2 border-dashed border-primary/30">
              <h4 className="text-xl font-bold mb-4">Donación Puntual</h4>
              <p className="text-sm text-slate-500 mb-6 italic">
                "No hay monto pequeño cuando se trata de salvar vidas."
              </p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">5€</Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">20€</Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">50€</Button>
              </div>
              <div className="relative mb-6">
                <Input
                  className="bg-white dark:bg-slate-700 border-primary/20 rounded-full px-6 py-3 h-auto focus:ring-primary focus:border-primary"
                  placeholder="Otro monto"
                  type="number"
                />
                <span className="absolute right-6 top-3 text-slate-400 font-bold">
                  €
                </span>
              </div>
              <Button size="lg" className="w-full h-auto text-lg dark:bg-slate-200 dark:text-slate-900">
                Donar una vez
              </Button>
            </div>
            <div className="flex items-center justify-center gap-8 text-slate-400">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Pago Seguro
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Transparencia
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-extrabold mb-10 text-center">
          Otras formas de ayudar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-6 p-8 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="w-16 h-16 shrink-0 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
              <Share2 className="text-blue-500 h-8 w-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-1">Difunde en Redes</h4>
              <p className="text-sm text-slate-500 mb-3">
                Compartir un gatito en adopción aumenta sus posibilidades de
                encontrar hogar en un 40%.
              </p>
              <div className="flex gap-4">
                <Link
                  className="text-primary font-bold text-xs uppercase hover:underline"
                  href="#"
                >
                  Instagram
                </Link>
                <Link
                  className="text-primary font-bold text-xs uppercase hover:underline"
                  href="#"
                >
                  Facebook
                </Link>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 p-8 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="w-16 h-16 shrink-0 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
              <Users className="text-orange-500 h-8 w-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-1">Hazte Voluntario</h4>
              <p className="text-sm text-slate-500 mb-3">
                ¿Tienes tiempo libre? Necesitamos manos para el cuidado diario y
                transporte.
              </p>
              <Link
                className="text-primary font-bold text-xs uppercase hover:underline"
                href="/contact"
              >
                Unirme al equipo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
