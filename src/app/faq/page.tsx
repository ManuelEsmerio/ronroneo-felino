import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: '¿Cuál es el costo de adopción?',
    answer:
      'No cobramos una tarifa de adopción. Sin embargo, aceptamos donaciones voluntarias para ayudarnos a cubrir los costos de vacunación, esterilización y cuidados generales de nuestros gatitos. Tu generosidad nos permite seguir rescatando más vidas.',
  },
  {
    question: '¿Todos los gatos están esterilizados y vacunados?',
    answer:
      'Sí, todos nuestros gatos adultos se entregan esterilizados y con su esquema de vacunación al día. Los cachorros que son demasiado jóvenes para ser esterilizados se entregan con un compromiso de esterilización que debe cumplirse a los 6 meses de edad.',
  },
  {
    question: '¿Qué necesito para adoptar?',
    answer:
      'Debes ser mayor de edad, completar nuestro formulario de adopción y pasar una breve entrevista. Buscamos hogares responsables que puedan proveer un ambiente seguro y amoroso. Es importante que todas las ventanas del hogar tengan protección para evitar caídas.',
  },
  {
    question: '¿Puedo adoptar si vivo en un apartamento?',
    answer:
      '¡Por supuesto! Muchos de nuestros gatos son perfectos para la vida en un apartamento, siempre y cuando el espacio sea seguro. Exigimos que todas las ventanas, balcones y terrazas tengan mallas de seguridad para prevenir accidentes.',
  },
  {
    question: '¿Qué pasa si el gato no se adapta a mi hogar?',
    answer:
      'Entendemos que a veces las cosas no funcionan. Ofrecemos un período de adaptación de dos semanas. Si durante ese tiempo la adaptación no es exitosa, puedes devolver el gatito al refugio. Nuestro principal objetivo es el bienestar tanto del gato como de la familia.',
  },
  {
    question: '¿Pueden enviarme el gato a otra ciudad?',
    answer:
      'Actualmente, solo realizamos adopciones dentro de la Ciudad de México y sus alrededores para poder realizar un seguimiento adecuado. No realizamos envíos a otras ciudades o países.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
          Preguntas Frecuentes
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400">
          Respuestas a las dudas más comunes sobre nuestro proceso de adopción.
        </p>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-lg font-bold text-left hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
