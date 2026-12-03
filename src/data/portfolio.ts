export type Locale = "en" | "es";

export type ProjectCategory = "all" | "brand" | "finance" | "video";

export type SocialPlatform = "instagram" | "linkedin" | "facebook" | "tiktok";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface CreativeAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  title: Record<Locale, string>;
  alt: Record<Locale, string>;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  roman: string;
  scriptTitle: string;
  client: string;
  shortLabel: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, "all">;
  cityId: "san-jose" | "new-orleans" | "madrid";
  year: string;
  layout: "top-info" | "top-gallery" | "split-left" | "split-right";
  narrativeBridge: Record<Locale, string>;
  role: Record<Locale, string>;
  summary: Record<Locale, string>;
  extended?: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  deliverables: Record<Locale, string[]>;
  links: SocialLink[];
  assets: CreativeAsset[];
}

export interface StoryChapter {
  id: "san-jose" | "madrid" | "new-orleans";
  chapterNum: string;
  place: string;
  sublabel: Record<Locale, string>;
  headline: Record<Locale, string>;
  body: Record<Locale, string>;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: Record<Locale, string>;
  imageCaption: Record<Locale, string>;
  projectIds: string[];
}

export interface ImpactStat {
  value: string;
  numericTarget: number;
  prefix?: string;
  suffix?: string;
  label: Record<Locale, string>;
  context: Record<Locale, string>;
}

export const CONTACT_INFO = {
  name: "Juliana Jimenez",
  email: "jjimenezzr@gmail.com",
  phoneDisplay: "(504) 409 - 8545",
  phoneHref: "tel:+15044098545",
  linkedin: "https://www.linkedin.com/in/juliana-jimenez-42b688267/",
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: "13+",
    numericTarget: 13,
    suffix: "+",
    label: {
      en: "Financial Advisors",
      es: "Asesores financieros",
    },
    context: {
      en: "Northwestern Mutual practices",
      es: "Prácticas de Northwestern Mutual",
    },
  },
  {
    value: "+23%",
    numericTarget: 23,
    prefix: "+",
    suffix: "%",
    label: {
      en: "Online Sales",
      es: "Ventas online",
    },
    context: {
      en: "Growth across four brands",
      es: "Crecimiento en cuatro marcas",
    },
  },
  {
    value: "6",
    numericTarget: 6,
    label: {
      en: "Retail Locations",
      es: "Puntos de venta",
    },
    context: {
      en: "Abre Aguas in Costa Rica (+20% YoY)",
      es: "Abre Aguas en Costa Rica (+20% anual)",
    },
  },
  {
    value: "694K+",
    numericTarget: 694,
    suffix: "K+",
    label: {
      en: "Organic Views",
      es: "Vistas orgánicas",
    },
    context: {
      en: "Featured Guia Jota Jay TikTok guides",
      es: "En las guías destacadas de Guia Jota Jay",
    },
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "san-jose",
    chapterNum: "I",
    place: "Costa Rica",
    sublabel: {
      en: "Where the first brand took shape",
      es: "Donde nació la primera marca",
    },
    headline: {
      en: "Building Abre Aguas from scratch",
      es: "Construir Abre Aguas desde cero",
    },
    body: {
      en: "Juliana started by bringing European-inspired silhouettes to the Costa Rican coast. Designing the identity, directing every shoot, and speaking directly to customers carried Abre Aguas into 6 retail locations with 20% growth over last year.",
      es: "Juliana empezó llevando siluetas de inspiración europea a la costa de Costa Rica. Diseñar la identidad, dirigir cada sesión y hablar directo con los clientes llevó a Abre Aguas a 6 puntos de venta con un 20% de crecimiento interanual.",
    },
    imageSrc: "/images/p1-abre-aguas-1.webp",
    imageWidth: 726,
    imageHeight: 909,
    imageAlt: {
      en: "Olbia Abre Aguas editorial newspaper held against blue sky",
      es: "Periódico editorial Olbia de Abre Aguas sostenido frente al cielo azul",
    },
    imageCaption: {
      en: "Abre Aguas · Olbia Editorial 2026",
      es: "Abre Aguas · Edición editorial Olbia 2026",
    },
    projectIds: ["project-1"],
  },
  {
    id: "madrid",
    chapterNum: "II",
    place: "Madrid, Spain",
    sublabel: {
      en: "A semester that sharpened the eye",
      es: "Un semestre que afinó la mirada",
    },
    headline: {
      en: "Two languages, one instinct for taste",
      es: "Dos idiomas y un mismo instinto visual",
    },
    body: {
      en: "Studying in Madrid brought European editorial references and culinary storytelling together. Moving effortlessly between English and Spanish shaped her eye for atmosphere, food photography, and short videos that reached over 112K viewers on Madrid dining alone.",
      es: "Estudiar en Madrid reunió referencias editoriales europeas con narrativa gastronómica. Moverse con naturalidad entre inglés y español dio forma a su ojo para la atmósfera, la fotografía culinaria y videos que superaron las 112K vistas hablando de restaurantes en Madrid.",
    },
    imageSrc: "/images/p7-jotajay-lena.webp",
    imageWidth: 362,
    imageHeight: 466,
    imageAlt: {
      en: "Leña Madrid pretzel sliders featured on Guia Jota Jay",
      es: "Mini hamburguesas de Leña Madrid en Guia Jota Jay",
    },
    imageCaption: {
      en: "Guia Jota Jay · Leña Madrid (112.1K views)",
      es: "Guia Jota Jay · Leña Madrid (112.1K vistas)",
    },
    projectIds: ["project-7", "project-1"],
  },
  {
    id: "new-orleans",
    chapterNum: "III",
    place: "New Orleans",
    sublabel: {
      en: "Loyola University · Class of May 2027",
      es: "Loyola University · Promoción mayo 2027",
    },
    headline: {
      en: "Strategy grounded in finance and discipline",
      es: "Estrategia apoyada en finanzas y constancia",
    },
    body: {
      en: "In New Orleans, Marketing meets Finance. Managing campaigns for 13+ Northwestern Mutual advisors, hosting Loyola Student Success videos, and putting in miles running every week forged a steady, analytical rhythm behind every creative decision.",
      es: "En Nueva Orleans, el Marketing se encuentra con las Finanzas. Gestionar campañas para más de 13 asesores de Northwestern Mutual, conducir videos del Loyola Student Success y sumar kilómetros corriendo cada semana moldearon un ritmo constante y analítico detrás de cada pieza.",
    },
    imageSrc: "/images/juliana-loyola.webp",
    imageWidth: 927,
    imageHeight: 1400,
    imageAlt: {
      en: "Juliana Jimenez on campus at Loyola University New Orleans",
      es: "Juliana Jimenez en el campus de Loyola University New Orleans",
    },
    imageCaption: {
      en: "Loyola University New Orleans · Marketing & Finance",
      es: "Loyola University New Orleans · Marketing y Finanzas",
    },
    projectIds: ["project-2", "project-3", "project-4", "project-5", "project-6"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "project-1",
    number: "01",
    roman: "I",
    scriptTitle: "project 1",
    client: "Abre Aguas",
    shortLabel: "Abre Aguas",
    subtitle: "Founder · Clothing & Swimwear Brand",
    category: "brand",
    cityId: "san-jose",
    year: "2026",
    layout: "top-info",
    narrativeBridge: {
      en: "Chapter I · It began with a brand of her own on the Costa Rican coast.",
      es: "Capítulo I · Todo empezó con una marca propia en la costa de Costa Rica.",
    },
    role: {
      en: "Founder · Brand Development · Creative Direction",
      es: "Fundadora · Desarrollo de marca · Dirección creativa",
    },
    summary: {
      en: "Building Abre Aguas, my own clothing brand, by introducing European-inspired styles to the Costa Rican market. Through brand development, marketing, and customer engagement, we have expanded to 6 retail locations and achieved 20% growth compared to last year.",
      es: "Construí Abre Aguas, mi propia marca de ropa, introduciendo estilos de inspiración europea en el mercado costarricense. A través de desarrollo de marca, marketing y relación con clientes, crecimos a 6 puntos de venta y logramos un 20% de crecimiento frente al año anterior.",
    },
    highlights: {
      en: ["6 retail locations in Costa Rica", "+20% year-over-year growth", "Canaan 2026 & Olbia campaigns"],
      es: ["6 puntos de venta en Costa Rica", "+20% de crecimiento anual", "Campañas Canaan 2026 y Olbia"],
    },
    deliverables: {
      en: ["Brand Identity", "Campaign Direction", "Social Storytelling", "Retail Expansion"],
      es: ["Identidad de marca", "Dirección de campaña", "Contenido editorial", "Expansión en retail"],
    },
    links: [
      {
        platform: "instagram",
        label: "Instagram",
        url: "https://www.instagram.com/abreaguas__cr/",
      },
    ],
    assets: [
      {
        id: "p1-1",
        src: "/images/p1-abre-aguas-1.webp",
        width: 726,
        height: 909,
        title: { en: "Olbia Editorial Newspaper", es: "Edición editorial Olbia" },
        alt: {
          en: "Hands holding a printed Olbia Abre Aguas 2026 editorial newspaper against a Mediterranean blue sky",
          es: "Manos sosteniendo un periódico editorial Olbia de Abre Aguas 2026 frente a un cielo azul mediterráneo",
        },
      },
      {
        id: "p1-2",
        src: "/images/p1-abre-aguas-2.webp",
        width: 645,
        height: 805,
        title: { en: "Las Básicas de Canaan", es: "Las Básicas de Canaan" },
        alt: {
          en: "Four Abre Aguas swim shorts in teal, coral, mint, and red hanging on a clothesline against blue sky",
          es: "Cuatro pantalonetas de baño Abre Aguas en turquesa, coral, menta y rojo colgadas al aire libre bajo cielo azul",
        },
      },
      {
        id: "p1-3",
        src: "/images/p1-abre-aguas-3.webp",
        width: 715,
        height: 895,
        title: { en: "Nueva Colección Canaan 2026", es: "Nueva Colección Canaan 2026" },
        alt: {
          en: "Abre Aguas campaign poster with motion-blurred editorial portrait reading Nueva Coleccion Canaan 2026",
          es: "Afiche de campaña de Abre Aguas con retrato editorial en movimiento que dice Nueva Colección Canaan 2026",
        },
      },
    ],
  },
  {
    id: "project-2",
    number: "02",
    roman: "II",
    scriptTitle: "project 2",
    client: "Northwestern Mutual",
    shortLabel: "Sigma Wealth",
    subtitle: "Sigma Wealth Advisors",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "top-gallery",
    narrativeBridge: {
      en: "Chapter II · Then came a tougher challenge: making financial planning visual and human.",
      es: "Capítulo II · Después vino un reto distinto: volver visual y cercano el mundo financiero.",
    },
    role: {
      en: "Social Media Strategy · Visual Storytelling",
      es: "Estrategia de redes · Narrativa visual",
    },
    summary: {
      en: "Developing strategic social media content and visual storytelling to simplify financial concepts, strengthen brand identity, and connect with audiences through engaging, brand-aligned designs.",
      es: "Desarrollo de contenido estratégico en redes y narrativa visual para simplificar conceptos financieros, fortalecer la identidad de marca y conectar con la audiencia mediante piezas coherentes.",
    },
    highlights: {
      en: ["Visual metaphors for retirement & risk", "Cohesive deep-navy brand language", "Built for LinkedIn & Facebook"],
      es: ["Metáforas visuales para retiro y riesgo", "Lenguaje visual coherente en azul marino", "Diseñado para LinkedIn y Facebook"],
    },
    deliverables: {
      en: ["Visual Metaphor Graphics", "Brand Alignment", "Educational Posts", "Advisor Communications"],
      es: ["Gráficos conceptuales", "Alineación de marca", "Publicaciones educativas", "Comunicación financiera"],
    },
    links: [
      {
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/company/sigmawealthadvisors/home/",
      },
    ],
    assets: [
      {
        id: "p2-1",
        src: "/images/p2-sigma-1.webp",
        width: 813,
        height: 676,
        title: { en: "The Retirement Puzzle", es: "El rompecabezas del retiro" },
        alt: {
          en: "Sigma Wealth Advisors infographic showing a stepped mountain path from savings and investments to financial independence",
          es: "Infografía de Sigma Wealth Advisors con un ascenso por etapas desde ahorros e inversiones hasta independencia financiera",
        },
      },
      {
        id: "p2-2",
        src: "/images/p2-sigma-2.webp",
        width: 848,
        height: 714,
        title: { en: "The Financial Plan Iceberg", es: "El iceberg del plan financiero" },
        alt: {
          en: "Sigma Wealth Advisors iceberg graphic highlighting risk management, insurance, investments, estate, tax, and retirement planning",
          es: "Gráfico de iceberg para Sigma Wealth Advisors mostrando gestión de riesgo, seguros, inversiones, impuestos y retiro",
        },
      },
      {
        id: "p2-3",
        src: "/images/p2-sigma-3.webp",
        width: 850,
        height: 712,
        title: { en: "High Income vs. Financial Risk", es: "Altos ingresos y riesgo financiero" },
        alt: {
          en: "Sigma Wealth Advisors graphic illustrating a doctor balancing work and long-term financial decisions on a scale",
          es: "Gráfico de Sigma Wealth Advisors ilustrando el equilibrio entre trabajo y decisiones financieras de largo plazo",
        },
      },
    ],
  },
  {
    id: "project-3",
    number: "03",
    roman: "III",
    scriptTitle: "project 3",
    client: "Northwestern Mutual",
    shortLabel: "Matthew Malbrough",
    subtitle: "Matthew Malbrough",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "split-left",
    narrativeBridge: {
      en: "Chapter III · For Matthew Malbrough, trust started with a clear personal voice.",
      es: "Capítulo III · Para Matthew Malbrough, la confianza empezó con una voz personal clara.",
    },
    role: {
      en: "Personal Brand Content · Educational Carousels",
      es: "Contenido de marca personal · Carruseles educativos",
    },
    summary: {
      en: "Developed creative social media content and marketing materials for Matthew Malbrough, focusing on strengthening his personal brand and communicating financial concepts through engaging visual storytelling.",
      es: "Desarrollé contenido creativo para redes sociales y materiales de marketing para Matthew Malbrough, enfocados en fortalecer su marca personal y comunicar conceptos financieros con claridad visual.",
    },
    extended: {
      en: "Created original graphics, educational carousels, and strategic messaging designed to simplify financial topics, connect with target audiences, and maintain a cohesive visual identity across digital platforms.",
      es: "Creé gráficos originales, carruseles educativos y mensajes estratégicos pensados para simplificar temas financieros, conectar con audiencias clave y sostener una identidad uniforme en plataformas digitales.",
    },
    highlights: {
      en: ["Multi-slide educational carousels", "Business owner exit & valuation series", "Unified personal advisor identity"],
      es: ["Carruseles educativos multipágina", "Serie de valoración y transición para dueños de negocio", "Identidad personal consistente"],
    },
    deliverables: {
      en: ["Original Graphics", "Educational Carousels", "Strategic Messaging", "Personal Brand System"],
      es: ["Gráficos originales", "Carruseles educativos", "Mensajería estratégica", "Sistema de marca personal"],
    },
    links: [
      {
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/matthew-malbrough-cfp%C2%AE-chfc%C2%AE-ricp%C2%AE-wealth-management-advisor-b730554a/",
      },
      {
        platform: "facebook",
        label: "Facebook",
        url: "https://www.facebook.com/mattmalbroughNM/",
      },
    ],
    assets: [
      {
        id: "p3-1",
        src: "/images/p3-malbrough-1.webp",
        width: 782,
        height: 651,
        title: { en: "Strong Foundation Architecture", es: "Cimientos financieros sólidos" },
        alt: {
          en: "House foundation illustration showing Protection, Planning, Discipline, and Long-Term Vision for Matthew Malbrough",
          es: "Ilustración de cimientos de una casa con Protección, Planificación, Disciplina y Visión de largo plazo para Matthew Malbrough",
        },
      },
      {
        id: "p3-2",
        src: "/images/p3-malbrough-2.webp",
        width: 665,
        height: 556,
        title: { en: "Three Questions Carousel Cover", es: "Portada de carrusel: Tres preguntas" },
        alt: {
          en: "Pinned sticky-note graphic reading Three Questions Every Business Owner Should Be Able to Answer",
          es: "Gráfico tipo nota fijada que dice Tres preguntas que todo dueño de negocio debería responder",
        },
      },
      {
        id: "p3-3",
        src: "/images/p3-malbrough-3.webp",
        width: 668,
        height: 560,
        title: { en: "Revenue vs. Value Slide", es: "Ingresos frente a valor" },
        alt: {
          en: "Carousel slide titled You know your revenue, Do you know your value with three business transition questions",
          es: "Lámina de carrusel con tres preguntas sobre valoración empresarial y transición de ingresos",
        },
      },
      {
        id: "p3-4",
        src: "/images/p3-malbrough-4.webp",
        width: 555,
        height: 466,
        title: { en: "Emotion & Logic Venn Diagram", es: "Diagrama de Emoción y Lógica" },
        alt: {
          en: "Venn diagram pairing Emotion and Logic around Your Financial Plan",
          es: "Diagrama de Venn que une Emoción y Lógica alrededor de tu plan financiero",
        },
      },
      {
        id: "p3-5",
        src: "/images/p3-malbrough-5.webp",
        width: 447,
        height: 373,
        title: { en: "Longevity in Retirement", es: "Longevidad y retiro" },
        alt: {
          en: "Timeline graphic showing ages 60, 70, 85, and 90 years asking Are you planning for a long enough retirement",
          es: "Línea de tiempo con edades de 60 a 90 años sobre planificación para un retiro largo",
        },
      },
    ],
  },
  {
    id: "project-4",
    number: "04",
    roman: "IV",
    scriptTitle: "project 4",
    client: "Northwestern Mutual",
    shortLabel: "Matthew Berault",
    subtitle: "Matthew Berault",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "top-info",
    narrativeBridge: {
      en: "Chapter IV · Every family plans for a different horizon, so each visual spoke in plain terms.",
      es: "Capítulo IV · Cada familia planea un horizonte distinto, así que cada pieza habló en lenguaje llano.",
    },
    role: {
      en: "Digital Content · Editorial Concept Design",
      es: "Contenido digital · Diseño de conceptos editoriales",
    },
    summary: {
      en: "Creating engaging digital content that uses visual storytelling and creative concepts to make complex financial topics accessible and relatable.",
      es: "Creación de contenido digital que emplea narrativa visual y conceptos creativos para volver accesibles y cercanos los temas financieros complejos.",
    },
    highlights: {
      en: ["Architectural & photographic metaphors", "High-clarity investing entry series", "Life-stage visual storytelling"],
      es: ["Metáforas arquitectónicas y fotográficas", "Serie clara para empezar a invertir", "Narrativa visual por etapas de vida"],
    },
    deliverables: {
      en: ["Concept Art Direction", "Photo-Editorial Layouts", "Social Copywriting", "Facebook Content"],
      es: ["Dirección conceptual", "Maquetación foto-editorial", "Redacción para redes", "Contenido en Facebook"],
    },
    links: [
      {
        platform: "facebook",
        label: "Facebook",
        url: "https://www.facebook.com/matthew.berault/",
      },
    ],
    assets: [
      {
        id: "p4-3",
        src: "/images/p4-berault-3.webp",
        width: 758,
        height: 759,
        title: {
          en: "A Strong Portfolio Isn't the Whole House",
          es: "Un portafolio es solo una parte de la casa",
        },
        alt: {
          en: "Cross-section house graphic showing Investments, Insurance, Cash Flow, Estate Plan, Tax Strategy, and Goals for Matthew Berault",
          es: "Corte arquitectónico de una casa mostrando Inversiones, Seguros, Flujo de caja, Plan patrimonial, Impuestos y Metas",
        },
      },
      {
        id: "p4-1",
        src: "/images/p4-berault-1.webp",
        width: 762,
        height: 759,
        title: { en: "Start Investing With a Plan", es: "Empezar a invertir con un plan" },
        alt: {
          en: "Folded currency bar chart rising upward with a blue growth arrow reading Want to start investing but not sure where to begin",
          es: "Gráfico ascendente formado con billetes doblados y flecha azul sobre cómo comenzar a invertir con un plan",
        },
      },
      {
        id: "p4-2",
        src: "/images/p4-berault-2.webp",
        width: 759,
        height: 758,
        title: { en: "Grow With You", es: "Crecer contigo en cada etapa" },
        alt: {
          en: "Editorial navy card weaving family and career photographs inline with the sentence A financial plan should grow with you",
          es: "Tarjeta editorial azul marino integrando fotografías de etapas de vida dentro de la frase Un plan financiero debe crecer contigo",
        },
      },
    ],
  },
  {
    id: "project-5",
    number: "05",
    roman: "V",
    scriptTitle: "project 5",
    client: "Northwestern Mutual",
    shortLabel: "Tregre Financial",
    subtitle: "Tregre Financial",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "split-right",
    narrativeBridge: {
      en: "Chapter V · Listening closely to clinicians turned real pain points into clear campaigns.",
      es: "Capítulo V · Escuchar de cerca a profesionales de la salud convirtió dudas reales en campañas claras.",
    },
    role: {
      en: "Healthcare Audience Campaigns · Research & Design",
      es: "Campañas para sector salud · Investigación y diseño",
    },
    summary: {
      en: "Developing educational campaigns for healthcare professionals by combining audience research, industry insights, and creative storytelling to address their unique financial needs.",
      es: "Desarrollo de campañas educativas para profesionales de la salud combinando investigación de audiencia, conocimiento del sector y narrativa creativa para responder a sus necesidades financieras específicas.",
    },
    highlights: {
      en: ["Targeted to physicians, nurses & APPs", "PSLF & W-2 employer compliance education", "LinkedIn, Facebook & Instagram"],
      es: ["Dirigido a médicos, enfermería y APPs", "Educación sobre PSLF y empleador en W-2", "LinkedIn, Facebook e Instagram"],
    },
    deliverables: {
      en: ["Audience Research", "PSLF Educational Series", "Healthcare Storytelling", "Multi-Channel System"],
      es: ["Investigación de audiencia", "Serie educativa PSLF", "Narrativa para salud", "Sistema multicanal"],
    },
    links: [
      {
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/andrewtregre/",
      },
      {
        platform: "facebook",
        label: "Facebook",
        url: "https://www.facebook.com/andrewtregrenm/",
      },
      {
        platform: "instagram",
        label: "Instagram",
        url: "https://www.instagram.com/tregrefinancial",
      },
    ],
    assets: [
      {
        id: "p5-1",
        src: "/images/p5-tregre-1.webp",
        width: 670,
        height: 671,
        title: { en: "Decision Fatigue in Healthcare", es: "Fatiga de decisiones en salud" },
        alt: {
          en: "Illustration of a clinician resting her temples reading After caring for patients all day, who wants more decisions",
          es: "Ilustración de una profesional de salud cansada con el título Tras cuidar pacientes todo el día, quién quiere más decisiones",
        },
      },
      {
        id: "p5-2",
        src: "/images/p5-tregre-2.webp",
        width: 674,
        height: 671,
        title: { en: "Options vs. Direction", es: "Opciones frente a dirección" },
        alt: {
          en: "3D architectural maze graphic mapping financial confidence, tax strategy, estate planning, and investments",
          es: "Laberinto arquitectónico 3D que conecta confianza financiera, impuestos, patrimonio e inversiones",
        },
      },
      {
        id: "p5-4",
        src: "/images/p5-tregre-4.webp",
        width: 643,
        height: 643,
        title: { en: "Why Was My PSLF Denied?", es: "Por qué rechazaron mi PSLF" },
        alt: {
          en: "Visual pairing a non-profit hospital badge and a W-2 form explaining PSLF employer qualification",
          es: "Composición visual con credencial de hospital sin fines de lucro y formulario W-2 sobre elegibilidad PSLF",
        },
      },
      {
        id: "p5-3",
        src: "/images/p5-tregre-3.webp",
        width: 643,
        height: 641,
        title: { en: "The Dual Employment PSLF Trap", es: "La trampa del doble empleo en PSLF" },
        alt: {
          en: "Educational slide explaining how private staffing group W-2s can affect Public Service Loan Forgiveness",
          es: "Lámina educativa explicando cómo el W-2 de un grupo privado puede afectar la condonación PSLF",
        },
      },
    ],
  },
  {
    id: "project-6",
    number: "06",
    roman: "VI",
    scriptTitle: "project 6",
    client: "Student Success Center",
    shortLabel: "Student Success",
    subtitle: "Loyola University New Orleans",
    category: "video",
    cityId: "new-orleans",
    year: "2026",
    layout: "top-gallery",
    narrativeBridge: {
      en: "Chapter VI · Back on campus, static layouts gave way to camera, timing, and student energy.",
      es: "Capítulo VI · De vuelta en el campus, las gráficas dieron paso a la cámara y al ritmo estudiantil.",
    },
    role: {
      en: "Short-Form Video · Campus Social Campaigns",
      es: "Video corto · Campañas universitarias",
    },
    summary: {
      en: "Engaging digital content, including short-form videos and social media campaigns, to promote campus initiatives, highlight student life, and boost engagement.",
      es: "Contenido digital dinámico, incluyendo videos cortos y campañas en redes sociales, para impulsar iniciativas del campus, destacar la vida estudiantil y elevar la participación.",
    },
    highlights: {
      en: ["10.9K views on pinned campus reel", "On-camera hosting & trend adaptation", "Instagram Reels & TikTok"],
      es: ["10.9K vistas en reel fijado del campus", "Conducción frente a cámara", "Instagram Reels y TikTok"],
    },
    deliverables: {
      en: ["Short-Form Video", "Campus Campaigns", "On-Camera Storytelling", "Reels & TikTok Grid"],
      es: ["Video vertical", "Campañas en campus", "Narrativa en cámara", "Parrilla de Reels y TikTok"],
    },
    links: [
      {
        platform: "instagram",
        label: "Instagram",
        url: "https://www.instagram.com/loynosuccess/",
      },
      {
        platform: "tiktok",
        label: "TikTok",
        url: "https://www.tiktok.com/@loynosuccess",
      },
    ],
    assets: [
      {
        id: "p6-2",
        src: "/images/p6-ssc-2.webp",
        width: 596,
        height: 778,
        badge: "10.9K · Pinned",
        title: { en: "Campus Feature Reel", es: "Reel destacado en campus" },
        alt: {
          en: "Juliana walking through campus doors in a pinned Loyola Student Success reel with 10.9K views",
          es: "Juliana entrando por las puertas del campus en un reel fijado del Loyola Student Success con 10.9K vistas",
        },
      },
      {
        id: "p6-1",
        src: "/images/p6-ssc-1.webp",
        width: 712,
        height: 928,
        badge: "2.6K views",
        title: { en: "Happy First Day, Wolf Pack!", es: "Primer día de clases en Loyola" },
        alt: {
          en: "Juliana holding a Last First Day sign for Loyola Student Success Center",
          es: "Juliana sosteniendo un cartel de Last First Day para el Loyola Student Success Center",
        },
      },
      {
        id: "p6-3",
        src: "/images/p6-ssc-3.webp",
        width: 934,
        height: 730,
        badge: "Reels Grid",
        title: { en: "Student Life Video Series", es: "Serie de videos de vida estudiantil" },
        alt: {
          en: "Grid of Loyola Student Success short-form videos covering Career Development Center, Career Fair directions, and student tips",
          es: "Parrilla de videos cortos del Loyola Student Success cubriendo el Career Development Center, feria laboral y consejos",
        },
      },
    ],
  },
  {
    id: "project-7",
    number: "07",
    roman: "VII",
    scriptTitle: "project 7",
    client: "Guia Jota Jay",
    shortLabel: "Guia Jota Jay",
    subtitle: "Food, Travel & Lifestyle Creator",
    category: "video",
    cityId: "madrid",
    year: "2026",
    layout: "split-left",
    narrativeBridge: {
      en: "Chapter VII · And when the lens turned to food and travel, hundreds of thousands pulled up a chair.",
      es: "Capítulo VII · Y cuando la cámara apuntó a la mesa y a los viajes, cientos de miles se sentaron a ver.",
    },
    role: {
      en: "Creator · Food Photography · Lifestyle Marketing",
      es: "Creadora · Fotografía gastronómica · Marketing de estilo de vida",
    },
    summary: {
      en: "Combining my passion for food and creativity through digital storytelling and content creation. From discovering new restaurants to capturing food experiences.",
      es: "Uniendo mi pasión por la gastronomía y la creatividad mediante narrativa digital y creación de contenido. Desde descubrir nuevos restaurantes hasta capturar experiencias culinarias.",
    },
    extended: {
      en: "This project allows me to explore lifestyle marketing, food photography, and authentic audience engagement.",
      es: "Este proyecto me permite explorar marketing de estilo de vida, fotografía gastronómica y conexión auténtica con la audiencia.",
    },
    highlights: {
      en: ["264.6K views on pinned CDMX guide", "148.7K views on NOLA Hidden Gem", "112.1K & 74.3K views in Madrid"],
      es: ["264.6K vistas en guía fijada de CDMX", "148.7K vistas en NOLA Hidden Gem", "112.1K y 74.3K vistas en Madrid"],
    },
    deliverables: {
      en: ["Food Photography", "Viral TikTok Guides", "Lifestyle Editing", "Audience Community"],
      es: ["Fotografía culinaria", "Guías virales en TikTok", "Edición de estilo de vida", "Comunidad orgánica"],
    },
    links: [
      {
        platform: "tiktok",
        label: "TikTok",
        url: "https://www.tiktok.com/@guiajotajay",
      },
    ],
    assets: [
      {
        id: "p7-cdmx",
        src: "/images/p7-jotajay-cdmx.webp",
        width: 352,
        height: 474,
        badge: "264.6K · Pinned",
        title: { en: "Cosas por las que volvería a CDMX", es: "Cosas por las que volvería a CDMX" },
        alt: {
          en: "Pinned Guia Jota Jay TikTok cover in Mexico City with 264.6K views",
          es: "Portada de TikTok fijado de Guia Jota Jay en Ciudad de México con 264.6K vistas",
        },
      },
      {
        id: "p7-nola",
        src: "/images/p7-jotajay-nola.webp",
        width: 354,
        height: 472,
        badge: "148.7K views",
        title: { en: "NOLA Hidden Gem 5/5", es: "NOLA Hidden Gem 5/5" },
        alt: {
          en: "Chargrilled oyster close-up from Guia Jota Jay NOLA Hidden Gem TikTok with 148.7K views",
          es: "Ostra gratinada en primer plano del TikTok NOLA Hidden Gem de Guia Jota Jay con 148.7K vistas",
        },
      },
      {
        id: "p7-lena",
        src: "/images/p7-jotajay-lena.webp",
        width: 362,
        height: 466,
        badge: "112.1K views",
        title: { en: "Leña Madrid · Las Brasas", es: "Leña Madrid · Las Brasas" },
        alt: {
          en: "Pretzel sliders at Leña Madrid featured on Guia Jota Jay with 112.1K views",
          es: "Mini hamburguesas en pan pretzel en Leña Madrid en Guia Jota Jay con 112.1K vistas",
        },
      },
      {
        id: "p7-bonvi",
        src: "/images/p7-jotajay-bonvi.webp",
        width: 358,
        height: 472,
        badge: "95K views",
        title: { en: "La Bonvi · Table Spread", es: "La Bonvi · Mesa para compartir" },
        alt: {
          en: "Overhead spread of avocado tostada, carne asada, and salsas at La Bonvi with 95K views",
          es: "Vista cenital de tostada de aguacate, carne asada y salsas en La Bonvi con 95K vistas",
        },
      },
      {
        id: "p7-madrid",
        src: "/images/p7-jotajay-madrid.webp",
        width: 356,
        height: 464,
        badge: "74.3K views",
        title: { en: "El Mejor Sushi de Madrid", es: "El mejor sushi de Madrid" },
        alt: {
          en: "Torched sushi rolls in Madrid featured on Guia Jota Jay with 74.3K views",
          es: "Rolls de sushi flameados en Madrid en Guia Jota Jay con 74.3K vistas",
        },
      },
    ],
  },
];

export const UI_COPY = {
  en: {
    nav: {
      about: "Story",
      journey: "Origins",
      projects: "Selected Work",
      contact: "Contact",
    },
    hero: {
      byline: "by Juliana Jimenez",
      year: "2026",
      subtitle: "Where marketing meets storytelling.",
      scrollCue: "Enter the story",
      pauseMotion: "Pause motion",
      playMotion: "Resume motion",
    },
    about: {
      headingMain: "about",
      headingItalic: "me",
      leftP1:
        "Welcome to my portfolio, where marketing meets storytelling. I'm Juliana Jimenez, a Marketing and Finance student at Loyola University New Orleans, graduating in May 2027. I combine creative thinking with a data-driven approach to building brands.",
      leftP2:
        "Explore my work in social media strategy, content creation, and brand development. From managing marketing for 13+ financial advisors at Northwestern Mutual to growing engagement across four brands, increasing online sales by 23%, and building my own clothing brand, Abre Aguas, I turn ideas into meaningful brand experiences.",
      rightP1:
        "My journey has taken me across cultures, including a semester studying in Madrid. As a bilingual English and Spanish speaker, I enjoy creating brands that connect with diverse audiences.",
      rightP2:
        "Outside of work, I'm usually running. The sport has taught me discipline, patience, and focus, qualities I bring to every project.",
      rightP3:
        "Take a look around, and feel free to connect. I'm always open to new opportunities and challenges.",
    },
    journey: {
      eyebrow: "Three places behind the eye",
      titleMain: "A path drawn across",
      titleItalic: "three cities",
      jumpToWork: "See the work from here",
    },
    projects: {
      chapterSmall: "sample",
      chapterBig: "projects",
      filterAll: "All Seven",
      filterBrand: "Fashion & Retail",
      filterFinance: "Financial Advisory",
      filterVideo: "Video & Food",
      viewEditorial: "Editorial",
      viewIndex: "Index",
      inspectPiece: "View full piece",
      openCaseStudy: "Inspect gallery",
      piecesCount: "pieces",
      closeLightbox: "Close gallery",
      prevImage: "Previous piece",
      nextImage: "Next piece",
    },
    contact: {
      heading: "Let's Work Together",
      tagline: "Different Perspectives. Meaningful Impact.",
      p1: "As an international student with experience across the U.S., Spain, and Costa Rica, I bring a global perspective, a creative mindset, and an analytical approach to marketing.",
      p2: "I'm eager to bring fresh ideas, contribute to a talented team, and help build brands that connect with people.",
      p3: "Let's create something meaningful together.",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      copyHint: "Copy",
      copiedHint: "Copied",
      writeDirectly: "Write a note",
    },
    footer: {
      tagline: "New Orleans · Madrid · Costa Rica",
      craftedBy: "Crafted by",
    },
  },
  es: {
    nav: {
      about: "Historia",
      journey: "Origen",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      byline: "by Juliana Jimenez",
      year: "2026",
      subtitle: "Donde el marketing se une con el storytelling.",
      scrollCue: "Entrar a la historia",
      pauseMotion: "Pausar trama",
      playMotion: "Reanudar trama",
    },
    about: {
      headingMain: "sobre",
      headingItalic: "mí",
      leftP1:
        "Bienvenido a mi portafolio, donde el marketing se encuentra con el storytelling. Soy Juliana Jimenez, estudiante de Marketing y Finanzas en Loyola University New Orleans, con graduación en mayo de 2027. Combino pensamiento creativo con un enfoque guiado por datos para construir marcas.",
      leftP2:
        "Explora mi trabajo en estrategia de redes sociales, creación de contenido y desarrollo de marca. Desde gestionar marketing para más de 13 asesores financieros en Northwestern Mutual hasta hacer crecer cuatro marcas, aumentar ventas online en un 23% y fundar mi propia marca de ropa, Abre Aguas, transformo ideas en experiencias de marca con propósito.",
      rightP1:
        "Mi camino me ha llevado a través de distintas culturas, incluido un semestre estudiando en Madrid. Como hablante bilingüe de inglés y español, disfruto crear marcas que conectan con audiencias diversas.",
      rightP2:
        "Fuera del trabajo, suelo estar corriendo. Este deporte me ha enseñado disciplina, paciencia y enfoque, cualidades que llevo a cada proyecto.",
      rightP3:
        "Recorre el portafolio y escríbeme con total confianza. Siempre estoy abierta a nuevas oportunidades y retos.",
    },
    journey: {
      eyebrow: "Tres lugares detrás de su mirada",
      titleMain: "Un recorrido trazado en",
      titleItalic: "tres ciudades",
      jumpToWork: "Ver proyectos de esta etapa",
    },
    projects: {
      chapterSmall: "proyectos",
      chapterBig: "selectos",
      filterAll: "Los siete",
      filterBrand: "Moda y Retail",
      filterFinance: "Asesoría Financiera",
      filterVideo: "Video y Gastronomía",
      viewEditorial: "Editorial",
      viewIndex: "Índice",
      inspectPiece: "Ver pieza completa",
      openCaseStudy: "Abrir galería",
      piecesCount: "piezas",
      closeLightbox: "Cerrar galería",
      prevImage: "Pieza anterior",
      nextImage: "Siguiente pieza",
    },
    contact: {
      heading: "Trabajemos Juntos",
      tagline: "Perspectivas distintas. Impacto real.",
      p1: "Como estudiante internacional con experiencia en Estados Unidos, España y Costa Rica, aporto una perspectiva global, mentalidad creativa y rigor analítico al marketing.",
      p2: "Tengo muchas ganas de aportar ideas frescas, sumarme a un gran equipo y ayudar a construir marcas que conecten con las personas.",
      p3: "Creemos algo con sentido juntos.",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono",
      copyHint: "Copiar",
      copiedHint: "Copiado",
      writeDirectly: "Escribir correo",
    },
    footer: {
      tagline: "Nueva Orleans · Madrid · Costa Rica",
      craftedBy: "Hecho por",
    },
  },
} as const;
