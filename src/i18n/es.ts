import type { en } from "./en";

/** Traducción al español (neutro/LatAm). Debe reflejar exactamente la forma de `en`. */
export const es: typeof en = {
  meta: {
    title: "EigenCore — Consultoría de IA",
    description:
      "Diseñamos e implementamos sistemas de IA agéntica que transforman cómo opera tu negocio.",
  },

  nav: {
    services: "Servicios",
    work: "Trabajo",
    team: "Equipo",
    contact: "Contacto",
    contactCta: "Contáctanos",
  },

  hero: {
    badgePrefix: "Consultoría de IA",
    badgeSuffix: "EE. UU. y LatAm",
    titleLead: "IA real, hasta",
    titleAccent: "producción.",
    subtitle:
      "Desde una sola funcionalidad con LLM hasta modelos propios entrenados y alojados internamente, EigenCore diseña y construye IA que funciona en el mundo real — para startups, pymes y empresas en EE. UU. y Latinoamérica.",
    bookCall: "Agenda una llamada →",
    contactUs: "Contáctanos",
  },

  clientLogos: {
    trustedBy: "La confianza de equipos que construyen con IA",
  },

  stats: {
    headingLead: "Números de",
    headingAccent: "despliegues reales",
    items: [
      { label: "Conversaciones / mes" },
      { label: "CSAT promedio en bots de soporte" },
      { label: "Más contrataciones vía pipelines de IA" },
      { label: "Aumento en ventas en medtech" },
    ],
  },

  services: {
    eyebrow: "Qué hacemos",
    title: "De una funcionalidad rápida con LLM a modelos propios",
    subtitle:
      "La mayoría de los equipos puede conectar una API. Nosotros vamos más allá cuando lo necesitas — entrenamiento, alojamiento y operación de modelos en producción — sin complicar lo simple.",
    items: [
      {
        title: "Aplicaciones agénticas y con LLM",
        body: "Agentes de soporte, cobranza y ventas que sostienen conversaciones reales a escala — con la orquestación y los guardrails necesarios para operarlos con seguridad en producción.",
      },
      {
        title: "Machine learning y predicción",
        body: "Scoring de riesgo, pronósticos y modelos predictivos construidos sobre tus datos — que impulsan decisiones, no solo dashboards.",
      },
      {
        title: "Datos y pipelines no estructurados",
        body: "Convertimos documentos, transcripciones y eventos desordenados en datos limpios y consultables que tus sistemas y modelos realmente pueden usar.",
      },
      {
        title: "Modelos propios, a tu manera",
        body: "Cuando lo genérico no alcanza, ajustamos (fine-tune), alojamos y operamos modelos propios — en tu nube o on-premise, bajo tu control total.",
      },
    ],
  },

  integrations: {
    eyebrow: "Integraciones",
    title: "Integraciones que transforman sin interrumpir",
    subtitle:
      "Conecta EigenCore con tus herramientas, CRMs, hojas de cálculo, bases de datos y plataformas de soporte favoritas. Diseñamos flujos personalizados para tu negocio.",
    perks: [
      { label: "Automatización sin fricción" },
      { label: "Sincronización de datos en tiempo real" },
      { label: "Soluciones personalizables" },
    ],
  },

  platform: {
    eyebrow: "Plataforma",
    title: "Humanos supervisando. Y humanos en el proceso.",
    subtitle:
      "Los agentes de IA sostienen conversaciones a escala, liberando a tus especialistas para que se enfoquen solo en lo que exige criterio, acceso privilegiado o negociación avanzada.",
    aiActive: "IA activa",
    messages: [
      { text: "¿Su plataforma puede enviar mensajes a 20,000 clientes?" },
      { text: "Claro — nuestros agentes lo manejan, totalmente personalizado." },
      { text: "Eso es increíble. Me encantaría probarlo con mi equipo." },
      { text: "¡Perfecto! Agendemos una llamada rápida." },
    ],
    send: "Enviar",
  },

  useCases: {
    eyebrow: "Trabajo",
    title: "Lo que hemos entregado",
    subtitle:
      "Problemas reales, resueltos en producción — en soporte, cobranza, contratación, ventas y riesgo.",
    withPrefix: "con",
    startProject: "Inicia un proyecto →",
    tabs: [
      {
        label: "Soporte",
        headline: "Soporte siempre activo que a tus clientes realmente les gusta.",
        metrics: [
          {
            stat: "500K+ conversaciones / mes",
            body: "Agentes de soporte que manejan volumen real en todos los canales, sin sacrificar calidad.",
          },
          {
            stat: "90% de CSAT promedio",
            body: "Respuestas rápidas, precisas y con tono humano — con escalamiento cuando importa.",
          },
        ],
      },
      {
        label: "Cobranza",
        headline: "Cobra más — sin las llamadas incómodas.",
        metrics: [
          {
            stat: "Mayores tasas de recuperación",
            body: "Agentes que ajustan el tono para recordar, negociar y dar seguimiento — de forma compliant y a escala.",
          },
          {
            stat: "Contacto 24/7",
            body: "Sin colas ni ventanas perdidas — cada cuenta contactada a tiempo.",
          },
        ],
      },
      {
        label: "Reclutamiento y datos",
        headline: "Del caos en la bandeja de entrada a las contrataciones.",
        metrics: [
          {
            stat: "25% más contrataciones",
            body: "Pipelines que analizan currículums y sincronizan directo con tu ATS (Bullhorn y otros).",
          },
          {
            stat: "No estructurado → estructurado",
            body: "Documentos, correos y transcripciones convertidos en datos limpios y utilizables.",
          },
        ],
      },
      {
        label: "Ventas",
        headline: "Seguimiento más rápido, más ingresos.",
        metrics: [
          {
            stat: "30% más ventas",
            body: "Proveedores medtech que cierran más negocios con seguimiento asistido por IA.",
          },
          {
            stat: "Respuesta instantánea a leads",
            body: "Cada lead entrante atendido en segundos — a cualquier hora, en cualquier idioma.",
          },
        ],
      },
      {
        label: "Riesgo y ML",
        headline: "Decisiones respaldadas por modelos, no por corazonadas.",
        metrics: [
          {
            stat: "Scoring y riesgo a medida",
            body: "Modelos entrenados con tus datos para tasar, aprobar y marcar en tiempo real.",
          },
          {
            stat: "Pronósticos que se sostienen",
            body: "Predicciones de demanda, abandono e ingresos que tu equipo realmente puede accionar.",
          },
        ],
      },
    ],
  },

  team: {
    eyebrow: "Equipo",
    title: "Un equipo senior, no una fábrica",
    subtitle:
      "EigenCore es pequeño y senior por diseño — las personas con las que hablas son las que construyen. Experiencia profunda, línea directa y sin traspasos.",
    linkedin: "LinkedIn →",
    members: [
      {
        name: "Maximiliano Galindo",
        role: "Co-fundador · ML y modelado",
        bio: "Lidera el modelado, el fine-tuning y el ML complejo — riesgo, pronósticos y modelos propios en producción.",
      },
      {
        name: "Alejandro León",
        role: "Co-fundador · Ingeniería de IA y plataforma",
        bio: "Construye los agentes, pipelines e infraestructura que llevan los modelos de prototipo a sistemas de producción confiables.",
      },
    ],
  },

  cta: {
    title: "¿Listo para poner la IA a trabajar?",
    subtitle:
      "Mapeemos los flujos agénticos de mayor impacto para tu negocio — y llevémoslos a producción.",
    bookCall: "Agenda una llamada →",
    contactUs: "Contáctanos",
  },

  footer: {
    description:
      "IA real, hasta producción. Diseñamos, construimos y llevamos a producción sistemas de IA para startups, pymes y empresas en EE. UU. y Latinoamérica.",
    linkedinLabel: "LinkedIn",
    instagramLabel: "Instagram",
    githubLabel: "GitHub",
    rights: "Todos los derechos reservados.",
    tagline: "IA real, en producción.",
  },
};
