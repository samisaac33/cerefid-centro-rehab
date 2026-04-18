/**
 * Datos del centro CEREFID — fuente única para el sitio.
 */
export type PhoneEntry = {
  display: string;
  /** URI `tel:` internacional (p. ej. +593…) */
  tel: string;
};

export const site = {
  name: "CEREFID",
  tagline: "Centro de Rehabilitación Física y del Dolor Agudo",
  description:
    "Equipo profesional, tecnología moderna y un plan adaptado a tu evolución para recuperar movilidad y tranquilidad.",
  url: "https://www.cerefid.com",
  locale: "es_EC",

  /** Hero de inicio (Storage público Supabase). */
  heroImageUrl:
    "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/Generated%20Image%20April%2017,%202026%20-%206_21PM.webp",
  heroImageAlt:
    "Equipo de CEREFID atendiendo a una paciente en el centro de rehabilitación física.",

  /** Página «El centro» (21:9, Storage público Supabase). */
  centroOfficeImageUrl:
    "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/Generated%20Image%20April%2017,%202026%20-%2010_01PM.webp",
  centroOfficeImageAlt:
    "Profesional de CEREFID en consultorio, con equipamiento y bibliografía médica al fondo.",
  centroFacadeImageUrl:
    "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/Generated%20Image%20April%2017,%202026%20-%209_52PM%20(1).webp",
  centroFacadeImageAlt:
    "Fachada e instalaciones del centro CEREFID, centro de rehabilitación física y del dolor agudo.",

  address: {
    line: "Av. 5 de Junio y Sebastián Guillen",
    city: "",
    /** Ficha / cómo llegar (enlace compartido de Google Maps). */
    googleMapsUrl: "https://maps.app.goo.gl/vr2kUiG3GcAY5C7r5",
    /**
     * Vista embebida oficial (coordenadas del lugar en Google Maps).
     * Si deja de cargar, genera uno nuevo desde Compartir → Insertar mapa.
     */
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s-1.0477440,-80.4775160!6i17!3m1!1ses!5m1!1ses",
    /** Coordenadas del marcador (misma ficha que googleMapsUrl). */
    geo: { lat: -1.047744, lng: -80.477516 } as const,
  },

  /** Teléfonos de contacto (orden de preferencia para CTAs: el primero). */
  phones: [
    { display: "052 337 134", tel: "+59352337134" },
    { display: "052 337 689", tel: "+59352337689" },
    { display: "099 249 2899", tel: "+593992492899" },
  ] satisfies PhoneEntry[],

  /** WhatsApp (móvil, solo dígitos, sin +). */
  whatsapp: "593992492899",

  /** Mensaje prellenado al abrir WhatsApp (p. ej. botón flotante). */
  whatsappDefaultMessage:
    "Hola CEREFID, estoy interesado en sus servicios. Deseo separar una cita.",

  /** Correo corporativo; si aún no hay, dejar null y el sitio oculta enlaces mailto donde aplique. */
  email: null as string | null,

  hours: [
    {
      days: "Lunes a viernes",
      time: "8:00 – 12:00 y 14:00 – 19:00",
    },
    { days: "Sábado", time: "9:00 – 13:00" },
    { days: "Domingo", time: "Cerrado" },
  ],

  trust: {
    equipment: [
      "Onda de choque",
      "Drenador linfático",
      "Piscina temperada",
      "Magnetoterapia",
      "Láser",
      "Ultrasonido",
      "Electroestimulación",
    ],
    commitments: [
      "Personal profesional: fisioterapeutas colegiados",
      "Valoración y seguimiento individualizados",
    ],
  },
} as const;

/** Primer teléfono para botones «Llamar» y pie reducido. */
export function primaryPhone(): PhoneEntry {
  return site.phones[0]!;
}

export type Service = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
};

export const services: Service[] = [
  {
    slug: "lesiones-deportivas",
    title: "Lesiones deportivas",
    summary:
      "Readaptación tras sobrecargas y traumatismos en deporte amateur y de rendimiento.",
    details: [
      "Tendinitis",
      "Desgarros musculares",
      "Bursitis",
      "Esguinces de tobillo",
      "Lumbalgia",
    ],
  },
  {
    slug: "lesiones-traumatologicas",
    title: "Lesiones traumatológicas",
    summary:
      "Fracturas, luxaciones y patología de rodilla con planes progresivos según fase de curación.",
    details: [
      "Fracturas",
      "Luxaciones",
      "Lesiones de rodilla",
      "Meniscopatías",
      "Distensión de ligamentos cruzado anterior y posterior",
    ],
  },
  {
    slug: "lesiones-neurologicas",
    title: "Lesiones neurológicas",
    summary:
      "Recuperación funcional tras afectación del sistema nervioso periférico o facial.",
    details: ["Parálisis facial", "Lesiones nerviosas"],
  },
];

export type ServiceShowcaseItem = {
  id: string;
  imageUrl: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  description: string;
};

/** Galería informativa en /servicios (imágenes Supabase). */
export const serviceShowcase: ServiceShowcaseItem[] = [
  {
    id: "hidroterapia-piscina",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/hidroterapia-piscina-temperada-esguinces-rodilla.webp",
    imageAlt:
      "Paciente realizando ejercicios de equilibrio en piscina temperada para rehabilitación de rodilla.",
    title: "Hidroterapia en piscina temperada",
    subtitle: "Recuperación con bajo impacto sobre las articulaciones",
    description:
      "El trabajo en agua permite entrenar equilibrio, marcha y fuerza con menos carga sobre la rodilla y el tobillo. Especialmente útil en esguinces y procesos en los que conviene progresar con seguridad antes de pasar a ejercicios en suelo.",
  },
  {
    id: "rehabilitacion-deportiva",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/rehabilitacion-lesiones-deportivas-rodilla-esguinces.webp",
    imageAlt:
      "Sesión de mecanoterapia: ejercicio funcional sobre plataforma inestable con balón medicinal.",
    title: "Lesiones deportivas y readaptación",
    subtitle: "Del gimnasio clínico a tu actividad deportiva",
    description:
      "Combinamos ejercicio funcional, trabajo de estabilidad y progresión de cargas para lesiones de rodilla, esguinces y sobrecargas. El objetivo es un retorno ordenado al deporte, con criterio clínico y seguimiento por fases.",
  },
  {
    id: "ultrasonido-terapeutico",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/terapia-ultrasonido-lesiones-rodilla-postoperatorio.webp",
    imageAlt:
      "Fisioterapeuta aplicando ultrasonido terapéutico en rodilla en proceso postoperatorio.",
    title: "Terapia de ultrasonido",
    subtitle: "Apoyo en tejidos blandos y fases postoperatorias",
    description:
      "El ultrasonido terapéutico se integra en planes de rehabilitación de rodilla y tejidos blandos cuando procede, como complemento de ejercicio y educación terapéutica, respetando tiempos de cicatrización y tolerancia.",
  },
  {
    id: "traumatologia-fracturas",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/tratamiento-fracturas-luxaciones-traumatologia.webp",
    imageAlt:
      "Valoración y tratamiento de mano y muñeca tras traumatismo, enfoque traumatológico.",
    title: "Fracturas, luxaciones y traumatología",
    subtitle: "Del inmovilizado a la recuperación funcional",
    description:
      "Acompañamos procesos tras fracturas y luxaciones con objetivos claros: dolor controlado, movilidad progresiva y fuerza para recuperar la función cotidiana y laboral, siempre coordinados con la evolución clínica.",
  },
  {
    id: "magnetoterapia",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/tratamiento-magnetoterapia-rehabilitacion.webp",
    imageAlt:
      "Aplicación de magnetoterapia con solenoides en hombro y tórax durante sesión de rehabilitación.",
    title: "Magnetoterapia",
    subtitle: "Campos electromagnéticos como parte del plan de rehabilitación",
    description:
      "La magnetoterapia se utiliza como modalidad complementaria en dolores e inflamación musculoesquelética, dentro de un programa global que incluye ejercicio terapéutico y educación al paciente.",
  },
  {
    id: "drenaje-linfatico-presoterapia",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/terapia-drenador-linfatico-piernas.webp",
    imageAlt:
      "Presoterapia con botas de compresión en piernas para drenaje linfático y descanso de miembros inferiores.",
    title: "Drenaje linfático y presoterapia",
    subtitle: "Compresión secuencial para piernas cansadas o con edema",
    description:
      "La presoterapia con mangas ayuda a favorecer el retorno venoso y linfático, aliviar la sensación de pesadez y complementar el tratamiento cuando procede, siempre tras valoración y criterio clínico.",
  },
  {
    id: "terapia-laser",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/terapia-laser-tendinitis-bursitis.webp",
    imageAlt:
      "Aplicación de láser terapéutico en hombro para tendinitis y proceso inflamatorio.",
    title: "Terapia láser",
    subtitle: "Apoyo en tendinitis, bursitis y procesos inflamatorios",
    description:
      "El láser de baja potencia se integra en planes de fisioterapia para modular el dolor y la inflamación en tejidos blandos, como complemento del ejercicio y la educación terapéutica según cada caso.",
  },
  {
    id: "lumbalgia-desgarro-muscular",
    imageUrl:
      "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/tratamiento-lumbalgia-desgarro-muscular.webp",
    imageAlt:
      "Tratamiento manual de espalda baja con técnica de rodillo sobre paciente en posición prona.",
    title: "Lumbalgia y desgarros musculares",
    subtitle: "Terapia manual y ejercicio para espalda y musculatura",
    description:
      "Abordamos lumbalgia y lesiones musculares con técnicas manuales, educación postural y progresión de ejercicios para reducir el dolor, recuperar movilidad y prevenir recaídas.",
  },
];

export const team = [
  {
    name: "Lcdo. Freddy Delgado Mendoza",
    role: "Fisioterapeuta",
    bio: "Atención clínica en rehabilitación física y seguimiento personalizado de cada paciente.",
  },
  {
    name: "Lcda. Cecilia Vera Macías",
    role: "Fisioterapeuta",
    bio: "Valoración y tratamiento con enfoque integral en la recuperación funcional.",
  },
] as const;
