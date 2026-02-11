import {
  Utensils,
  Stethoscope,
  Home,
  HeartHandshake,
  Facebook,
  Instagram,
  Mail,
  Search,
  FileText,
  Award,
} from 'lucide-react';

export type Cat = {
  name: string;
  age: string;
  status: string;
  personality: string;
  imageId: string;
};

export const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-nosotros', label: 'Sobre Nosotros' },
  { href: '#adopcion', label: 'Adopción' },
  { href: '#como-apoyar', label: 'Cómo Apoyar' },
  { href: '#blog', label: 'Blog' },
];

export const aboutStats = [
  { value: '+450', label: 'Rescatados' },
  { value: '320', label: 'Adoptados' },
  { value: '15', label: 'Voluntarios' },
  { value: '100%', label: 'Amor' },
];

export const cats: Cat[] = [
  { name: 'Mochi', age: '1 año', status: 'Esterilizado/a', personality: 'Juguetón, cariñoso y un poco travieso. Le encanta perseguir pelotitas.', imageId: 'cat1' },
  { name: 'Luna', age: '2 años', status: 'Esterilizado/a', personality: 'Tímida al principio, pero muy dulce una vez que entra en confianza. Ama las siestas al sol.', imageId: 'cat2' },
  { name: 'Simba', age: '3 años', status: 'Esterilizado/a', personality: 'Un gato majestuoso y tranquilo. Se lleva bien con otros gatos y le gustan los mimos.', imageId: 'cat3' },
  { name: 'Nala', age: '8 meses', status: 'Vacunado/a', personality: 'Curiosa y aventurera. Siempre está explorando y buscando nuevos lugares para jugar.', imageId: 'cat4' },
];

export const adoptionSteps = [
    { step: 1, title: 'Conoce al animal', description: 'Visita nuestro refugio o agenda una videollamada para conocer a tu posible nuevo compañero.', icon: Search },
    { step: 2, title: 'Llena la solicitud', description: 'Completa nuestro formulario de adopción para que conozcamos más de ti y tu estilo de vida.', icon: FileText },
    { step: 3, title: 'Visita al hogar', description: 'Realizamos una visita a tu hogar para asegurarnos que es el lugar adecuado para el gatito.', icon: Home },
    { step: 4, title: 'Firma de contrato', description: 'Firmamos un contrato de adopción donde te comprometes a cuidar del animal.', icon: Award },
];

export const helpMethods = [
  {
    icon: Utensils,
    title: 'Donar Alimento',
    description:
      'Recibimos alimento seco y húmedo de calidad para gatitos y gatos adultos. Es el pilar de su salud.',
    link: '#donar',
    linkText: 'Ver opciones de donación',
    colorClass: 'bg-primary/10 text-primary',
  },
  {
    icon: Stethoscope,
    title: 'Gastos Médicos',
    description:
      'Muchos gatitos llegan con sarna, parásitos o enfermedades. Tu donación paga sus curaciones.',
    link: '#donar',
    linkText: 'Apadrinar un tratamiento',
    colorClass:
      'bg-blue-100 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400',
  },
  {
    icon: Home,
    title: 'Hogar Temporal',
    description:
      'Si no puedes adoptar, puedes abrir tu casa por unas semanas mientras les buscamos familia.',
    link: '#contacto',
    linkText: 'Quiero ser tránsito',
    colorClass:
      'bg-amber-100 dark:bg-amber-900/30 text-amber-500 dark:text-amber-400',
  },
  {
    icon: HeartHandshake,
    title: 'Voluntariado',
    description:
      'Ayúdanos con la limpieza, el cepillado, traslados y a darles amor y socialización a los gatitos.',
    link: '#contacto',
    linkText: 'Quiero ser voluntario',
    colorClass:
      'bg-purple-100 dark:bg-purple-900/30 text-purple-500 dark:text-purple-400',
  },
];

export const socialLinks = {
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  whatsapp: 'https://wa.me/5491123456789',
  email: 'mailto:contacto@ronroneofelino.com',
};

export const footerNavLinks = [
    { href: '#adopcion', label: 'Adoptar' },
    { href: '#blog', label: 'Blog' },
    { href: '#como-apoyar', label: 'Apoyar' },
    { href: '#contacto', label: 'Contacto' },
];

export const blogPosts = [
  {
    title: 'La historia de Pelusa: de la calle a un hogar amoroso',
    excerpt: 'Conoce cómo una pequeña gata encontrada en una caja de cartón encontró una familia que la adora.',
    imageId: 'blog1',
  },
  {
    title: 'Primeros pasos con tu gato adoptado: guía para nuevos dueños',
    excerpt: 'Consejos esenciales para que la adaptación de tu nuevo amigo felino a su hogar sea un éxito.',
    imageId: 'blog2',
  },
  {
    title: '¿Por qué esterilizar es un acto de amor?',
    excerpt: 'Te explicamos la importancia de la esterilización para la salud de tu mascota y para controlar la población de animales.',
    imageId: 'blog3',
  }
];
