'use client';

import { Check, CreditCard, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const bankDetails = [
  {
    label: 'Alias',
    value: 'RONRONEO.FELINO.MP',
    isMono: true,
  },
  {
    label: 'CVU',
    value: '0000003100012345678901',
    isMono: true,
  },
  {
    label: 'Titular',
    value: 'Asociación Civil Ronroneo',
    isMono: false,
  },
];

export default function Donations() {
  const { toast } = useToast();
  const qrImage = PlaceHolderImages.find((img) => img.id === 'qrCode');

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value);
    toast({
      title: 'Copiado al portapapeles',
      description: `${value}`,
    });
  };

  return (
    <section className="py-24 bg-white dark:bg-background-dark" id="donar">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            Tu granito de arena para ellos
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            Las donaciones monetarias nos permiten reaccionar rápido ante
            emergencias veterinarias y mantener el stock de arena y limpieza.
            Cada peso suma.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                <Check className="h-5 w-5" />
              </div>
              <span className="font-medium">
                Transparentes: Publicamos balances mensuales
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                <Check className="h-5 w-5" />
              </div>
              <span className="font-medium">
                Directo: El 100% va al bienestar animal
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                <Check className="h-5 w-5" />
              </div>
              <span className="font-medium">
                Seguro: Canales oficiales de transferencia
              </span>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 rounded-xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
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
      </div>
    </section>
  );
}
