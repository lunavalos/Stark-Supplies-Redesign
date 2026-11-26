export interface Service {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  excerpt: string;
  description: string;
  image: string;
  icon: string;
  order: number;
  features: string[];
  materials?: { name: string; desc: string }[];
  products?: string[];
  subsections?: { title: string; items: string[] }[];
}

export interface Partner {
  name: string;
  logo: string;
  role: string;
  url?: string;
}

export interface StarkContent {
  company: {
    name: string;
    legalName: string;
    tagline: string;
    slogan: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    socials: {
      facebook: string;
      instagram: string;
      linkedin: string;
      whatsapp: string;
    };
  };
  about: {
    heroTitle: string;
    heroSubtitle: string;
    description: string;
    extendedDescription: string;
    vision: string;
    mission: string;
    policy: string;
    stats: { label: string; value: string }[];
  };
  services: Service[];
  partners: Partner[];
  gallery: { src: string; alt: string; title: string }[];
}

export const starkData: StarkContent = {
  company: {
    name: "Stark Supplies",
    legalName: "Stark Supplies S.A. de C.V.",
    tagline: "SOLUCIONES INTEGRALES PARA LA INDUSTRIA Y EL COMERCIO",
    slogan: "Tu aliado en suministros industriales y maquinados CNC de alta precisión",
    phone: "844.100.35.27",
    email: "contacto@starksupplies.mx",
    address: "Ave. Central #1850 Col. Vista Hermosa C.P. 25010, Saltillo, Coahuila",
    hours: "Lunes a Viernes: 9:00 AM - 4:00 PM",
    socials: {
      facebook: "https://facebook.com/starksupplies",
      instagram: "https://instagram.com/starksupplies",
      linkedin: "https://linkedin.com/company/starksupplies",
      whatsapp: "https://wa.me/528441003527",
    },
  },
  about: {
    heroTitle: "Somos Stark Supplies",
    heroSubtitle: "Combinamos experiencia, equipo humano altamente capacitado y tecnología CNC avanzada.",
    description: "Stark Supplies es una empresa altamente especializada en la fabricación de maquinados industriales, reconocida por su compromiso con la calidad y la innovación. Contamos con un parque de maquinaria de vanguardia, incluyendo tornos y fresadoras CNC de última generación, lo que nos permite ofrecer soluciones precisas y eficientes en la fabricación de piezas a medida.",
    extendedDescription: "Nuestra infraestructura tecnológica, sumada a la experiencia de nuestro equipo de profesionales, nos permite enfrentar proyectos de alta complejidad en una variedad de sectores industriales como automotriz, aeronáutica y metalmecánica. Además, nos enorgullece contar con un personal en constante capacitación, asegurando que nuestros procesos estén siempre a la vanguardia de las tendencias y tecnologías más avanzadas.",
    vision: "Aspiramos a ser la empresa líder y más confiable en el maquinado de piezas industriales, reconocida por nuestra capacidad de innovación, excelencia en el servicio y un compromiso inquebrantable con la calidad. Nos esforzamos por superar las expectativas de nuestros clientes, ofreciendo soluciones personalizadas, tecnología de vanguardia y un enfoque orientado a la mejora continua.",
    mission: "Nos dedicamos a ofrecer productos y servicios de alta calidad, diseñados para satisfacer las diversas necesidades de nuestros clientes en la industria. Nuestro compromiso es contribuir al éxito de sus operaciones, optimizando procesos, mejorando resultados y promoviendo su bienestar integral.",
    policy: "En Stark Supplies, nos destacamos por nuestra firme dedicación a la calidad y al servicio, pilares fundamentales de nuestra filosofía empresarial. Nuestra dedicación es ofrecer soluciones integrales que no solo cumplan, sino que superen las expectativas de nuestros clientes, proporcionando respuestas rápidas, efectivas y personalizadas.",
    stats: [
      { label: "Precisión CNC", value: "±0.005 mm" },
      { label: "Sectores Clave", value: "Automotriz y Aeroespacial" },
      { label: "Calidad y Garantía", value: "100% Certificada" },
      { label: "Ubicación Estratégica", value: "Saltillo, Coah." },
    ],
  },
  services: [
    {
      id: "maquinado-en-cnc",
      slug: "maquinado-en-cnc",
      title: "Maquinado en CNC",
      shortTitle: "Maquinado CNC",
      headline: "Alta Precisión y Materiales de Primera Calidad",
      excerpt: "Expertos en maquinado CNC con tornos y centros de mecanizado multieje de última generación. Prototipos y producción en serie.",
      description: "En Stark Supplies somos expertos en maquinado en CNC, ofreciendo soluciones de alta precisión para satisfacer las demandas más exigentes de nuestros clientes. Trabajamos con materiales de primera calidad, seleccionados específicamente para garantizar un rendimiento excepcional en cada proyecto.",
      image: "/images/WhatsApp-Image-2025-01-16-at-11.36.56.webp",
      icon: "Cpu",
      order: 1,
      features: [
        "Tornos y fresadoras CNC computarizados de última generación",
        "Fabricación de piezas a medida bajo plano o muestra física",
        "Control dimensional estricto y tolerancias micrométricas",
        "Producción ágil de prototipos y series de alta repetición",
      ],
      materials: [
        {
          name: "Aceros Inoxidables",
          desc: "Diversas aleaciones con alta resistencia a la corrosión y durabilidad en ambientes exigentes.",
        },
        {
          name: "Aceros Grado Herramienta",
          desc: "Alta resistencia al desgaste, dureza y precisión en el corte bajo condiciones de trabajo pesado.",
        },
        {
          name: "Aluminio",
          desc: "Ligero y versátil, óptimo para aplicaciones en las industrias automotriz y aeronáutica.",
        },
        {
          name: "Cobre",
          desc: "Excepcionales propiedades conductoras eléctricas y térmicas para componentes de precisión.",
        },
        {
          name: "Plásticos de Ingeniería",
          desc: "Resistencia química y mecánica superior para bujes, aislantes y engranajes técnicos.",
        },
      ],
    },
    {
      id: "cocinas-industriales",
      slug: "cocinas-industriales",
      title: "Cocinas Industriales",
      shortTitle: "Cocinas Industriales",
      headline: "Equipos de Alto Rendimiento para la Industria Gastronómica",
      excerpt: "Equipamiento profesional para restaurantes, hoteles y comedores industriales con acero inoxidable de grado sanitario.",
      description: "Nos especializamos en la venta de equipos para cocinas industriales diseñados para satisfacer las exigencias de restaurantes, hoteles y comedores empresariales. Cada artículo está diseñado para soportar el uso intensivo, manteniendo los más altos estándares de higiene y seguridad.",
      image: "/images/WhatsApp-Image-2025-01-16-at-11.41.20.webp",
      icon: "Utensils",
      order: 2,
      features: [
        "Hornos industriales de convección y equipos de cocción continua",
        "Sistemas de refrigeración comercial y cámaras de conservación",
        "Mobiliario sanitario de acero inoxidable: mesas, tarjas y estantería",
        "Utensilios de cocina de uso rudo para alta demanda gastronómica",
      ],
      products: [
        "Hornos industriales, estufas y freidoras de alto poder calórico",
        "Refrigeradores verticales y mesas frías de preparación",
        "Mobiliario resistente y ergonómico en acero inoxidable",
        "Campanas de extracción y sistemas de ventilación",
      ],
    },
    {
      id: "venta-de-equipos-y-materiales-industriales",
      slug: "venta-de-equipos-y-materiales-industriales",
      title: "Venta de Equipos y Materiales Industriales",
      shortTitle: "Materiales Industriales",
      headline: "Soluciones Integrales de Suministros para Plantas y Talleres",
      excerpt: "Aprovisionamiento continuo de materias primas, herramientas de corte, tornillería especializada y consumibles de planta.",
      description: "En Stark Supplies ofrecemos un catálogo completo de suministros industriales para que tu línea de producción no se detenga. Seleccionamos materiales certificados con trazabilidad y fichas técnicas completas.",
      image: "/images/pexels-optlasers-7254467.webp",
      icon: "Wrench",
      order: 3,
      features: [
        "Herramientas de corte, insertos y brocas de carburo sólido",
        "Insumos de soldadura, electrodos y microalambre",
        "Abrasivos, discos de corte y desbaste para metalmecánica",
        "Fluidos solubles de corte, lubricantes y refrigerantes industriales",
        "Tornillería grado 5, grado 8 y acero inoxidable métrico/estándar",
      ],
    },
    {
      id: "venta-de-equipos-para-el-comercio-e-industria",
      slug: "venta-de-equipos-para-el-comercio-e-industria",
      title: "Venta de Equipos para el Comercio e Industria",
      shortTitle: "Comercio, EPP y Automotriz",
      headline: "Seguridad Industrial, Equipamiento Comercial y Servicio Mecánico Automotriz",
      excerpt: "Equipos de protección personal (EPP), señalización, mobiliario de oficina y taller mecánico automotriz especializado para flotillas.",
      description: "Brindamos una solución integral que abarca desde la seguridad de tu personal con EPP de norma, hasta equipamiento ergonómico de oficina y nuestro taller mecánico automotriz especializado con diagnósticos computarizados.",
      image: "/images/WhatsApp-Image-2025-01-16-at-11.35.11.webp",
      icon: "ShieldAlert",
      order: 4,
      features: [
        "Equipos de protección personal (EPP): cascos, botas dieléctricas, guantes, gafas de seguridad",
        "Sistemas de señalización, extintores recargables y prevención de riesgos",
        "Mobiliario de oficina corporativo: escritorios modulares y sillas ergonómicas",
        "Taller mecánico automotriz con diagnóstico computarizado para flotillas",
      ],
      subsections: [
        {
          title: "Seguridad Industrial y EPP",
          items: [
            "Cascos de protección con suspensión de 4/6 puntos",
            "Gafas de seguridad anti-empañantes con filtro UV",
            "Guantes para trabajo pesado, anticorte y químicos",
            "Calzado industrial dieléctrico con casquillo de policarbonato o acero",
          ],
        },
        {
          title: "Taller Mecánico Especializado",
          items: [
            "Mantenimiento preventivo y correctivo de flotillas",
            "Escaneo computarizado de motor, transmisión y frenos ABS",
            "Afinaciones mayores, cambios de fluidos y filtros de grado OEM",
            "Reparación de sistemas de suspensión y dirección hidráulica/eléctrica",
          ],
        },
      ],
    },
  ],
  partners: [
    {
      name: "Geeesy Tools & More",
      logo: "/images/marcas/geeesy-tools-2.webp",
      role: "Herramientas y Suministros Industriales",
      url: "https://www.linkedin.com/company/geeesytools-more/home/",
    },
    {
      name: "Ingenio Biomédico",
      logo: "/images/marcas/ingenio-bimedico-2.webp",
      role: "Tecnología y Soluciones Biomédicas",
      url: "https://ingeniobiomedico.com/",
    },
    {
      name: "Orthomaster",
      logo: "/images/marcas/orthomaster-2.webp",
      role: "Equipamiento Médico en Traumatología y Ortopedia",
      url: "https://www.orthomaster.com.mx/en",
    },
    {
      name: "P&R Industrial",
      logo: "/images/marcas/p-y-r-2.webp",
      role: "Insumos, Refacciones y Materiales Industriales",
      url: "https://industrializando.com/pr-industrial/",
    },
  ],
  gallery: [
    { src: "/images/AdobeStock_1113267945.webp", alt: "Mecanizado CNC Multieje", title: "Mecanizado CNC Multieje" },
    { src: "/images/AdobeStock_612359052.webp", alt: "Líneas de Cocina Industrial", title: "Líneas de Cocina Industrial" },
    { src: "/images/pexels-optlasers-7254467.webp", alt: "Corte y Grabado de Precisión", title: "Corte y Grabado de Precisión" },
    { src: "/images/pexels-daniel-smyth-83914874-8865187.webp", alt: "Planta de Fabricación", title: "Planta de Fabricación" },
    { src: "/images/pexels-ludodelot-18471450.webp", alt: "Control de Calidad Dimensional", title: "Control de Calidad Dimensional" },
    { src: "/images/WhatsApp-Image-2025-01-16-at-11.35.11.webp", alt: "Piezas Maquinadas Terminadas", title: "Piezas Maquinadas Terminadas" },
    { src: "/images/WhatsApp-Image-2025-01-16-at-11.36.56.webp", alt: "Herramentales Industriales", title: "Herramentales Industriales" },
    { src: "/images/WhatsApp-Image-2025-01-16-at-11.41.20.webp", alt: "Calibración y Ensamble", title: "Calibración y Ensamble" },
  ],
};
