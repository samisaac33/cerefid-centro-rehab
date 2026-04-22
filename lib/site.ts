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

  /** Hero de inicio — escritorio (21:9). Storage público Supabase. */
  heroImageUrl:
    "https://zdfhpscskxhjadmtkqeu.supabase.co/storage/v1/object/public/CEREFID/hero%20inicio%2021%209.webp",
  /** Hero inicio — móvil (4:5), por debajo de `sm`. */
  heroImageUrlMobile:
    "https://zdfhpscskxhjadmtkqeu.supabase.co/storage/v1/object/public/CEREFID/hero%20inicio%204;5.webp",
  heroImageAlt:
    "Equipo de CEREFID atendiendo a una paciente en el centro de rehabilitación física.",

  /** Página «El centro» — segunda imagen, consultorio (21:9 en desktop). */
  centroOfficeImageUrl:
    "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/Generated%20Image%20April%2017,%202026%20-%2010_01PM.webp",
  /** Misma sección — solo vista móvil (retrato vertical). */
  centroOfficeImageUrlMobile:
    "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/doctor-en-oficina.webp",
  centroOfficeImageAlt:
    "Profesional de CEREFID en consultorio, con equipamiento y bibliografía médica al fondo.",
  centroFacadeImageUrl:
    "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/Generated%20Image%20April%2017,%202026%20-%209_52PM%20(1).webp",
  centroFacadeImageAlt:
    "Fachada e instalaciones del centro CEREFID, centro de rehabilitación física y del dolor agudo.",

  /** Trayectoria institucional (años). */
  yearsExperience: 33,

  address: {
    line: "Av. 5 de Junio y calle Sebastián Guillén, Portoviejo, Manabí, Ecuador",
    streetAddress: "Av. 5 de Junio y calle Sebastián Guillén",
    locality: "Portoviejo",
    region: "Manabí",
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
  phones: [{ display: "099 249 2899", tel: "+593992492899" }] satisfies PhoneEntry[],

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
      time: "08:00 a 12:00 y de 14:00 a 18:00",
    },
    { days: "Sábado", time: "08:00 a 12:00" },
    { days: "Domingo", time: "Cerrado" },
  ],

  trust: {
    equipment: [
      "Onda de choque",
      "Drenador linfático",
      "Piscina temperada",
      "Electroestimulación",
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
      "Prótesis de rodilla",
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

export type ServiceTreatmentItem = {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type ServiceTreatmentCategory = {
  id: string;
  title: string;
  items: ServiceTreatmentItem[];
};

/** Tratamientos y técnicas en /servicios (agrupados; imagen opcional desde Storage). */
export const serviceTreatmentCategories: ServiceTreatmentCategory[] = [
  {
    id: "terapias-manuales-fisicas",
    title: "1. TERAPIAS MANUALES Y FÍSICAS:",
    items: [
      {
        id: "hidroterapia-piscina",
        imageUrl:
          "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/hidroterapia-piscina-temperada-esguinces-rodilla.webp",
        imageAlt:
          "Paciente realizando ejercicios de equilibrio en piscina temperada para rehabilitación de rodilla.",
        title: "Hidroterapia en piscina temperada.",
        description:
          "El trabajo en agua permite entrenar equilibrio, marcha y fuerza con menos carga sobre la rodilla y el tobillo. Especialmente útil en esguinces y procesos en los que conviene progresar con seguridad antes de pasar a ejercicios en suelo.",
      },
      {
        id: "masoterapia",
        imageUrl:
          "https://zdfhpscskxhjadmtkqeu.supabase.co/storage/v1/object/public/CEREFID/masoterapia.webp",
        imageAlt:
          "Sesión de masoterapia: fisioterapeuta aplicando masaje clínico sobre la espalda de una paciente.",
        title: "Masoterapia (masaje clínico).",
        description:
          "La masoterapia aplica técnicas de masaje clínico para liberar la tensión acumulada, estimular la circulación sanguínea y oxigenar los tejidos, acelerando la recuperación de sobrecargas y previniendo lesiones.",
      },
      {
        id: "liberacion-miofascial",
        imageUrl:
          "https://zdfhpscskxhjadmtkqeu.supabase.co/storage/v1/object/public/CEREFID/liberacion%20miofascial.webp",
        imageAlt:
          "Liberación miofascial con rodillo terapéutico sobre la espalda de una paciente en camilla.",
        title: "Liberación miofascial.",
        description:
          "La liberación miofascial es una terapia manual enfocada en relajar y estirar la fascia (el tejido que envuelve a los músculos). Ayuda a eliminar restricciones de movimiento, mejorar la flexibilidad y tratar dolores crónicos.",
      },
      {
        id: "crioterapia",
        imageUrl:
          "https://zdfhpscskxhjadmtkqeu.supabase.co/storage/v1/object/public/CEREFID/crioterapia.webp",
        imageAlt:
          "Equipo de crioterapia con compresas y mangueras en consultorio de fisioterapia.",
        title: "Crioterapia (Terapia de frío).",
        description:
          "La crioterapia consiste en la aplicación terapéutica de frío localizado para disminuir la inflamación aguda, reducir la hinchazón (edema) y calmar el dolor. Es un tratamiento fundamental tras sufrir esguinces, golpes o en fases postoperatorias.",
      },
    ],
  },
  {
    id: "tecnologia-aparatologia",
    title: "2. TECNOLOGÍA Y APARATOLOGÍA:",
    items: [
      {
        id: "terapia-laser",
        imageUrl:
          "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/terapia-laser-tendinitis-bursitis.webp",
        imageAlt:
          "Aplicación de láser terapéutico en hombro para tendinitis y proceso inflamatorio.",
        title: "Terapia Láser.",
        description:
          "El láser de baja potencia se integra en planes de fisioterapia para modular el dolor y la inflamación en tejidos blandos, como complemento del ejercicio y la educación terapéutica según cada caso.",
      },
      {
        id: "ultrasonido-terapeutico",
        imageUrl:
          "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/terapia-ultrasonido-lesiones-rodilla-postoperatorio.webp",
        imageAlt:
          "Fisioterapeuta aplicando ultrasonido terapéutico en rodilla en proceso postoperatorio.",
        title: "Terapia de Ultrasonido.",
        description:
          "El ultrasonido terapéutico se integra en planes de rehabilitación de rodilla y tejidos blandos cuando procede, como complemento de ejercicio y educación terapéutica, respetando tiempos de cicatrización y tolerancia.",
      },
      {
        id: "ondas-de-choque",
        imageUrl:
          "https://zdfhpscskxhjadmtkqeu.supabase.co/storage/v1/object/public/CEREFID/ondas%20de%20choque.webp",
        imageAlt:
          "Aplicación de ondas de choque en el pie con gel conductor, fascitis plantar y talón.",
        title: "Ondas de Choque.",
        description:
          "La terapia con ondas de choque es altamente efectiva para tratar espolones calcáneos, fascitis plantar y lesiones en los músculos del manguito rotador.",
      },
      {
        id: "electroestimulacion",
        imageUrl:
          "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/electroestimulacion-lesiones-rodilla-meniscopatias.webp",
        imageAlt:
          "Electroestimulación en rodilla con manguito y electrodos durante sesión de fisioterapia.",
        title: "Electroestimulación.",
        description:
          "La electroestimulación se integra en planes de rehabilitación para dolor, fuerza muscular y control del edema cuando indican criterio clínico, junto con ejercicio terapéutico y seguimiento personalizado.",
      },
      {
        id: "drenaje-linfatico-presoterapia",
        imageUrl:
          "https://srtoqhmjydbpmwhyuurw.supabase.co/storage/v1/object/public/CEREFID/terapia-drenador-linfatico-piernas.webp",
        imageAlt:
          "Presoterapia con botas de compresión en piernas para drenaje linfático y descanso de miembros inferiores.",
        title: "Drenaje Linfático (Presoterapia).",
        description:
          "La presoterapia con mangas ayuda a favorecer el retorno venoso y linfático, aliviar la sensación de pesadez y complementar el tratamiento cuando procede, siempre tras valoración y criterio clínico.",
      },
      {
        id: "electropuncion",
        imageUrl:
          "https://zdfhpscskxhjadmtkqeu.supabase.co/storage/v1/object/public/CEREFID/Electropuncion.webp",
        imageAlt:
          "Electropunción: agujas en espalda con electrodos y fisioterapeuta aplicando la técnica.",
        title: "Electropunción.",
        description:
          "La punción seca y electropunción son técnicas avanzadas que utilizan microagujas (con o sin estímulo eléctrico) para desactivar puntos gatillo, aliviando de forma inmediata el dolor muscular profundo, contracturas severas y nudos.",
      },
    ],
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
