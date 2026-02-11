'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import Link from 'next/link';
import { Instagram, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon';
import { socialLinks } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Tu nombre debe tener al menos 2 caracteres.',
  }),
  email: z.string().email({
    message: 'Por favor, introduce un correo electrónico válido.',
  }),
  message: z.string().min(10, {
    message: 'Tu mensaje debe tener al menos 10 caracteres.',
  }),
});

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Mensaje Enviado (simulación)",
      description: "Gracias por contactarnos. En un sitio real, tu mensaje habría sido enviado.",
    });
    form.reset();
  }

  return (
    <section id="contacto" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold text-primary">
            Ponte en Contacto
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            ¿Tienes preguntas sobre adopción o cómo ayudar? ¡Escríbenos!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Nombre</FormLabel>
                      <FormControl>
                        <Input placeholder="Tu nombre completo" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Correo Electrónico</FormLabel>
                      <FormControl>
                        <Input placeholder="tu@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Mensaje</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Cuéntanos cómo podemos ayudarte..."
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="lg" className="font-headline text-lg">Enviar Mensaje</Button>
              </form>
            </Form>
          </div>
          <div className="flex flex-col items-center justify-start space-y-6">
             <h3 className="font-headline text-2xl font-bold text-center">O encuéntranos en:</h3>
            <Link href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg transition-colors hover:text-primary">
              <Instagram className="h-8 w-8" />
              <span>@RonroneoFelino</span>
            </Link>
            <Link href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg transition-colors hover:text-primary">
              <WhatsAppIcon className="h-8 w-8" />
              <span>Escríbenos por WhatsApp</span>
            </Link>
             <Link href={socialLinks.email} className="flex items-center gap-3 text-lg transition-colors hover:text-primary">
              <Mail className="h-8 w-8" />
              <span>Mándanos un correo</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
