import type { FAQItem } from '@/config/schemas';

// Preguntas frecuentes de la página de inicio.
// Fuente única usada tanto por el componente Faq como por el schema FAQPage.
export const HOME_FAQS: FAQItem[] = [
  {
    question: '¿Sois una agencia de viajes?',
    answer:
      'Sí, pero no una agencia tradicional. Como cualquier agencia, nos encargamos de reservar los vuelos, alojamientos, transportes y actividades, así que no tienes que gestionar ninguna reserva por tu cuenta. Lo que no hacemos es vender paquetes de catálogo: cada viaje lo diseñamos desde cero y a tu medida, con un itinerario día a día, rutas optimizadas y recomendaciones basadas en nuestra propia experiencia.',
  },
  {
    question: '¿Qué incluye exactamente vuestro servicio?',
    answer:
      'Nuestro servicio incluye la planificación completa de tu viaje, totalmente personalizada según tus gustos, presupuesto y estilo de viaje. Diseñamos un itinerario detallado día por día, optimizamos rutas y transporte, seleccionamos actividades y recomendaciones, y te damos acceso a una app de viaje con mapas digitales, lugares marcados, horarios, distancias y toda la información organizada para que puedas seguirla fácilmente desde tu móvil. Además, nos encargamos de reservar vuelos, alojamientos, transportes y actividades, para que no tengas que gestionar nada por tu cuenta.',
  },
  {
    question: '¿Cómo funciona el proceso de planificación?',
    answer:
      'Es muy sencillo. Primero, nos cuentas tu idea de viaje a través de un breve formulario. Con esa información, diseñamos una propuesta inicial y, una vez la aceptas y abonas la seña, reservamos todos los servicios y creamos tu itinerario personalizado. Cuando está listo, te lo entregamos en una app de viaje con mapas digitales, rutas, recomendaciones y toda la información organizada día por día. Si lo necesitas, también hacemos los ajustes o revisiones incluidos en tu paquete hasta dejar el viaje perfecto.',
  },
  {
    question: '¿Cómo se paga el viaje?',
    answer:
      'Te enviamos un presupuesto con el precio total del viaje, sin sorpresas. Cuando lo aceptas, abonas una seña del 40% y empezamos a reservar. El 60% restante se paga como máximo 30 días antes de la salida; si contratas con menos de 30 días de antelación, se abona todo al aceptar. Una vez aceptado el presupuesto, el precio queda cerrado y no cambia aunque suban las tarifas. Puedes pagar por transferencia bancaria o con tarjeta.',
  },
  {
    question: '¿Qué pasa si tengo que cancelar el viaje?',
    answer:
      'Puedes cancelar cuando lo necesites. Si nos avisas con más de 45 días de antelación no hay penalización, solo se descuentan los gastos de proveedores que no admitan reembolso. Después, la penalización sobre el precio total es del 15% entre 45 y 31 días antes de la salida, del 25% entre 30 y 20 días, del 50% entre 19 y 10 días, del 75% entre 9 y 3 días y del 100% con menos de 3 días. Si cancelas por circunstancias extraordinarias en el destino, te devolvemos todo. Te recomendamos contratar un seguro de viaje con cobertura de cancelación.',
  },
  {
    question: '¿Trabajáis con cualquier destino?',
    answer:
      'Sí, trabajamos con prácticamente cualquier destino del mundo. Podemos planificar viajes por Europa, América, Asia, África u Oceanía, tanto en ciudades como en rutas más complejas. Si tienes un destino muy concreto o poco habitual, nos lo indicas y adaptamos el itinerario a lo que necesitas. Nuestro objetivo es crear el viaje perfecto, sea donde sea. Además, si es un destino que no hemos visitado personalmente, te lo comentaremos siempre para que lo tengas en cuenta.',
  },
  {
    question: '¿Hacéis viajes para grupos, familias o lunas de miel?',
    answer:
      'Sí, planificamos viajes para todo tipo de viajeros: parejas, familias, grupos de amigos y también lunas de miel. Adaptamos el itinerario al ritmo, intereses y necesidades de cada caso, ya sea un viaje relajado en pareja, unas vacaciones familiares con actividades para todos o una ruta más dinámica para un grupo. Solo tienes que contarnos qué tipo de viaje buscas y lo diseñamos a medida.',
  },
];
