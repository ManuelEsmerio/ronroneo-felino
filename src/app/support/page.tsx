'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  Heart,
  HeartPulse,
  List,
  Share2,
  Sparkles,
  Users,
  Utensils,
  CreditCard,
  Copy
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import SupportModal from '../(sections)/support-modal';

const materialHelpData = {
    food: {
        title: 'Comida Seca y Húmeda',
        description: 'Necesitamos alimento de calidad para gatitos de todas las edades, especialmente comida húmeda para los más peques.',
        icon: Utensils,
        categories: {
            'Húmeda (Gatitos)': [
                'Royal Canin Mother & Babycat',
                'Pro Plan Kitten',
                'Vitalcan Complete Kitten',
                'Tiki Cat Velvet Mousse',
                'Les Repas Plaisir Paté',
            ],
            'Seca (Gatitos)': [
                'Royal Canin Kitten',
                'Pro Plan Kitten',
                'Hill’s Science Diet Kitten',
                'Nupec Felino Kitten',
                'Equilibrio Kitten'
            ],
            'Húmeda (Adultos)': [
                'Les Repas Plaisir Multipack',
                'Purina Fancy Feast',
                'Felix Alimento para gato',
                'Sheba Perfect Portions',
                'Halo Comida Húmeda',
                'Meow Mix Market Select',
                'Nulo Cat Paté Variado'
            ],
            'Seca (Adultos)': [
                'Mixi para Gato sabor pollo',
                'maka recetas Maka Receta Original',
                'Care Cat Alimento para gatos',
                'Hi Cat Alimento para Gato',
                'Royal Canin',
                'Hill’s Science Diet',
                'Nupec',
                'Diamond',
                'Taste of the Wild',
            ],
        }
    },
    litter: {
        title: 'Arena Aglomerante',
        description: 'El consumo de arena es constante. Preferimos marcas que no levanten polvo para proteger sus vías respiratorias.',
        icon: Sparkles,
        categories: {
            'Marcas Populares': [
                'Scoop Away Complete',
                'Fresh Step Multi-Cat con Febreze',
                'Arena Para Gato Purrrfect Cat Litter',
                'Purina Tidy Cats',
                'Precious Cat Classic Premium',
                'World’s Best Cat Litter',
                'Katsil Eco Max Natural',
                'Mikato Arena para Gatos',
                'ARM & HAMMER Clump & Seal Platinum',
            ],
            'Marcas Económicas': [
                'Special Kitty',
                'Presentaciones genéricas',
            ],
            'Características': ['Aglomerante', 'Bajo en polvo', 'Sin perfume preferiblemente']
        }
    },
    medicines: {
        title: 'Medicinas y Cuidado',
        description: 'Desparasitantes, gasas, suero y vitaminas. Las medicinas son vitales para los recién llegados.',
        icon: HeartPulse,
        categories: {
            'Calmantes': [
                'Pet Naturals of Vermont',
                'HomePet Feline Anxiety Relief',
                'Aceite Relajante Señor Cat',
                'Spray Antiestrés Natural',
                'Tabletas Calmantes T-relief',
                'Healthy Potions Stress Relief',
            ],
            'Antiparasitarios': ['Total Full LC Gatos', 'Meltra', 'Advocate (pipeta)'],
            'Botiquín': ['Gasas estériles', 'Solución fisiológica', 'Iodo povidona', 'Clorhexidina'],
            'Vitaminas': ['Glicopan Pet', 'Nutri-plus gel', 'Hierro Dextrano']
        }
    }
}

type ModalDataType = typeof materialHelpData.food | typeof materialHelpData.litter | typeof materialHelpData.medicines;


export default function SupportPage() {
  const { toast } = useToast();
  const supportHeroImage = PlaceHolderImages.find(
    (img) => img.id === 'support-hero'
  );
  const qrImage = PlaceHolderImages.find((img) => img.id === 'qrCode');

  const [modalData, setModalData] = useState<ModalDataType | null>(null);
  
  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast({
      title: 'Copiado al portapapeles',
      description: `${value}`,
    });
  };
  
  const bankDetails = [
    { label: 'Alias', value: 'RONRONEO.FELINO.MP', isMono: true },
    { label: 'CVU', value: '0000003100012345678901', isMono: true },
    { label: 'Titular', value: 'Asociación Civil Ronroneo', isMono: false },
  ];
  
  const handleOpenModal = (type: 'food' | 'litter' | 'medicines') => {
    setModalData(materialHelpData[type]);
  }

  return (
    <>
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
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-lg border border-primary/10 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
              <Utensils className="text-primary group-hover:text-primary-foreground h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">{materialHelpData.food.title}</h3>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed">
              {materialHelpData.food.description}
            </p>
            <Button className="w-full" onClick={() => handleOpenModal('food')}>
                <List className="mr-2 h-4 w-4" />
                Ver Marcas Recomendadas
            </Button>
          </div>
          <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-lg border border-primary/10 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
              <Sparkles className="text-primary group-hover:text-primary-foreground h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">{materialHelpData.litter.title}</h3>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed">
              {materialHelpData.litter.description}
            </p>
            <Button className="w-full" onClick={() => handleOpenModal('litter')}>
                <List className="mr-2 h-4 w-4" />
                Ver Marcas Recomendadas
            </Button>
          </div>
          <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-lg border border-primary/10 hover:border-primary transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
              <HeartPulse className="text-primary group-hover:text-primary-foreground h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">{materialHelpData.medicines.title}</h3>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed">
              {materialHelpData.medicines.description}
            </p>
            <Button className="w-full" onClick={() => handleOpenModal('medicines')}>
                <List className="mr-2 h-4 w-4" />
                Ver Listado de Medicinas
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
            críticas y mantener el refugio en óptimas condiciones. Puedes hacerlo vía transferencia bancaria.
          </p>
        </div>
        <div className="bg-slate-900 rounded-xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl max-w-2xl mx-auto">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[120px]"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-1">Datos Bancarios</h3>
                <p className="text-slate-400">Transferencia Directa</p>
              </div>
              <CreditCard className="text-primary h-8 w-8" />
            </div>
            <div className="space-y-8">
              {bankDetails.map((detail) => (
                <div key={detail.label}>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">
                    {detail.label}
                  </label>
                  <div className="flex items-center justify-between bg-white/5 border border-white/10 p-4 rounded-lg">
                    <span
                      className={`text-lg tracking-tight ${
                        detail.isMono
                          ? 'font-mono text-primary'
                          : 'font-medium'
                      }`}
                    >
                      {detail.value}
                    </span>
                    {detail.isMono && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="hover:text-primary transition-colors h-auto w-auto p-0"
                        onClick={() => handleCopy(detail.value)}
                      >
                        <Copy className="h-5 w-5" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-4">
              <div className="p-2 bg-white rounded-lg">
                {qrImage ? (
                  <div className="w-16 h-16 relative">
                    <Image
                      src={qrImage.imageUrl}
                      alt={qrImage.description}
                      fill
                      className="object-cover rounded"
                      data-ai-hint={qrImage.imageHint}
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-slate-200 rounded animate-pulse"></div>
                )}
              </div>
              <p className="text-sm text-slate-400">
                Escanea el código QR para donar rápidamente vía Mercado Pago.
              </p>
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
    {modalData && (
        <SupportModal 
            isOpen={!!modalData}
            onClose={() => setModalData(null)}
            title={modalData.title}
            description={modalData.description}
            icon={modalData.icon}
            categories={modalData.categories}
        />
    )}
    </>
  );
}
