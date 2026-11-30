export type ServiceIconKey =
  | "sparkles"
  | "smile"
  | "shield"
  | "sun"
  | "heart"
  | "droplets";

export interface DentalService {
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  benefits: string[];
  icon: ServiceIconKey;
  bentoSpan: "large" | "medium" | "compact";
  accentNote: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  treatment: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  imageUrl: string;
  imageAlt: string;
}

export interface CarePromise {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  rating: number;
  quote: string;
}

export const CLINIC_INFO = {
  name: "Nubia Dent",
  subtitle: "Odontología Integral",
  doctorName: "Dra. Elsa",
  city: "Lima",
  country: "Perú",
  whatsappRaw: "51922603336",
  whatsappDisplay: "+51 922 603 336",
  whatsappLocal: "922 603 336",
  email: "citas@nubiadent.pe",
  heroImage: "/images/dra-elsa.jpg",
  clinicImage:
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  hoursWeek: "Lunes a Viernes · 9:00 a. m. – 8:00 p. m.",
  hoursSat: "Sábados · 9:00 a. m. – 2:00 p. m.",
} as const;

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Resultados", href: "#resultados" },
  { label: "Dra. Elsa", href: "#dra-elsa" },
  { label: "Testimonios", href: "#testimonios" },
] as const;

export const TRUST_HIGHLIGHTS = [
  {
    id: "personal-care",
    title: "Siempre con la Dra. Elsa",
    description: "Atención directa 1 a 1, sin rotar de doctor en cada visita.",
  },
  {
    id: "painless",
    title: "Mano suave y sin dolor",
    description: "Anestesia cuidadosa y pausas cuando las necesites.",
  },
  {
    id: "honest-plan",
    title: "Explicación clara y honesta",
    description: "Te mostramos exactamente qué necesitas y cuánto cuesta.",
  },
  {
    id: "whatsapp",
    title: "Citas rápidas en Lima",
    description: "Agenda en segundos y coordina directo por WhatsApp.",
  },
] as const;

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "diseno-sonrisa",
    title: "Diseño de Sonrisa",
    tagline: "Natural y armónico",
    shortDescription:
      "Mejora forma, color y simetría de tus dientes con un resultado elegante que se ve 100% tuyo.",
    fullDescription:
      "Planificamos tu nueva sonrisa paso a paso junto a la Dra. Elsa para corregir desgaste, manchas o espacios, cuidando siempre la naturalidad de tu rostro.",
    duration: "2 a 3 visitas",
    benefits: [
      "Ves una muestra previa antes del resultado final",
      "Acabado natural que combina con tu rostro y tono",
      "Mínima intervención para proteger tus dientes sanos",
    ],
    icon: "sparkles",
    bentoSpan: "large",
    accentNote: "Favorito",
  },
  {
    id: "ortodoncia-invisible",
    title: "Ortodoncia Invisible",
    tagline: "Alineación discreta",
    shortDescription:
      "Alinea tus dientes con férulas transparentes cómodas, removibles y sin brackets metálicos.",
    fullDescription:
      "Alineadores hechos a medida para comer e higienizarte con libertad mientras corriges tu mordida con controles cercanos junto a la Dra. Elsa.",
    duration: "Controles mensuales",
    benefits: [
      "Prácticamente invisibles al hablar o sonreír",
      "Sin alambres ni molestias en labios y mejillas",
      "Seguimiento directo en cada etapa del cambio",
    ],
    icon: "smile",
    bentoSpan: "medium",
    accentNote: "Sin brackets",
  },
  {
    id: "implantes-dentales",
    title: "Implantes Dentales",
    tagline: "Vuelve a sonreír y comer seguro",
    shortDescription:
      "Reemplaza piezas perdidas con soluciones fijas, cómodas y de aspecto completamente natural.",
    fullDescription:
      "Recupera la firmeza al masticar y la armonía de tu sonrisa con un procedimiento tranquilo, seguro y explicado con total claridad.",
    duration: "Evaluación personalizada",
    benefits: [
      "Sensación y estética idéntica a un diente natural",
      "Procedimiento cuidadoso enfocado en cero molestias",
      "Materiales seguros y duraderos",
    ],
    icon: "shield",
    bentoSpan: "compact",
    accentNote: "Fijo y seguro",
  },
  {
    id: "blanqueamiento-laser",
    title: "Blanqueamiento Dental",
    tagline: "Sonrisa más luminosa hoy",
    shortDescription:
      "Aclara varios tonos de forma segura protegiendo tu esmalte y evitando sensibilidad.",
    fullDescription:
      "Ideal si quieres lucir una sonrisa más fresca y radiante en poco tiempo. Protegemos tus encías desde el primer minuto para una sesión cómoda.",
    duration: "1 sola cita (60 min)",
    benefits: [
      "Resultados visibles desde la primera sesión",
      "Cuidado especial para dientes sensibles",
      "Blanco luminoso y natural, nada artificial",
    ],
    icon: "sun",
    bentoSpan: "compact",
    accentNote: "Resultado en 1 cita",
  },
  {
    id: "odontopediatria",
    title: "Odontopediatría",
    tagline: "Cuidado dulce para niños",
    shortDescription:
      "Consultas tranquilas y pacientes para que tus hijos pierdan el miedo al dentista.",
    fullDescription:
      "La Dra. Elsa atiende a los más pequeños con cercanía, lenguaje sencillo y mucha paciencia para cuidar sus dientes sin traumas.",
    duration: "35 a 45 min",
    benefits: [
      "Ambiente sereno adaptado al ritmo de cada niño",
      "Prevención temprana para evitar caries y dolor",
      "Guía clara para mamás y papás en casa",
    ],
    icon: "heart",
    bentoSpan: "medium",
    accentNote: "Paciencia real",
  },
  {
    id: "limpieza-preventiva",
    title: "Limpieza & Prevención",
    tagline: "Frescura y salud sin molestias",
    shortDescription:
      "Elimina sarro y manchas superficiales suavemente mientras revisamos toda tu salud bucal.",
    fullDescription:
      "La mejor puerta de entrada para cuidar tu sonrisa a tiempo. Limpieza delicada sin raspados bruscos y diagnóstico honesto en la misma visita.",
    duration: "45 minutos",
    benefits: [
      "Sensación inmediata de limpieza y encías sanas",
      "Ideal para personas con sensibilidad dental",
      "Revisión completa incluida con la Dra. Elsa",
    ],
    icon: "droplets",
    bentoSpan: "large",
    accentNote: "Ideal primera visita",
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "carillas-naturales",
    title: "Diseño de Sonrisa Natural",
    treatment: "Armonización estética conservadora",
    summary:
      "De dientes desgastados y opacos a una sonrisa equilibrada, luminosa y natural.",
    beforeLabel: "Antes",
    afterLabel: "Después",
    imageUrl:
      "https://images.unsplash.com/photo-1675526607070-f5cbd71dde92?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Sonrisa natural femenina tras armonización dental en Nubia Dent",
  },
  {
    id: "blanqueamiento-contouring",
    title: "Blanqueamiento sin Sensibilidad",
    treatment: "Aclarado clínico + pulido fino",
    summary:
      "Recupera luminosidad y frescura en una sola visita sin perder tu sonrisa natural.",
    beforeLabel: "Antes",
    afterLabel: "Después",
    imageUrl:
      "https://images.unsplash.com/photo-1654373535457-383a0a4d00f9?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Detalle cercano de sonrisa luminosa tras blanqueamiento clínico",
  },
  {
    id: "ortodoncia-alineadores",
    title: "Sonrisa Alineada sin Brackets",
    treatment: "Ortodoncia Invisible",
    summary:
      "Corrección discreta de espacios y posición dental sin alterar tu rutina diaria.",
    beforeLabel: "Antes",
    afterLabel: "Después",
    imageUrl:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Resultado de ortodoncia estética en paciente de Lima",
  },
];

export const CARE_PROMISES: CarePromise[] = [
  {
    id: "escucha",
    number: "01",
    title: "Te explico todo sin apuros ni sorpresas",
    description:
      "Antes de tocar un diente conversamos, resolvemos tus dudas y te muestro las opciones reales con su presupuesto claro.",
  },
  {
    id: "mano-suave",
    number: "02",
    title: "Cuidado delicado pensado para quienes sienten temor",
    description:
      "Si has tenido malas experiencias antes, aquí avanzamos a tu ritmo, con anestesia cuidadosa y pausas en cualquier momento.",
  },
  {
    id: "solo-elsa",
    number: "03",
    title: "Siempre en manos de la Dra. Elsa",
    description:
      "Tu evaluación, tratamiento y seguimiento los hago personalmente yo. Sin turnos apresurados ni cambios de doctor.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    patientName: "Luciana B.",
    treatment: "Diseño de Sonrisa",
    rating: 5,
    quote:
      "Tenía miedo de quedar con dientes falsos, pero la Dra. Elsa entendió exactamente lo que quería. Se ve súper natural y el trato fue increíble.",
  },
  {
    id: "t2",
    patientName: "Rodrigo C.",
    treatment: "Implante Dental",
    rating: 5,
    quote:
      "Postergué mi cita años por pánico al dolor. Con la Dra. Elsa me sentí tranquilo desde el primer minuto y no sentí absolutamente nada.",
  },
  {
    id: "t3",
    patientName: "Mariana Q.",
    treatment: "Ortodoncia Invisible",
    rating: 5,
    quote:
      "Me encanta que siempre te atiende ella misma, te explica todo con paciencia y respeta tu horario sin hacerte esperar.",
  },
  {
    id: "t4",
    patientName: "Daniela T.",
    treatment: "Odontopediatría",
    rating: 5,
    quote:
      "Mi hija lloraba en cualquier consultorio y aquí salió feliz. La calidez y paciencia de la Dra. Elsa hacen toda la diferencia.",
  },
];

export const TIME_SLOTS = [
  { id: "manana", label: "Mañana", range: "9:00 a. m. – 1:00 p. m." },
  { id: "tarde", label: "Tarde", range: "2:00 p. m. – 6:00 p. m." },
  { id: "noche", label: "Noche", range: "6:00 p. m. – 8:00 p. m." },
] as const;

export const PREFERRED_DAYS = [
  "Lo antes posible",
  "Esta semana",
  "Sábado por la mañana",
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`;
}
