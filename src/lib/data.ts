import {
  Utensils,
  Stethoscope,
  Home,
  HeartHandshake,
  Facebook,
  Instagram,
  Mail,
} from 'lucide-react';

export const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-nosotros', label: 'Sobre Nosotros' },
  { href: '#como-apoyar', label: 'Cómo Apoyar' },
];

export const aboutStats = [
  { value: '+450', label: 'Rescatados' },
  { value: '320', label: 'Adoptados' },
  { value: '15', label: 'Voluntarios' },
  { value: '100%', label: 'Amor' },
];

export const helpMethods = [
  {
    icon: Utensils,
    title: 'Donar Alimento',
    description:
      'Recibimos alimento seco y húmedo de calidad para gatitos y gatos adultos. Es el pilar de su salud.',
    link: '#',
    linkText: 'Ver marcas recomendadas',
    colorClass: 'bg-primary/10 text-primary',
  },
  {
    icon: Stethoscope,
    title: 'Gastos Médicos',
    description:
      'Muchos gatitos llegan con sarna, parásitos o enfermedades respiratorias. Tu donación paga sus curaciones.',
    link: '#',
    linkText: 'Apadrinar un tratamiento',
    colorClass:
      'bg-blue-100 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400',
  },
  {
    icon: Home,
    title: 'Hogar Temporal',
    description:
      'Si no puedes adoptar permanentemente, puedes abrir tu casa por unas semanas mientras les buscamos familia.',
    link: '#',
    linkText: 'Ser tránsito',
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
    { href: '#testimonios', label: 'Testimonios' },
    { href: '#contacto', label: 'Contacto' },
];
