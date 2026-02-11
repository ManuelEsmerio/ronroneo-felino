import {
  Utensils,
  Stethoscope,
  Home,
  HeartHandshake,
  FileText,
  MessageSquare,
} from 'lucide-react';

export type Cat = {
  name: string;
  age: string;
  sex: 'Macho' | 'Hembra';
  category: 'Cachorro' | 'Joven' | 'Adulto';
  tags: string[];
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
  { name: 'Luna', age: '4 meses', sex: 'Hembra', category: 'Cachorro', tags: ['Esterilizado', 'Cariñoso'], personality: 'A Luna le encanta dormir en el regazo y perseguir pelotas de lana. Es la compañera perfecta.', imageId: 'luna-adopt', story: 'Luna fue encontrada maullando en un motor de coche. Tras un buen susto y un chequeo, demostró ser un explorador nato con un corazón de oro.' },
  { name: 'Simba', age: '1 año', sex: 'Macho', category: 'Joven', tags: ['Explorador', 'Vacunado'], personality: 'Simba es un explorador nato. Le encanta curiosear cada rincón y es muy juguetón.', imageId: 'simba-adopt', story: 'Simba vivía en una colonia de gatos callejeros. Le costó confiar en los humanos, pero ahora es el gato más faldero y agradecido que puedas conocer.' },
  { name: 'Mochi', age: '2 años', sex: 'Hembra', category: 'Adulto', tags: ['Tranquila', 'Elegante'], personality: 'Mochi es tímida al principio, pero una vez que confía, te seguirá por toda la casa.', imageId: 'mochi-adopt', story: 'Mochi fue abandonado en nuestro refugio. A pesar de su triste comienzo, es un gato noble y paciente que solo busca un regazo tranquilo donde descansar.' },
  { name: 'Félix', age: '3 años', sex: 'Macho', category: 'Adulto', tags: ['Sociable', 'Chato'], personality: 'Félix es un gato muy sociable y vocal. Siempre te dará la bienvenida con un ronroneo.', imageId: 'felix-adopt', story: 'Félix nació en el refugio. Es una bola de energía y alegría que iluminará cualquier hogar con sus travesuras y ronroneos.' },
  { name: 'Pipa', age: '3 meses', sex: 'Hembra', category: 'Cachorro', tags: ['Energética', 'Divertida'], personality: 'Pipa es pura energía. Si buscas un compañero de juegos incansable, ella es la indicada.', imageId: 'pipa-adopt', story: 'Pipa tuvo un dueño que no podía cuidarlo más. Es un gato sabio que sabe lo que quiere: un hogar tranquilo y mucho respeto.'},
  { name: 'Oliver', age: '5 años', sex: 'Macho', category: 'Adulto', tags: ['Relajado', 'Zen'], personality: 'Oliver es el rey de la casa. Un gato sereno, sabio y extremadamente cariñoso.', imageId: 'oliver-adopt', story: 'Oliver apareció en la puerta de una voluntaria una noche de estrellas. Parece que bajó del cielo para llenar de alegría un hogar.' },
];

export const adoptionSidebarSteps = [
    { title: 'Formulario', description: 'Completa tu solicitud inicial para conocernos mejor.', icon: FileText },
    { title: 'Entrevista', description: 'Conversamos sobre tu estilo de vida y el gatito ideal.', icon: MessageSquare },
    { title: 'Bienvenida', description: '¡El gatito llega a su nuevo hogar para siempre!', icon: Home },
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
  email: 'mailto:hola@ronroneofelino.org',
};

export const footerNavLinks = [
    { href: '/about-us', label: 'Nuestra Historia' },
    { href: '/blog', label: 'Casos de Éxito' },
    { href: '/support', label: 'Transparencia' },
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
    icon: HeartHandshake,
    title: 'Empatía',
    description: 'Entendemos cada rescate como una historia única que merece ser tratada con amor, paciencia y máxima dedicación.'
  },
  {
    icon: FileText,
    title: 'Transparencia',
    description: 'Cada recurso que recibimos es destinado íntegramente al bienestar de nuestros gatitos, con rendición de cuentas clara.'
  },
  {
    icon: Home,
    title: 'Compromiso',
    description: 'No nos detenemos hasta encontrar el hogar perfecto para cada uno de nuestros rescatados, asegurando su felicidad.'
  }
];
