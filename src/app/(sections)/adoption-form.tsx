'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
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
import { useToast } from '@/hooks/use-toast';
import type { Cat } from '@/lib/data';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Tu nombre debe tener al menos 2 caracteres.' }),
  email: z.string().email({ message: 'Por favor, introduce un correo electrónico válido.' }),
  phone: z.string().min(8, { message: 'Por favor, introduce un número de teléfono válido.' }),
  address: z.string().min(10, { message: 'Tu dirección debe tener al menos 10 caracteres.' }),
  reason: z.string().min(20, { message: 'Tu mensaje debe tener al menos 20 caracteres.' }),
});

interface AdoptionFormProps {
  cat: Cat;
  onFormSubmit: () => void;
}

export default function AdoptionForm({ cat, onFormSubmit }: AdoptionFormProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
      reason: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log({ ...values, catToAdopt: cat.name });
    toast({
      title: 'Solicitud de Adopción Enviada',
      description: `Gracias por tu interés en adoptar a ${cat.name}. Nos pondremos en contacto contigo pronto.`,
    });
    onFormSubmit();
    form.reset();
  }

  return (
    <div className="p-1">
        <h3 className="font-headline text-2xl mb-2 text-center">Formulario de Adopción para <span className="text-primary">{cat.name}</span></h3>
        <p className="text-muted-foreground text-center mb-6">Completa el formulario para iniciar el proceso.</p>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Nombre Completo</FormLabel>
                    <FormControl>
                        <Input placeholder="Tu nombre" {...field} />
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
                        <Input placeholder="tu@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
             <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Teléfono</FormLabel>
                    <FormControl>
                        <Input placeholder="Tu número de teléfono" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Dirección</FormLabel>
                    <FormControl>
                        <Input placeholder="Tu dirección completa" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
                <FormItem>
                <FormLabel>¿Por qué quieres adoptar a {cat.name}?</FormLabel>
                <FormControl>
                    <Textarea
                    placeholder="Cuéntanos sobre tu hogar y por qué serías un buen adoptante..."
                    className="min-h-[120px]"
                    {...field}
                    />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <Button type="submit" size="lg" className="w-full font-headline text-lg">Enviar Solicitud</Button>
        </form>
        </Form>
    </div>
  );
}
