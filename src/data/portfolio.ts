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
  scriptTitle: string;
  client: string;
  shortLabel: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, "all">;
  cityId: "san-jose" | "new-orleans" | "madrid";
  year: string;
  layout: "top-info" | "top-gallery" | "split-left" | "split-right";
  role: Record<Locale, string>;
  summary: Record<Locale, string>;
  extended?: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  deliverables: Record<Locale, string[]>;
  links: SocialLink[];
  assets: CreativeAsset[];
}

export interface CityStop {
  id: "san-jose" | "madrid" | "new-orleans";
  code: string;
  city: string;
  country: Record<Locale, string>;
  coordinates: string;
  chapter: Record<Locale, string>;
  story: Record<Locale, string>;
  projectIds: string[];
  mapX: number;
  mapY: number;
}

export interface ImpactStat {
  value: string;
  numericTarget: number;
  prefix?: string;
  suffix?: string;
  label: Record<Locale, string>;
  context: Record<Locale, string>;
}

export interface PillarItem {
  id: string;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  body: Record<Locale, string>;
  evidence: Record<Locale, string>;
}

export const CONTACT_INFO = {
  name: "Juliana Jimenez",
  email: "jjimenezzr@gmail.com",
  phoneDisplay: "(504) 409 - 8545",
  phoneHref: "tel:+15044098545",
  linkedin: "https://www.linkedin.com/in/juliana-jimenez-42b688267/",
  graduation: {
    en: "Loyola University New Orleans · Class of May 2027",
    es: "Loyola University New Orleans · Graduación mayo 2027",
  },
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
      en: "Marketing managed across Northwestern Mutual practices",
      es: "Marketing gestionado en prácticas de Northwestern Mutual",
    },
  },
  {
    value: "+23%",
    numericTarget: 23,
    prefix: "+",
    suffix: "%",
    label: {
      en: "Online Sales Lift",
      es: "Crecimiento en ventas online",
    },
    context: {
      en: "Engagement and conversion growth across four brands",
      es: "Crecimiento de interacción y ventas en cuatro marcas",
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
      en: "Abre Aguas expansion in Costa Rica with +20% YoY growth",
      es: "Expansión de Abre Aguas en Costa Rica con +20% anual",
    },
  },
  {
    value: "694K+",
    numericTarget: 694,
    suffix: "K+",
    label: {
      en: "Organic Video Views",
      es: "Vistas orgánicas en video",
    },
    context: {
      en: "Across featured Guia Jota Jay TikTok guides",
      es: "Sumadas en los videos destacados de Guia Jota Jay",
    },
  },
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    id: "strategy",
    tag: { en: "01 · Strategy + Data", es: "01 · Estrategia + Datos" },
    title: {
      en: "Marketing backed by Finance",
      es: "Marketing respaldado por Finanzas",
    },
    body: {
      en: "Studying both Marketing and Finance at Loyola University New Orleans lets me connect creative storytelling directly to retail sell-through, online revenue growth, and brand positioning.",
      es: "Estudiar Marketing y Finanzas en Loyola University New Orleans me permite conectar la narrativa creativa directamente con ventas en retail, crecimiento digital y posicionamiento de marca.",
    },
    evidence: {
      en: "13+ financial advisors · +23% online sales · +20% YoY at Abre Aguas",
      es: "13+ asesores financieros · +23% ventas online · +20% anual en Abre Aguas",
    },
  },
  {
    id: "cultures",
    tag: { en: "02 · Bilingual Reach", es: "02 · Alcance bilingüe" },
    title: {
      en: "Built across three countries",
      es: "Formada en tres países",
    },
    body: {
      en: "From launching European-inspired swimwear in Costa Rica to studying a semester in Madrid and advising practices in New Orleans, I craft English and Spanish campaigns that feel native to every audience.",
      es: "Desde lanzar trajes de baño de inspiración europea en Costa Rica hasta estudiar un semestre en Madrid y crear campañas en Nueva Orleans, diseño comunicación en inglés y español que conecta de forma natural.",
    },
    evidence: {
      en: "Costa Rica · Spain · United States · Fluent EN / ES",
      es: "Costa Rica · España · Estados Unidos · Bilingüe EN / ES",
    },
  },
  {
    id: "discipline",
    tag: { en: "03 · Runner's Rhythm", es: "03 · Disciplina de corredora" },
    title: {
      en: "Patience, consistency, finish line",
      es: "Paciencia, constancia y meta",
    },
    body: {
      en: "Outside of studio work and classes, I am usually out running. Distance training taught me discipline, patience, and steady execution, the same qualities I bring to every brand calendar and campaign launch.",
      es: "Fuera del trabajo y la universidad, suelo salir a correr. Ese deporte me enseñó disciplina, paciencia y constancia, las mismas cualidades que llevo a cada proyecto y lanzamiento.",
    },
    evidence: {
      en: "Consistent publishing · Detail-focused production · Long-term brand building",
      es: "Publicación constante · Producción cuidada · Construcción de marca a largo plazo",
    },
  },
];

export const PASSPORT_CITIES: CityStop[] = [
  {
    id: "san-jose",
    code: "SJO",
    city: "Costa Rica",
    country: { en: "Home & Founder Market", es: "Origen y mercado propio" },
    coordinates: "9.9281° N · 84.0907° W",
    chapter: {
      en: "Where Abre Aguas took root",
      es: "Donde nació Abre Aguas",
    },
    story: {
      en: "Built my own clothing label by bringing European-inspired coastal silhouettes to Costa Rica, growing to 6 retail locations and achieving 20% year-over-year expansion.",
      es: "Creé mi propia marca de ropa introduciendo estilos de inspiración europea al mercado costarricense, expandiéndola a 6 puntos de venta con un crecimiento anual del 20%.",
    },
    projectIds: ["project-1"],
    mapX: 23,
    mapY: 70,
  },
  {
    id: "new-orleans",
    code: "MSY",
    city: "New Orleans",
    country: { en: "United States · Loyola '27", es: "Estados Unidos · Loyola '27" },
    coordinates: "29.9511° N · 90.0715° W",
    chapter: {
      en: "Marketing, Finance & Advisory Strategy",
      es: "Marketing, Finanzas y estrategia para asesores",
    },
    story: {
      en: "Marketing and Finance student at Loyola University New Orleans. Managing social strategy for 13+ Northwestern Mutual advisors, producing Loyola Student Success videos, and reviewing local NOLA dining gems.",
      es: "Estudiante de Marketing y Finanzas en Loyola University New Orleans. Gestiono marketing para más de 13 asesores de Northwestern Mutual, videos del Student Success Center y reseñas culinarias de Nueva Orleans.",
    },
    projectIds: ["project-2", "project-3", "project-4", "project-5", "project-6", "project-7"],
    mapX: 43,
    mapY: 42,
  },
  {
    id: "madrid",
    code: "MAD",
    city: "Madrid",
    country: { en: "Spain · Study Abroad", es: "España · Semestre internacional" },
    coordinates: "40.4168° N · 3.7038° W",
    chapter: {
      en: "European aesthetic & culinary lens",
      es: "Mirada europea y narrativa gastronómica",
    },
    story: {
      en: "A semester studying in Madrid sharpened my visual references, inspired coastal editorial aesthetics, and sparked viral bilingual food guides including Leña Madrid (112.1K) and top sushi spots (74.3K).",
      es: "Un semestre en Madrid afinó mis referencias visuales, inspiró la dirección editorial costera y dio origen a guías gastronómicas virales como Leña Madrid (112.1K) y sushi en Madrid (74.3K).",
    },
    projectIds: ["project-1", "project-7"],
    mapX: 80,
    mapY: 30,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "project-1",
    number: "01",
    scriptTitle: "project 1",
    client: "Abre Aguas",
    shortLabel: "Abre Aguas",
    subtitle: "Founder · Clothing & Swimwear Brand",
    category: "brand",
    cityId: "san-jose",
    year: "2026",
    layout: "top-info",
    role: {
      en: "Founder · Brand Development · Creative Direction",
      es: "Fundadora · Desarrollo de marca · Dirección creativa",
    },
    summary: {
      en: "Building Abre Aguas, my own clothing brand, by introducing European-inspired styles to the Costa Rican market. Through brand development, marketing, and customer engagement, we have expanded to 6 retail locations and achieved 20% growth compared to last year.",
      es: "Construí Abre Aguas, mi propia marca de ropa, introduciendo estilos de inspiración europea en el mercado de Costa Rica. A través de desarrollo de marca, marketing y relación con clientes, crecimos a 6 puntos de venta y logramos un 20% de crecimiento frente al año anterior.",
    },
    highlights: {
      en: ["6 retail locations in Costa Rica", "+20% year-over-year growth", "Canaan 2026 & Olbia editorial campaigns"],
      es: ["6 puntos de venta en Costa Rica", "+20% de crecimiento interanual", "Campañas editoriales Canaan 2026 y Olbia"],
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
    scriptTitle: "project 2",
    client: "Northwestern Mutual",
    shortLabel: "Sigma Wealth",
    subtitle: "Sigma Wealth Advisors",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "top-gallery",
    role: {
      en: "Social Media Strategy · Visual Storytelling",
      es: "Estrategia de redes · Narrativa visual",
    },
    summary: {
      en: "Developing strategic social media content and visual storytelling to simplify financial concepts, strengthen brand identity, and connect with audiences through engaging, brand-aligned designs.",
      es: "Desarrollo de contenido estratégico en redes y narrativa visual para simplificar conceptos financieros, fortalecer la identidad de marca y conectar con la audiencia mediante piezas coherentes.",
    },
    highlights: {
      en: ["Visual metaphors for retirement & risk", "Cohesive deep-navy brand language", "Built for LinkedIn & Facebook engagement"],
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
    scriptTitle: "project 3",
    client: "Northwestern Mutual",
    shortLabel: "Matthew Malbrough",
    subtitle: "Matthew Malbrough",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "split-left",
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
    scriptTitle: "project 4",
    client: "Northwestern Mutual",
    shortLabel: "Matthew Berault",
    subtitle: "Matthew Berault",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "top-info",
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
        title: { en: "A Strong Portfolio Isn't the Whole House", es: "Un portafolio es solo una parte de la casa" },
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
    scriptTitle: "project 5",
    client: "Northwestern Mutual",
    shortLabel: "Tregre Financial",
    subtitle: "Tregre Financial",
    category: "finance",
    cityId: "new-orleans",
    year: "2026",
    layout: "split-right",
    role: {
      en: "Healthcare Audience Campaigns · Research & Design",
      es: "Campañas para sector salud · Investigación y diseño",
    },
    summary: {
      en: "Developing educational campaigns for healthcare professionals by combining audience research, industry insights, and creative storytelling to address their unique financial needs.",
      es: "Desarrollo de campañas educativas para profesionales de la salud combinando investigación de audiencia, conocimiento del sector y narrativa creativa para responder a sus necesidades financieras específicas.",
    },
    highlights: {
      en: ["Targeted to physicians, nurses & APPs", "PSLF & W-2 employer compliance education", "Cross-platform LinkedIn, Facebook & Instagram"],
      es: ["Dirigido a médicos, enfermería y APPs", "Educación sobre PSLF y empleador en W-2", "Despliegue en LinkedIn, Facebook e Instagram"],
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
    scriptTitle: "project 6",
    client: "Student Success Center",
    shortLabel: "Student Success",
    subtitle: "Loyola University New Orleans",
    category: "video",
    cityId: "new-orleans",
    year: "2026",
    layout: "top-gallery",
    role: {
      en: "Short-Form Video · Campus Social Campaigns",
      es: "Video corto · Campañas universitarias",
    },
    summary: {
      en: "Engaging digital content, including short-form videos and social media campaigns, to promote campus initiatives, highlight student life, and boost engagement.",
      es: "Contenido digital dinámico, incluyendo videos cortos y campañas en redes sociales, para impulsar iniciativas del campus, destacar la vida estudiantil y elevar la participación.",
    },
    highlights: {
      en: ["10.9K views on featured campus reel", "On-camera hosting & trend adaptation", "Instagram Reels & TikTok community growth"],
      es: ["10.9K vistas en reel destacado del campus", "Conducción frente a cámara y tendencias", "Crecimiento en Instagram Reels y TikTok"],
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
    scriptTitle: "project 7",
    client: "Guia Jota Jay",
    shortLabel: "Guia Jota Jay",
    subtitle: "Food, Travel & Lifestyle Creator",
    category: "video",
    cityId: "madrid",
    year: "2026",
    layout: "split-left",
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
      en: ["264.6K views on pinned CDMX travel guide", "148.7K views on NOLA Hidden Gem feature", "112.1K & 74.3K views on Madrid dining guides"],
      es: ["264.6K vistas en guía fijada de CDMX", "148.7K vistas en reseña NOLA Hidden Gem", "112.1K y 74.3K vistas en guías de Madrid"],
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
      about: "About",
      passport: "Perspective",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Marketing · Finance · Visual Storytelling",
      byline: "by Juliana Jimenez",
      year: "2026",
      subtitle:
        "Where marketing meets storytelling. Turning strategy, data, and cultural perspective into brands people remember.",
      ctaPrimary: "Explore Selected Work",
      ctaSecondary: "Get in Touch",
      pauseMotion: "Pause dots",
      playMotion: "Animate dots",
      scrollCue: "Scroll to open issue",
      edition: "Issue 01 · New Orleans · Madrid · Costa Rica",
    },
    about: {
      kicker: "Chapter 01 · Profile",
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
      pillarsLabel: "Click a perspective to inspect",
    },
    passport: {
      kicker: "Chapter 02 · Global Lens",
      titleLead: "Three cities,",
      titleItalic: "one creative voice",
      subtitle:
        "Select a stamp on the route to see how Costa Rica, New Orleans, and Madrid shape my work.",
      linkedProjects: "Projects rooted here",
    },
    projects: {
      chapterSmall: "sample",
      chapterBig: "projects",
      chapterDesc: "Seven real campaigns across fashion retail, wealth advisory, campus media, and culinary storytelling.",
      filterAll: "All Work",
      filterBrand: "Brand & Fashion",
      filterFinance: "Financial Advisory",
      filterVideo: "Social & Video",
      viewEditorial: "Editorial Spreads",
      viewIndex: "Archive Index",
      inspectPiece: "Inspect piece",
      openCaseStudy: "Inspect Full Gallery",
      piecesCount: "pieces",
      closeLightbox: "Close gallery",
      prevImage: "Previous piece",
      nextImage: "Next piece",
    },
    contact: {
      kicker: "Chapter 04 · Inquiries",
      heading: "Let's Work Together",
      tagline: "Different Perspectives. Meaningful Impact.",
      p1: "As an international student with experience across the U.S., Spain, and Costa Rica, I bring a global perspective, a creative mindset, and an analytical approach to marketing.",
      p2: "I'm eager to bring fresh ideas, contribute to a talented team, and help build brands that connect with people.",
      p3: "Let's create something meaningful together.",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      copy: "Copy",
      copied: "Copied",
      composerTitle: "Start a conversation",
      composerSubtitle: "Pick a topic to draft an instant email.",
      topics: [
        "Marketing / Brand Role",
        "Social Media Strategy",
        "Content & Video Campaign",
        "Abre Aguas Collaboration",
      ],
      notePlaceholder: "Add a short note or timeline (optional)...",
      sendDraft: "Open Email Draft",
      campusCaption: "Loyola University New Orleans · Graduating May 2027",
    },
    footer: {
      tagline: "Creative Marketing & Brand Storytelling · 2026",
      craftedBy: "Crafted by",
    },
  },
  es: {
    nav: {
      about: "Sobre mí",
      passport: "Perspectiva",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      eyebrow: "Marketing · Finanzas · Narrativa Visual",
      byline: "by Juliana Jimenez",
      year: "2026",
      subtitle:
        "Donde el marketing se une con el storytelling. Convirtiendo estrategia, datos y mirada internacional en marcas memorables.",
      ctaPrimary: "Explorar proyectos",
      ctaSecondary: "Conversemos",
      pauseMotion: "Pausar trama",
      playMotion: "Animar trama",
      scrollCue: "Desliza para abrir la edición",
      edition: "Edición 01 · Nueva Orleans · Madrid · Costa Rica",
    },
    about: {
      kicker: "Capítulo 01 · Perfil",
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
      pillarsLabel: "Haz clic en un enfoque para explorar",
    },
    passport: {
      kicker: "Capítulo 02 · Mirada global",
      titleLead: "Tres ciudades,",
      titleItalic: "una sola voz creativa",
      subtitle:
        "Elige un sello en la ruta para ver cómo Costa Rica, Nueva Orleans y Madrid nutren cada campaña.",
      linkedProjects: "Proyectos nacidos aquí",
    },
    projects: {
      chapterSmall: "proyectos",
      chapterBig: "selectos",
      chapterDesc: "Siete proyectos reales en moda y retail, asesoría financiera, video universitario y gastronomía.",
      filterAll: "Todos",
      filterBrand: "Marca y Moda",
      filterFinance: "Asesoría Financiera",
      filterVideo: "Redes y Video",
      viewEditorial: "Formato Editorial",
      viewIndex: "Índice Interactivo",
      inspectPiece: "Ver pieza",
      openCaseStudy: "Abrir galería completa",
      piecesCount: "piezas",
      closeLightbox: "Cerrar galería",
      prevImage: "Pieza anterior",
      nextImage: "Siguiente pieza",
    },
    contact: {
      kicker: "Capítulo 04 · Contacto",
      heading: "Trabajemos Juntos",
      tagline: "Perspectivas distintas. Impacto real.",
      p1: "Como estudiante internacional con experiencia en Estados Unidos, España y Costa Rica, aporto una perspectiva global, mentalidad creativa y rigor analítico al marketing.",
      p2: "Tengo muchas ganas de aportar ideas frescas, sumarme a un gran equipo y ayudar a construir marcas que conecten con las personas.",
      p3: "Creemos algo con sentido juntos.",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono",
      copy: "Copiar",
      copied: "Copiado",
      composerTitle: "Inicia una conversación",
      composerSubtitle: "Elige un tema para abrir un correo listo.",
      topics: [
        "Oportunidad en Marketing / Marca",
        "Estrategia de Redes Sociales",
        "Campaña de Contenido y Video",
        "Colaboración con Abre Aguas",
      ],
      notePlaceholder: "Agrega una nota breve o fecha tentativa (opcional)...",
      sendDraft: "Abrir borrador de correo",
      campusCaption: "Loyola University New Orleans · Graduación mayo 2027",
    },
    footer: {
      tagline: "Marketing Creativo y Storytelling de Marca · 2026",
      craftedBy: "Hecho por",
    },
  },
} as const;
