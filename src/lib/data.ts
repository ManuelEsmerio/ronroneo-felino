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
  { name: 'Luna', age: '4 meses', sex: 'Hembra', category: 'Cachorro', energy: 'Media', status: 'Esterilizado', tags: ['Esterilizado', 'Cariñoso'], personality: 'A Luna le encanta dormir en el regazo y perseguir pelotas de lana. Es la compañera perfecta.', imageId: 'luna-adopt', story: 'Luna fue encontrada maullando en el motor de un coche en una fría mañana. Estaba aterrada y sola. Tras un rescate cuidadoso, demostró ser una gatita increíblemente resiliente. Superó su miedo inicial y ahora es una bola de amor que busca constantemente un regazo cálido y caricias suaves.' },
  { name: 'Simba', age: '1 año', sex: 'Macho', category: 'Joven', energy: 'Alta', status: 'Vacunado', tags: ['Explorador', 'Vacunado'], personality: 'Simba es un explorador nato. Le encanta curiosear cada rincón y es muy juguetón.', imageId: 'simba-adopt', story: 'Simba era el líder de una pequeña colonia de gatos callejeros. A pesar de su valentía, la vida en la calle era dura. Le costó un tiempo aprender a confiar en los humanos, pero con paciencia y mucho cariño, ahora es el primero en recibirte en la puerta, esperando su dosis diaria de mimos. Es un testimonio de que el amor puede con todo.' },
  { name: 'Mochi', age: '2 años', sex: 'Hembra', category: 'Adulto', energy: 'Baja', status: 'Esterilizado', tags: ['Tranquila', 'Elegante'], personality: 'Mochi es tímida al principio, pero una vez que confía, te seguirá por toda la casa.', imageId: 'mochi-adopt', story: 'Mochi fue abandonada en una caja fuera de nuestro refugio. Su mirada triste nos rompió el corazón. A pesar de su comienzo injusto, es un alma noble y paciente que solo busca un hogar tranquilo donde pueda sentirse segura y amada. Su lealtad es inquebrantable una vez que te ganas su confianza.' },
  { name: 'Félix', age: '3 años', sex: 'Macho', category: 'Adulto', energy: 'Media', status: 'Esterilizado', tags: ['Sociable', 'Chato'], personality: 'Félix es un gato muy sociable y vocal. Siempre te dará la bienvenida con un ronroneo.', imageId: 'felix-adopt', story: 'Félix nació en el refugio, hijo de una gata rescatada. Desde pequeño, ha sido una bola de energía y alegría. Su personalidad extrovertida y su amor por la gente lo convierten en el alma de la fiesta. Está listo para llenar de risas y travesuras cualquier hogar.' },
  { name: 'Pipa', age: '3 meses', sex: 'Hembra', category: 'Cachorro', energy: 'Alta', status: 'En tratamiento', tags: ['Energética', 'Divertida'], personality: 'Pipa es pura energía. Si buscas un compañero de juegos incansable, ella es la indicada.', imageId: 'pipa-adopt', story: 'Pipa fue entregada por una persona que ya no podía cuidarla. Es una gatita increíblemente inteligente y sabia para su corta edad. Sabe exactamente lo que quiere: un hogar lleno de respeto, juegos y muchas siestas al sol.'},
  { name: 'Oliver', age: '5 años', sex: 'Macho', category: 'Adulto', energy: 'Baja', status: 'Esterilizado', tags: ['Relajado', 'Zen'], personality: 'Oliver es el rey de la casa. Un gato sereno, sabio y extremadamente cariñoso.', imageId: 'oliver-adopt', story: 'Oliver apareció en la puerta de una de nuestras voluntarias una noche estrellada, como si hubiera caído del cielo. Es un gato con una calma y una sabiduría que impresiona. Parece entenderlo todo. Está buscando un hogar tranquilo donde pueda compartir su paz y su inmenso amor.' },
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
    content: `
      <p>La historia de Milo es un poderoso recordatorio de resiliencia y esperanza. Fue descubierto por un voluntario una noche de tormenta, temblando bajo un coche, con un maullido que apenas se oía. Estaba desnutrido, asustado y solo, pero sus ojos guardaban una chispa de vida que nos negamos a dejar apagar.</p>
      <p>Inmediatamente, lo llevamos al calor y seguridad del refugio, donde recibió atención veterinaria urgente. Sufría una infección respiratoria y necesitaba desesperadamente ganar peso. Con tratamiento médico, una dieta nutritiva y, sobre todo, un torrente de amor y paciencia, Milo comenzó su increíble transformación. El gatito tímido que se escondía en cualquier rincón empezó a dar paso a un felino curioso, juguetón y profundamente cariñoso.</p>
      <p>Tras dos meses de recuperación, Milo estaba listo para su próximo gran paso: encontrar un hogar para siempre. Compartimos su historia en redes sociales y la respuesta fue abrumadora. Una familia con experiencia en gatos rescatados se enamoró de su espíritu luchador. Hoy, Milo, rebautizado como "Thor" por su nueva familia, duerme en una cama mullida, tiene dos hermanos felinos con los que trama travesuras y recibe todo el amor que un día le fue negado. Su viaje nos inspira a seguir adelante, un rescate a la vez.</p>
    `,
    featured: true,
  },
  {
    id: 'importancia-esterilizacion',
    title: 'Esterilizar es un Acto de Amor: Mitos y Realidades',
    excerpt: 'Más allá de evitar camadas no deseadas, la esterilización tiene enormes beneficios para la salud y el comportamiento de tu mascota.',
    imageId: 'blog-sterilization',
    category: 'Consejos de Salud',
    readTime: 7,
    comments: 28,
    content: `
      <h3>¿Por qué esterilizar es tan importante?</h3>
      <p>La esterilización (y castración en machos) es uno de los mayores actos de amor y responsabilidad que puedes ofrecer a tu mascota y a la comunidad. No solo previene el nacimiento de camadas no deseadas que a menudo terminan en situación de calle, sino que también ofrece beneficios significativos para la salud y el comportamiento de tu gato.</p>
      
      <h4>Mito 1: "Mi gato cambiará su personalidad."</h4>
      <p><strong>Realidad:</strong> ¡Para mejor! Un gato esterilizado suele ser más tranquilo, cariñoso y menos propenso a la frustración y el estrés relacionados con el celo. Los machos reducen comportamientos como el marcaje con orina y las escapadas en busca de hembras.</p>

      <h4>Mito 2: "Es bueno que tengan al menos una camada."</h4>
      <p><strong>Realidad:</strong> No existe evidencia científica que respalde esta idea. De hecho, el embarazo y el parto conllevan riesgos para la salud de la madre. Además, encontrar hogares responsables para toda una camada es un desafío enorme.</p>

      <h4>Beneficios para la Salud:</h4>
      <ul>
        <li><strong>En hembras:</strong> Reduce drásticamente el riesgo de cáncer de mama e infecciones uterinas (piómetra), que pueden ser mortales.</li>
        <li><strong>En machos:</strong> Elimina el riesgo de cáncer de testículos y reduce la incidencia de problemas de próstata.</li>
        <li><strong>En general:</strong> Aumenta la esperanza de vida de tu mascota al prevenir enfermedades y comportamientos de riesgo, como peleas y accidentes al escapar.</li>
      </ul>
      <p>Al esterilizar, no solo mejoras la calidad de vida de tu compañero felino, sino que también te conviertes en parte de la solución al problema de la sobrepoblación animal. Es una decisión responsable que salva vidas.</p>
    `,
    aspectRatio: '4/3',
  },
  {
    id: 'adoptar-un-senior',
    title: 'Adoptar un Gato Senior: La Experiencia de Beatriz',
    excerpt: 'Muchos temen adoptar gatos adultos, pero Beatriz nos cuenta por qué fue la mejor decisión de su vida...',
    imageId: 'blog-senior',
    category: 'Finales Felices',
    readTime: 10,
    comments: 32,
    content: `
      <p>"Siempre había adoptado gatitos cachorros", nos cuenta Beatriz, mientras acaricia a Leo, un majestuoso gato atigrado de 10 años. "Supongo que, como muchos, pensaba que era la única forma de crear un vínculo fuerte. Estaba tan equivocada."</p>
      <p>Beatriz conoció a Leo en uno de nuestros eventos de adopción. Mientras todos se arremolinaban alrededor de los gatitos juguetones, Leo observaba con calma desde un rincón. "Sus ojos tenían una sabiduría que me atrajo de inmediato. No pedía atención a gritos, simplemente estaba allí, esperando con una paciencia infinita."</p>
      <h4>Saltarse la "Etapa Caótica"</h4>
      <p>Una de las grandes ventajas que Beatriz descubrió fue la tranquilidad. "Con Leo, me salté la etapa de los arañazos en los muebles y las cortinas trepadas. Ya tenía su personalidad formada: es un caballero. Sabe usar su arenero, entiende de rutinas y su mayor alegría es acurrucarse a mi lado mientras leo un libro."</p>
      <h4>Un Vínculo Instantáneo</h4>
      <p>"La gente cree que un gato adulto no se adaptará o no te querrá igual. Nada más lejos de la realidad. Desde la primera noche, durmió a los pies de mi cama. Es como si supiera que le di una segunda oportunidad. La gratitud que se siente en su ronroneo es algo que no puedo describir con palabras. Adoptar a Leo no solo le cambió la vida a él, me la cambió a mí. Me enseñó sobre el amor paciente, la gratitud y la belleza de las segundas oportunidades."</p>
    `,
    aspectRatio: '4/3',
  },
  {
    id: 'alimentos-peligrosos',
    title: 'Alimentos Peligrosos para Gatos: Lo que Debes Evitar',
    excerpt: 'Algunos alimentos comunes en nuestra cocina pueden ser tóxicos para los felinos. ¡Mantén a tu gato seguro!',
    imageId: 'blog-vet',
    category: 'Consejos de Salud',
    readTime: 5,
    comments: 15,
    content: `
      <p>Aunque tu gato te ponga su carita más tierna mientras cocinas, es crucial saber que muchos alimentos humanos son peligrosos para ellos. Su metabolismo es muy diferente al nuestro.</p>
      <h3>Lista de Alimentos Prohibidos:</h3>
      <ul>
        <li><strong>Cebolla, Ajo y Puerro:</strong> Pueden dañar sus glóbulos rojos y causar anemia.</li>
        <li><strong>Chocolate y Cafeína:</strong> Son altamente tóxicos y pueden causar problemas cardíacos y neurológicos.</li>
        <li><strong>Uvas y Pasas:</strong> Pueden provocar insuficiencia renal aguda.</li>
        <li><strong>Alcohol:</strong> Incluso en pequeñas cantidades, puede causar intoxicación, coma y muerte.</li>
        <li><strong>Lácteos:</strong> La mayoría de los gatos son intolerantes a la lactosa y pueden sufrir problemas digestivos.</li>
        <li><strong>Huesos Cocidos:</strong> Pueden astillarse y causar obstrucciones o perforaciones en el tracto digestivo.</li>
        <li><strong>Atún enlatado para humanos:</strong> No proporciona todos los nutrientes que un gato necesita y en exceso puede causar problemas de salud.</li>
      </ul>
      <p>Ante la duda, ofrécele siempre alimentos formulados específicamente para gatos. Si sospechas que tu gato ha ingerido algo tóxico, contacta a tu veterinario de inmediato.</p>
    `,
    aspectRatio: '4/3',
  },
  {
    id: 'luna-historia',
    title: 'Luna: De la Timidez al Ronroneo Constante',
    excerpt: 'Nadie pensaba que Luna se adaptaría tan rápido. Su nueva familia nos cuenta cómo fue el primer mes en su hogar...',
    imageId: 'blog-luna-story',
    category: 'Finales Felices',
    readTime: 6,
    comments: 45,
    content: `
      <p>Cuando la familia de Carla adoptó a Luna, una preciosa panterita que había sido rescatada de un motor de coche, sabían que necesitaban tener paciencia. "Los primeros días, Luna era una sombra. Se escondía debajo del sofá y solo salía a comer cuando no había nadie cerca", recuerda Carla.</p>
      <h4>La Paciencia es la Clave</h4>
      <p>En lugar de forzar la interacción, la familia le dio su espacio. Le hablaban con suavidad, dejaban sus juguetes favoritos cerca de su escondite y simplemente pasaban tiempo en la misma habitación, permitiendo que ella se acostumbrara a su presencia.</p>
      <p>"La primera vez que se frotó contra mi pierna, casi lloro de la emoción", dice Carla. "Fue un gesto pequeño, pero significaba un mundo. A partir de ahí, cada día era un nuevo avance. Primero un ronroneo tímido, luego se atrevió a subir al sofá y, finalmente, una noche, se acurrucó a mi lado en la cama."</p>
      <h4>Un Hogar Lleno de Amor</h4>
      <p>Hoy, Luna es la reina de la casa. Recibe a las visitas, pide mimos constantemente y llena cada rincón con su alegría. Su historia es un hermoso recordatorio de que con paciencia y amor, incluso el gatito más asustado puede florecer y convertirse en el compañero más leal y cariñoso.</p>
    `,
    aspectRatio: '3/4',
  },
   {
    id: 'reporte-impacto',
    title: 'Reporte de Impacto: Último Trimestre',
    excerpt: 'Transparencia total sobre cómo tu ayuda se convierte en segundas oportunidades.',
    imageId: 'blog-impact',
    category: 'Transparencia',
    readTime: 2,
    comments: 5,
    content: '<p>En Ronroneo Felino, creemos que la transparencia es la base de la confianza. Queremos que sepas exactamente cómo cada donación, cada hora de voluntariado y cada vez que compartes una de nuestras publicaciones, se traduce en un impacto real. Durante el último trimestre, gracias a tu apoyo, hemos logrado: Rescatar a 24 gatos de situaciones de vulnerabilidad. Brindar tratamiento veterinario completo a 18 de ellos. Encontrar hogares amorosos para 15 gatitos. ¡Y mucho más! Accede al reporte completo para ver el desglose de nuestros gastos y los logros que hemos alcanzado juntos.</p>',
  },
  {
    id: 'donde-van-donaciones',
    title: '¿A dónde van tus donaciones?',
    excerpt: 'Cada peso cuenta. Estamos comprometidos con la claridad total en el manejo de los recursos que nos brindas.',
    imageId: 'blog-transparency-cta',
    category: 'Transparencia',
    readTime: 3,
    comments: 9,
    content: '<p>Tu generosidad es el motor de nuestra misión. Cada donación, sin importar el monto, se destina directamente a cubrir las necesidades de nuestros rescatados. Esto incluye: <strong>Atención Veterinaria:</strong> Esterilizaciones, vacunas, tratamientos para enfermedades y cirugías de emergencia. <strong>Alimentación:</strong> Comida de alta calidad para gatitos y adultos. <strong>Insumos:</strong> Arena, productos de limpieza, transportadoras y medicinas. Publicamos nuestros informes financieros anualmente para que puedas ver el impacto directo de tu contribución.</p>',
  },
  {
    id: 'dos-gatos-mejor-que-uno',
    title: '¿Compañeros de por vida? Por qué dos gatos suelen ser mejor que uno',
    excerpt: 'Adoptar dos gatos juntos puede ser una de las mejores decisiones para su bienestar y felicidad.',
    imageId: 'blog-estimulacion',
    category: 'Consejos de Salud',
    readTime: 6,
    comments: 22,
    content: `
      <p>Si estás pensando en adoptar, es posible que te preguntes si deberías llevar a casa uno o dos gatos. Si bien cada situación es única, adoptar una pareja de gatos, especialmente si son hermanos de camada o ya tienen un vínculo, ofrece enormes beneficios.</p>
      <h3>Compañía Constante</h3>
      <p>Los gatos, aunque a menudo se perciben como solitarios, son seres sociales. Tener un compañero felino significa que nunca estarán verdaderamente solos, especialmente cuando no estás en casa. Esto reduce la ansiedad por separación y el aburrimiento.</p>
      <h3>Ejercicio y Juego Natural</h3>
      <p>Dos gatos se persiguen, juegan a las luchas y se acicalan mutuamente. Este tipo de interacción es mucho más enriquecedora que cualquier juguete y les ayuda a mantenerse física y mentalmente activos, previniendo la obesidad y problemas de comportamiento.</p>
      <h3>Aprendizaje Social</h3>
      <p>Los gatitos que crecen juntos aprenden importantes habilidades sociales, como la inhibición de la mordida. Se enseñan mutuamente los límites del juego rudo, lo que resulta en gatos adultos más equilibrados y amables con los humanos.</p>
      <p>Adoptar dos gatos no duplica el trabajo, ¡duplica el amor! Y le das a dos seres la oportunidad de vivir juntos la vida que se merecen.</p>
    `,
    aspectRatio: 'video',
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
