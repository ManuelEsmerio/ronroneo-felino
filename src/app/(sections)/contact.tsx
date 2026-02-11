'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Mail, Clock, MapPin, PawPrint } from 'lucide-react';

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
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
  const contactCatImage = PlaceHolderImages.find((img) => img.id === 'contact-cat');
  const worldMapImage = PlaceHolderImages.find((img) => img.id === 'world-map');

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
          <h2 className="font-headline text-4xl font-bold text-slate-900 dark:text-white">
            Ponte en Contacto
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            ¿Tienes preguntas sobre adopción o cómo ayudar? ¡Escríbenos!
          </p>
        </div>

        <div className="max-w-6xl mx-auto bg-white dark:bg-slate-800/50 rounded-3xl shadow-lg p-8 md:p-12 border border-slate-100 dark:border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                <div>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nombre</FormLabel>
                                <FormControl>
                                    <Input placeholder="Tu nombre completo" {...field} className="bg-slate-50 dark:bg-slate-800/50 border-transparent rounded-lg py-6 focus:ring-2 focus:ring-primary/50" />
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
                                <FormLabel>Correo Electrónico</FormLabel>
                                <FormControl>
                                    <Input placeholder="tu@email.com" {...field} className="bg-slate-50 dark:bg-slate-800/50 border-transparent rounded-lg py-6 focus:ring-2 focus:ring-primary/50" />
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
                                <FormLabel>Mensaje</FormLabel>
                                <FormControl>
                                    <Textarea
                                    placeholder="Cuéntanos cómo podemos ayudarte..."
                                    className="min-h-[150px] bg-slate-50 dark:bg-slate-800/50 border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/50"
                                    {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <Button type="submit" size="lg" className="w-full font-headline text-lg rounded-full h-auto py-4">Enviar Mensaje</Button>
                        </form>
                    </Form>
                     <div className="mt-6 flex items-center justify-center text-sm text-slate-500">
                        <Clock className="h-4 w-4 mr-2" />
                        Respondemos en menos de 24 ronroneos (horas)
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    {contactCatImage && (
                        <div className="relative w-full max-w-xs rounded-2xl overflow-hidden shadow-lg mb-8 aspect-[4/5]">
                             <Image 
                                src={contactCatImage.imageUrl} 
                                alt={contactCatImage.description} 
                                fill
                                className="object-cover"
                                data-ai-hint={contactCatImage.imageHint}
                                sizes="(max-width: 768px) 100vw, 33vw"
                              />
                        </div>
                    )}
                    <h3 className="font-bold text-lg mb-4 text-slate-700 dark:text-slate-300">O encuéntranos en:</h3>
                    <div className="space-y-4 w-full max-w-xs">
                        <Link href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-100 dark:border-slate-700">
                           <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-yellow-500 flex items-center justify-center text-white">
                             <Instagram className="h-6 w-6" />
                           </div>
                           <div>
                            <span className="text-xs font-bold uppercase text-slate-400">Instagram</span>
                             <p className="font-semibold text-slate-800 dark:text-slate-200">@RonroneoFelino</p>
                           </div>
                        </Link>
                         <Link href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-100 dark:border-slate-700">
                           <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white">
                            <WhatsAppIcon className="h-6 w-6" />
                           </div>
                           <div>
                            <span className="text-xs font-bold uppercase text-slate-400">WhatsApp</span>
                             <p className="font-semibold text-slate-800 dark:text-slate-200">Escríbenos por WhatsApp</p>
                           </div>
                        </Link>
                         <Link href={socialLinks.email} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-100 dark:border-slate-700">
                            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white">
                                <Mail className="h-6 w-6" />
                           </div>
                           <div>
                            <span className="text-xs font-bold uppercase text-slate-400">Email</span>
                             <p className="font-semibold text-slate-800 dark:text-slate-200">Mándanos un correo</p>
                           </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>

        <div className="mt-24 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-bold text-sm uppercase tracking-wider mb-8">
                <MapPin className="h-5 w-5" />
                Ubicación Aproximada
            </div>
            <div className="relative max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
                {worldMapImage && (
                     <Image 
                        src={worldMapImage.imageUrl} 
                        alt={worldMapImage.description} 
                        fill
                        className="object-cover"
                        data-ai-hint={worldMapImage.imageHint}
                        />
                )}
                 <div className="absolute inset-0 bg-black/10"></div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center">
                     <div className="w-16 h-16 bg-primary/80 rounded-full flex items-center justify-center mb-4 shadow-lg ring-4 ring-white/50">
                         <PawPrint className="text-white h-8 w-8 animate-pulse" />
                     </div>
                     <span className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-full font-bold shadow-md text-slate-800 dark:text-white">¡Estamos aquí!</span>
                 </div>
            </div>
        </div>

      </div>
    </section>
  );
}
