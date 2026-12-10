/**
 * Single source of truth for the service catalog. The pricing page, any future
 * quoter/PDF, or admin tooling should all read from this file — package data
 * (name, copy, features, USD prices) must never be duplicated elsewhere.
 */
export interface ServicePackage {
  id: string;
  slug: string;
  /** Ops-facing only, never rendered publicly. */
  internalName: string;
  publicName: { es: string; en: string };
  description: { es: string; en: string };
  features: { es: string[]; en: string[] };
  setupUSD: number;
  monthlyUSD: number;
  recommended: boolean;
  visible: boolean;
}

export const PACKAGES: ServicePackage[] = [
  {
    id: "starter",
    slug: "starter",
    internalName: "Starter",
    publicName: { es: "Starter — Presencia Digital", en: "Starter — Digital Presence" },
    description: {
      es: "Presencia web y contenido para una red social",
      en: "Web presence and content for one social network",
    },
    features: {
      es: ["Landing profesional", "Hosting incluido", "WhatsApp", "Formulario de contacto", "SEO y AEO iniciales: títulos, descripciones y preguntas frecuentes", "15 publicaciones al mes en una red, con calendario mensual", "4 reels adicionales al mes", "Actualizaciones básicas"],
      en: ["Professional landing page", "Hosting included", "WhatsApp / contact form", "Initial SEO and AEO: titles, descriptions, and FAQs", "15 posts per month on one network, with a monthly calendar", "4 additional reels per month", "Basic updates"],
    },
    setupUSD: 199,
    monthlyUSD: 197,
    recommended: false,
    visible: true,
  },
  {
    id: "growth",
    slug: "growth",
    internalName: "Growth",
    publicName: { es: "Growth — Captación de Clientes", en: "Growth — Client Acquisition" },
    description: {
      es: "SEO local, Perfil de Negocio de Google y contenido para dos redes",
      en: "Local SEO, Google Business Profile, and content for two social networks",
    },
    features: {
      es: ["Landing, hosting y contacto de Starter", "Perfil de Negocio de Google y SEO local", "Blog con SEO y AEO", "Optimización de conversiones", "Calendario mensual y 30 publicaciones: 15 por red, con adaptación entre canales", "8 reels adicionales al mes en total"],
      en: ["Starter landing page, hosting, and contact options", "Google Business Profile and local SEO", "Blog with SEO and AEO", "Conversion optimization", "Monthly calendar and 30 posts: 15 per network, with content adapted across channels", "8 additional reels per month in total"],
    },
    setupUSD: 299,
    monthlyUSD: 297,
    recommended: true,
    visible: true,
  },
  {
    id: "automation",
    slug: "automation",
    internalName: "Automation",
    publicName: { es: "Automation — Negocio Automatizado", en: "Automation — Automated Business" },
    description: {
      es: "CRM y seguimiento automatizado de prospectos",
      en: "CRM and automated lead follow-up",
    },
    features: {
      es: ["Todo Growth, incluido su alcance mensual de contenido", "CRM básico", "Seguimiento de prospectos", "Automatización WhatsApp", "Reportes mensuales", "Embudo de conversión"],
      en: ["Everything in Growth, including its monthly content allowance", "Basic CRM", "Lead follow-up", "WhatsApp automation", "Monthly reports", "Conversion funnel"],
    },
    setupUSD: 399,
    monthlyUSD: 497,
    recommended: false,
    visible: true,
  },
  {
    id: "ai-business",
    slug: "ai-business",
    internalName: "AI Business",
    publicName: { es: "AI Business — Empresa Inteligente", en: "AI Business — Smart Company" },
    description: {
      es: "Agentes de IA, automatización avanzada y soporte prioritario",
      en: "AI agents, advanced automation, and priority support",
    },
    features: {
      es: ["Todo Automation, incluido el alcance mensual de Growth", "Panel de seguimiento", "Agentes de IA definidos en el diagnóstico", "Automatización avanzada", "Procesos internos", "Recomendado después del diagnóstico"],
      en: ["Everything in Automation, including the Growth monthly content allowance", "AI agents scoped during the assessment", "Advanced automation", "Dashboard", "Internal workflows", "Custom business system"],
    },
    setupUSD: 499,
    monthlyUSD: 997,
    recommended: false,
    visible: true,
  },
  {
    id: "ecommerce",
    slug: "ecommerce",
    internalName: "Ecommerce",
    publicName: { es: "Ecommerce — Tienda Online Administrada", en: "Ecommerce — Managed Online Store" },
    description: {
      es: "Tienda en línea + hosting + checkout WhatsApp (NO incluye tienda nativa en FB/IG/WhatsApp Shop)",
      en: "Managed online store + hosting + WhatsApp checkout (does not include a native FB/IG/WhatsApp Shop storefront)",
    },
    features: {
      es: ["Tienda en línea", "Hosting incluido", "Checkout por WhatsApp", "Catálogo de productos", "Gestión de pedidos", "SEO", "Autopublicador en redes sociales", "No incluye tienda nativa en Facebook/Instagram/WhatsApp Shop"],
      en: ["Online store", "Hosting included", "WhatsApp checkout", "Product catalog", "Order management", "SEO", "Social media autopublisher", "Does not include native FB/IG/WhatsApp Shop storefront"],
    },
    setupUSD: 199,
    monthlyUSD: 99,
    recommended: false,
    visible: true,
  },
];
