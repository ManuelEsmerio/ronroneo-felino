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
  Heart,
  Info,
  Eye,
  Handshake,
  Share2,
  Phone,
  Clock,
  MapPin,
} from 'lucide-react';

export type Cat = {
  name: string;
  age: string;
  status: string;
  personality: string;
  imageId: string;
  story: string;
};

export const navLinks = [
  { href: '/about-us', label: 'Sobre Nosotros' },
  { href: '/adoption', label: 'Adopción' },
  { href: '/support', label: 'Cómo Apoyar' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contacto' },
];

export const aboutStats = [
  { value: '+450', label: 'Rescatados' },
  { value: '320', label: 'Adoptados' },
  { value: '15', label: 'Voluntarios' },
  { value: '100%', label: 'Amor' },
];

export const cats: Cat[] = [
  { name: 'Mochi', age: '1 año', status: 'Esterilizado/a', personality: 'Juguetón, cariñoso y un poco travieso. Le encanta perseguir pelotitas.', imageId: 'cat1', story: 'Mochi fue encontrado maullando en un motor de coche. Tras un buen susto y un chequeo, demostró ser un explorador nato con un corazón de oro.' },
  { name: 'Luna', age: '2 años', status: 'Esterilizado/a', personality: 'Tímida al principio, pero muy dulce una vez que entra en confianza. Ama las siestas al sol.', imageId: 'cat2', story: 'Luna vivía en una colonia de gatos callejeros. Le costó confiar en los humanos, pero ahora es la gata más faldera y agradecida que puedas conocer.' },
  { name: 'Simba', age: '3 años', status: 'Esterilizado/a', personality: 'Un gato majestuoso y tranquilo. Se lleva bien con otros gatos y le gustan los mimos.', imageId: 'cat3', story: 'Simba fue abandonado en nuestro refugio. A pesar de su triste comienzo, es un gato noble y paciente que solo busca un regazo tranquilo donde descansar.' },
  { name: 'Nala', age: '8 meses', status: 'Vacunado/a', personality: 'Curiosa y aventurera. Siempre está explorando y buscando nuevos lugares para jugar.', imageId: 'cat4', story: 'Nala nació en el refugio. Es una bola de energía y alegría que iluminará cualquier hogar con sus travesuras y ronroneos.' },
  { name: 'Oreo', age: '4 años', status: 'Esterilizado/a', personality: 'Independiente y observador. Disfruta de su propio espacio pero busca caricias cuando quiere.', imageId: 'cat5', story: 'Oreo tuvo un dueño que no podía cuidarlo más. Es un gato sabio que sabe lo que quiere: un hogar tranquilo y mucho respeto.'},
  { name: 'Cosmo', age: '1.5 años', status: 'Esterilizado/a', personality: 'Un gato cósmico con un pelaje único. Es muy hablador y te seguirá a todas partes.', imageId: 'cat6', story: 'Cosmo apareció en la puerta de una voluntaria una noche de estrellas. Parece que bajó del cielo para llenar de alegría un hogar.' },
  { name: 'Cleo', age: '5 años', status: 'Esterilizado/a', personality: 'Una reina egipcia en cuerpo de gata. Elegante, distinguida y amante del lujo y las siestas.', imageId: 'cat7', story: 'Cleo fue rescatada de una situación de acaparamiento. Merece un palacio donde ser la reina indiscutible y recibir todas las atenciones.' },
  { name: 'Felix', age: '6 meses', status: 'Vacunado/a', personality: 'Un torbellino de patas y pelos. No hay juguete que se le resista ni rincón que no explore.', imageId: 'cat8', story: 'Felix fue el único superviviente de una camada encontrada en la calle. Su vitalidad es un testamento a sus ganas de vivir.' },
];

export const adoptionSteps = [
    { step: 1, title: 'Busca tu match', description: 'Explora los perfiles de nuestros gatitos y encuentra a tu compañero ideal.', icon: Search },
    { step: 2, title: 'Completa el formulario', description: 'Llena una solicitud contándonos sobre ti y el hogar que ofreces.', icon: FileText },
    { step: 3, title: 'Visita y conoce', description: 'Coordinamos una visita para que interactúes con el gatito y veamos si hay química.', icon: Heart },
    { step: 4, title: 'Adopción responsable', description: 'Firmamos un acuerdo de adopción y te acompañamos en la adaptación.', icon: Award },
];

export const helpMethods = [
  {
    icon: Utensils,
    title: 'Donar Alimento',
    description:
      'Recibimos alimento seco y húmedo de calidad para gatitos y gatos adultos. Es el pilar de su salud.',
    link: '/support',
    linkText: 'Ver opciones de donación',
    colorClass: 'bg-primary/10 text-primary',
  },
  {
    icon: Stethoscope,
    title: 'Gastos Médicos',
    description:
      'Muchos gatitos llegan con sarna, parásitos o enfermedades. Tu donación paga sus curaciones.',
    link: '/support',
    linkText: 'Apadrinar un tratamiento',
    colorClass:
      'bg-blue-100 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400',
  },
  {
    icon: Home,
    title: 'Hogar Temporal',
    description:
      'Si no puedes adoptar, puedes abrir tu casa por unas semanas mientras les buscamos familia.',
    link: '/contact',
    linkText: 'Quiero ser tránsito',
    colorClass:
      'bg-amber-100 dark:bg-amber-900/30 text-amber-500 dark:text-amber-400',
  },
  {
    icon: HeartHandshake,
    title: 'Voluntariado',
    description:
      'Ayúdanos con tareas como la limpieza, cambiar arena, lavar platos, cepillado, y darles amor y socialización.',
    link: '/contact',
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
    { href: '/adoption', label: 'Adoptar' },
    { href: '/blog', label: 'Blog' },
    { href: '/support', label: 'Apoyar' },
    { href: '/contact', label: 'Contacto' },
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

export const volunteers = [
  {
    name: 'Ana Pérez',
    role: 'Coordinadora de Adopciones',
    imageId: 'volunteer-ana',
    quote: 'Un gato es la mejor compañía que podrías pedir.'
  },
  {
    name: 'Carlos Gómez',
    role: 'Rescatista y Cuidador',
    imageId: 'volunteer-carlos',
    quote: 'No hay nada como el ronroneo de un rescatado.'
  },
  {
    name: 'Luisa Fernández',
    role: 'Logística y Eventos',
    imageId: 'volunteer-luisa',
    quote: 'Organizar eventos por ellos es mi mayor alegría.'
  },
  {
    name: 'Javier Rodríguez',
    role: 'Redes Sociales',
    imageId: 'volunteer-javier',
    quote: 'Cuento sus historias para que lleguen a todos.'
  },
];

export const sponsors = [
  {
    name: 'Pet Food Inc.',
    imageId: 'sponsor1',
  },
  {
    name: 'Cat Toys Co.',
    imageId: 'sponsor2',
  },
  {
    name: 'Happy Paws Vet',
    imageId: 'sponsor3',
  },
  {
    name: 'The Meow Foundation',
    imageId: 'sponsor4',
  },
];

export const values = [
  {
    icon: Heart,
    title: 'Empatía',
    description: 'Entendemos cada rescate como una historia única que merece ser tratada con amor, paciencia y máxima dedicación.'
  },
  {
    icon: Eye,
    title: 'Transparencia',
    description: 'Cada recurso que recibimos es destinado íntegramente al bienestar de nuestros gatitos, con rendición de cuentas clara.'
  },
  {
    icon: Handshake,
    title: 'Compromiso',
    description: 'No nos detenemos hasta encontrar el hogar perfecto para cada uno de nuestros rescatados, asegurando su felicidad.'
  }
];
