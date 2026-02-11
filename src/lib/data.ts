import { Cat, Heart, Gift, Share2, Handshake, DollarSign, Send, HeartHandshake, Home, MessageCircle, MousePointerSquare } from 'lucide-react';

export const navLinks = [
  { href: '#adopcion', label: 'Adoptar' },
  { href: '#apoyar', label: 'Apoyar' },
  { href: '#blog', label: 'Blog' },
  { href: '#contacto', label: 'Contacto' },
];

export type Cat = {
  name: string;
  age: string;
  status: string;
  personality: string;
  imageId: string;
};

export const cats: Cat[] = [
  {
    name: 'Mochi',
    age: '1 año',
    status: 'Esterilizado',
    personality: 'Juguetón y cariñoso, le encanta perseguir pelotitas y dormir siestas al sol.',
    imageId: 'cat1',
  },
  {
    name: 'Luna',
    age: '3 meses',
    status: 'Pendiente esterilización',
    personality: 'Una bolita de pelos tímida al principio, pero muy dulce una vez que entra en confianza.',
    imageId: 'cat2',
  },
  {
    name: 'Simba',
    age: '2 años',
    status: 'Esterilizado',
    personality: 'El rey de la casa. Es independiente, majestuoso y le gusta observar todo desde las alturas.',
    imageId: 'cat3',
  },
  {
    name: 'Nala',
    age: '5 meses',
    status: 'Esterilizada',
    personality: 'Muy curiosa y aventurera. Siempre está explorando nuevos rincones y buscando algo con qué jugar.',
    imageId: 'cat4',
  },
];

export const adoptionSteps = [
    { step: 1, title: 'Elige', description: 'Explora los perfiles de nuestros gatitos y enamórate de tu futuro compañero de vida.', icon: MousePointerSquare },
    { step: 2, title: 'Contacta', description: 'Envíanos un mensaje por WhatsApp o correo para iniciar el proceso y resolver tus dudas.', icon: MessageCircle },
    { step: 3, title: 'Formaliza', description: 'Agenda una visita para conocerlo. Si hay química, formaliza la adopción y llévalo a su nuevo hogar.', icon: HeartHandshake },
];

export const supportMethods = [
    { title: 'Donaciones Económicas', description: 'Ayuda a cubrir gastos veterinarios, medicamentos y mantenimiento del refugio.', icon: DollarSign },
    { title: 'Alimento y Arena', description: 'Aceptamos donaciones de alimento húmedo/seco y arena para mantener a nuestros gatitos sanos y cómodos.', icon: Gift },
    { title: 'Voluntariado', description: 'Tu tiempo es un regalo invaluable. Ayuda con la limpieza, socialización y cuidado diario.', icon: Handshake },
    { title: 'Apadrina una Esterilización', description: 'Cubre el costo de la esterilización de un gatito para controlar la sobrepoblación felina.', icon: Heart },
    { title: 'Comparte en Redes', description: 'Ayúdanos a llegar a más personas compartiendo nuestras publicaciones y perfiles de gatitos.', icon: Share2 },
    { title: 'Hogar Temporal', description: 'Ofrece un espacio seguro y temporal para un gatito mientras encuentra su hogar definitivo.', icon: Home },
];

export const bankDetails = {
    Banco: 'Banco Felino Intergaláctico',
    Titular: 'Ronroneo Felino A.C.',
    Cuenta: '123-4567890-1',
    CLABE: '012345678901234567',
};

export const blogPosts = [
  {
    title: 'La increíble historia de Mochi',
    excerpt: 'Descubre cómo Mochi pasó de vivir en las calles a convertirse en el gato más mimoso del refugio.',
    imageId: 'blog1',
  },
  {
    title: 'Consejos para nuevos adoptantes',
    excerpt: '¿Acabas de adoptar? Te damos los mejores consejos para que la adaptación de tu nuevo amigo sea un éxito.',
    imageId: 'blog2',
  },
  {
    title: 'Actualización: ¡Simba fue adoptado!',
    excerpt: 'Celebramos que nuestro querido Simba ha encontrado su hogar para siempre. ¡Mira las fotos con su nueva familia!',
    imageId: 'blog3',
  },
];


export const socialLinks = {
    instagram: 'https://instagram.com',
    whatsapp: 'https://wa.me/1234567890', // Replace with a real number
    email: 'mailto:contacto@ronroneofelino.com'
}
