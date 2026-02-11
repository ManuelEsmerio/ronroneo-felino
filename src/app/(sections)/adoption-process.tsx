import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { adoptionSteps } from '@/lib/data';

export default function AdoptionProcess() {
  return (
    <section id="proceso-adopcion" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">
            Nuestro Proceso de Adopción
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            En cuatro simples pasos, puedes cambiar una vida para siempre.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {adoptionSteps.map((step) => (
            <Card key={step.step} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <span className="text-2xl font-bold">{step.step}</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="font-headline text-2xl">
                  {step.title}
                </CardTitle>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg" className="font-headline text-xl">Quiero Adoptar</Button>
        </div>
      </div>
    </section>
  );
}
