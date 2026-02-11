import {
  Heart,
  Utensils,
  Stethoscope,
  Home,
  HeartHandshake,
  FileText,
  MessageSquare,
  Users,
  Share2,
} from 'lucide-react';

export type Cat = {
  name: string;
  age: string;
  sex: 'Macho' | 'Hembra';
  category: 'Cachorro' | 'Joven' | 'Adulto';
  energy: 'Baja' | 'Media' | 'Alta';
  status: string;
  tags: string[];
  personality: string;
  imageId: string;
  story: string;
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  imageId: string;
  category: 'Finales Felices' | 'Consejos de Salud' | 'Transparencia';
  readTime: number;
  comments: number;
  content: string;
  featured?: boolean;
  aspectRatio?: '4/3' | '3/4' | 'video';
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
  { name: 'Luna', age: '4 meses', sex: 'Hembra', category: 'Cachorro', energy: 'Media', status: 'Esterilizado', tags: ['Esterilizado', 'Cariñoso'], personality: 'A Luna le encanta dormir en el regazo y perseguir pelotas de lana. Es la compañera perfecta.', imageId: 'luna-adopt', story: 'Luna fue encontrada maullando en un motor de coche. Tras un buen susto y un chequeo, demostró ser un explorador nato con un corazón de oro.' },
  { name: 'Simba', age: '1 año', sex: 'Macho', category: 'Joven', energy: 'Alta', status: 'Vacunado', tags: ['Explorador', 'Vacunado'], personality: 'Simba es un explorador nato. Le encanta curiosear cada rincón y es muy juguetón.', imageId: 'simba-adopt', story: 'Simba vivía en una colonia de gatos callejeros. Le costó confiar en los humanos, pero ahora es el gato más faldero y agradecido que puedas conocer.' },
  { name: 'Mochi', age: '2 años', sex: 'Hembra', category: 'Adulto', energy: 'Baja', status: 'Esterilizado', tags: ['Tranquila', 'Elegante'], personality: 'Mochi es tímida al principio, pero una vez que confía, te seguirá por toda la casa.', imageId: 'mochi-adopt', story: 'Mochi fue abandonado en nuestro refugio. A pesar de su triste comienzo, es un gato noble y paciente que solo busca un regazo tranquilo donde descansar.' },
  { name: 'Félix', age: '3 años', sex: 'Macho', category: 'Adulto', energy: 'Media', status: 'Esterilizado', tags: ['Sociable', 'Chato'], personality: 'Félix es un gato muy sociable y vocal. Siempre te dará la bienvenida con un ronroneo.', imageId: 'felix-adopt', story: 'Félix nació en el refugio. Es una bola de energía y alegría que iluminará cualquier hogar con sus travesuras y ronroneos.' },
  { name: 'Pipa', age: '3 meses', sex: 'Hembra', category: 'Cachorro', energy: 'Alta', status: 'En tratamiento', tags: ['Energética', 'Divertida'], personality: 'Pipa es pura energía. Si buscas un compañero de juegos incansable, ella es la indicada.', imageId: 'pipa-adopt', story: 'Pipa tuvo un dueño que no podía cuidarlo más. Es un gato sabio que sabe lo que quiere: un hogar tranquilo y mucho respeto.'},
  { name: 'Oliver', age: '5 años', sex: 'Macho', category: 'Adulto', energy: 'Baja', status: 'Esterilizado', tags: ['Relajado', 'Zen'], personality: 'Oliver es el rey de la casa. Un gato sereno, sabio y extremadamente cariñoso.', imageId: 'oliver-adopt', story: 'Oliver apareció en la puerta de una voluntaria una noche de estrellas. Parece que bajó del cielo para llenar de alegría un hogar.' },
];

export const adoptionSidebarSteps = [
    { title: 'Formulario', description: 'Completa tu solicitud inicial para conocernos mejor.', icon: FileText },
    { title: 'Entrevista', description: 'Conversamos sobre tu estilo de vida y el gatito ideal.', icon: MessageSquare },
    { title: 'Bienvenida', description: '¡El gatito llega a su nuevo hogar para siempre!', icon: Home },
];

export const helpMethods = [
  {
    icon: Heart,
    title: 'Adoptar',
    description: 'Abre tu corazón y tu hogar a un gatito necesitado. Es una experiencia que cambia la vida, tanto para ti como para ellos.',
    link: '/adoption',
    linkText: 'Ver gatitos en adopción',
    colorClass: 'bg-primary/10 text-primary',
  },
  {
    icon: Utensils,
    title: 'Donar Insumos',
    description: 'Comida, arena, medicinas... Cada pequeña donación de insumos nos ayuda a mantener a nuestros rescatados sanos y felices.',
    link: '/support',
    linkText: 'Ver lista de necesidades',
    colorClass: 'bg-blue-100 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400',
  },
  {
    icon: Users,
    title: 'Voluntariado',
    description: 'Tu tiempo es un regalo invaluable. Ayúdanos con la limpieza, socialización, traslados y eventos de adopción.',
    link: '/contact',
    linkText: 'Quiero ser voluntario',
    colorClass: 'bg-amber-100 dark:bg-amber-900/30 text-amber-500 dark:text-amber-400',
  },
  {
    icon: Share2,
    title: 'Difundir',
    description: 'Conviértete en la voz de nuestros gatitos. Compartir sus perfiles en redes sociales multiplica sus chances de encontrar un hogar.',
    link: '#',
    linkText: 'Seguir en Instagram',
    colorClass: 'bg-purple-100 dark:bg-purple-900/30 text-purple-500 dark:text-purple-400',
  },
];

export const socialLinks = {
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  whatsapp: 'https://wa.me/5491123456789',
  email: 'mailto:hola@ronroneofelino.org',
};

export const footerNavLinks = [
  {
    title: 'Explorar',
    links: [
      { href: '/blog', label: 'Finales Felices' },
      { href: '/blog', label: 'Consejos de Salud' },
      { href: '/about-us', label: 'Transparencia' },
      { href: '/adoption', label: 'Nuevos Ingresos' },
    ],
  },
  {
    title: 'Ayuda',
    links: [
      { href: '/adoption', label: 'Cómo Adoptar' },
      { href: '/contact', label: 'Ser Voluntario' },
      { href: '/contact', label: 'Hogar Temporal' },
      { href: '/support', label: 'Donar Insumos' },
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'viaje-de-milo',
    title: 'El Viaje de Milo: De las Calles a una Cama Caliente',
    excerpt: 'Milo fue encontrado bajo una tormenta, débil y asustado. Hoy, su vida ha cambiado por completo gracias a nuestra comunidad.',
    imageId: 'blog-milo',
    category: 'Finales Felices',
    readTime: 8,
    comments: 24,
    content: '<p>La historia de Milo es una de supervivencia y esperanza. Fue encontrado por uno de nuestros voluntarios durante una noche de tormenta, temblando y maullando bajo un coche. Estaba desnutrido y asustado, pero sus ojos mostraban un deseo de vivir.</p><p>Lo llevamos inmediatamente a nuestro refugio, donde recibió atención veterinaria de urgencia. Tenía una leve infección respiratoria y necesitaba ganar peso. Con cuidados, una dieta nutritiva y mucho cariño, Milo comenzó a transformarse. El gatito tímido y asustadizo empezó a mostrar su verdadera personalidad: un felino juguetón, curioso y extremadamente cariñoso.</p><p>Después de dos meses de recuperación, Milo estaba listo para encontrar su hogar definitivo. Publicamos su historia en nuestras redes y la respuesta fue abrumadora. Una familia con experiencia en gatos rescatados se enamoró de él. Hoy, Milo, rebautizado como "Thor" por su nueva familia, duerme en una cama caliente todas las noches y tiene dos hermanos felinos con los que jugar. Su viaje es un recordatorio de por qué hacemos lo que hacemos.</p>',
    featured: true,
  },
  {
    id: 'cuando-ir-al-vet',
    title: '¿Cuándo llevar a tu gato al veterinario?',
    excerpt: 'Identificar las señales sutiles de malestar es vital para la salud a largo plazo de tu felino...',
    imageId: 'blog-vet',
    category: 'Consejos de Salud',
    readTime: 4,
    comments: 12,
    content: '<p>Los gatos son maestros en ocultar el dolor. Por eso, es crucial que los dueños estén atentos a cambios sutiles en su comportamiento. No esperes a que tu gato muestre signos evidentes de enfermedad.</p><h3>Señales de Alerta:</h3><ul><li>Cambios en el apetito o la sed.</li><li>Letargo o falta de interés en jugar.</li><li>Uso inadecuado de la caja de arena.</li><li>Maullidos excesivos o diferentes a lo usual.</li><li>Pérdida de peso repentina.</li></ul><p>Una visita anual al veterinario para un chequeo es fundamental, incluso si tu gato parece sano. La prevención es la mejor medicina.</p>',
    aspectRatio: '4/3',
  },
   {
    id: 'reporte-impacto',
    title: 'Reporte de Impacto: Último Trimestre',
    excerpt: 'Transparencia total sobre cómo tu ayuda se convierte en segundas oportunidades.',
    imageId: 'blog-impact',
    category: 'Transparencia',
    readTime: 2,
    comments: 5,
    content: '<p>Detalles sobre el reporte de impacto...</p>',
  },
  {
    id: 'luna-historia',
    title: 'Luna: De la Timidez al Ronroneo Constante',
    excerpt: 'Nadie pensaba que Luna se adaptaría tan rápido. Su nueva familia nos cuenta cómo fue el primer mes en su hogar...',
    imageId: 'blog-luna-story',
    category: 'Finales Felices',
    readTime: 6,
    comments: 45,
    content: '<p>Contenido completo sobre la historia de Luna...</p>',
    aspectRatio: '3/4',
  },
  {
    id: 'estimulacion-mental',
    title: 'Estimulación Mental: Juegos para Gatos de Interior',
    excerpt: 'Mantener a un gato de interior activo es fundamental para prevenir la obesidad y el estrés...',
    imageId: 'blog-estimulacion',
    category: 'Consejos de Salud',
    readTime: 5,
    comments: 18,
    content: '<p>Contenido completo sobre juegos de interior...</p>',
    aspectRatio: 'video',
  },
  {
    id: 'adoptar-un-senior',
    title: 'Adoptar un Gato Senior: La Experiencia de Beatriz',
    excerpt: 'Muchos temen adoptar gatos adultos, pero Beatriz nos cuenta por qué fue la mejor decisión de su vida...',
    imageId: 'blog-senior',
    category: 'Finales Felices',
    readTime: 10,
    comments: 32,
    content: '<p>Contenido completo sobre adoptar un gato senior...</p>',
    aspectRatio: '4/3',
  },
  {
    id: 'donde-van-donaciones',
    title: '¿A dónde van tus donaciones?',
    excerpt: 'Cada peso cuenta. Estamos comprometidos con la claridad total en el manejo de los recursos que nos brindas.',
    imageId: 'blog-transparency-cta',
    category: 'Transparencia',
    readTime: 3,
    comments: 9,
    content: '<p>Detalles sobre el uso de las donaciones...</p>',
  },
  {
    id: 'importancia-esterilizacion',
    title: 'Esterilizar es un Acto de Amor',
    excerpt: 'Más allá de evitar camadas no deseadas, la esterilización tiene enormes beneficios para la salud y el comportamiento de tu mascota.',
    imageId: 'blog-sterilization',
    category: 'Consejos de Salud',
    readTime: 7,
    comments: 28,
    content: '<p>Contenido completo sobre la esterilización...</p>',
    aspectRatio: '4/3',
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
