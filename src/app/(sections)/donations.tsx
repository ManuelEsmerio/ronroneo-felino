import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { bankDetails } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Donations() {
  const qrImage = PlaceHolderImages.find((img) => img.id === 'qrCode');

  return (
    <section id="donaciones" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">
            Haz tu Donativo
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Cada peso se destina directamente al cuidado y bienestar de los gatitos.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Card className="p-8">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Transferencia Bancaria</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 text-lg">
                {Object.entries(bankDetails).map(([key, value]) => (
                  <li key={key} className="flex flex-col sm:flex-row">
                    <span className="w-28 font-semibold capitalize text-muted-foreground">{key}:</span>
                    <span className="font-mono break-all">{value}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <div className="flex flex-col items-center justify-center">
            <h3 className="font-headline text-3xl font-bold mb-4">o escanea el QR</h3>
            <div className="relative h-64 w-64 rounded-lg overflow-hidden shadow-lg">
              {qrImage && (
                <Image
                  src={qrImage.imageUrl}
                  alt={qrImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={qrImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
