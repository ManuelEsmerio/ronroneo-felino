import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supportMethods } from '@/lib/data';
import { Button } from '@/components/ui/button';

export default function HowToSupport() {
  return (
    <section id="apoyar" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">
            Formas de Apoyar
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Cada gesto de ayuda, por pequeño que sea, hace una gran diferencia.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {supportMethods.map((method) => (
            <Card key={method.title} className="flex flex-col items-center text-center p-6">
              <CardHeader>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary">
                  <method.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardTitle className="font-headline text-2xl">{method.title}</CardTitle>
                <p className="mt-2 text-muted-foreground">{method.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
         <div className="mt-12 text-center">
          <Button asChild size="lg" className="font-headline text-xl">
            <Link href="#donaciones">Hacer un Donativo</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
