export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://neuralqore.com";

export const IS_DOMAIN_VERIFIED = Boolean(process.env.NEXT_PUBLIC_SITE_URL);

export const COMPANY = {
  name: "NEURALQORE",
  tagline: "Intelligence • Reimagined",
  legacyAttribution: "Formerly AISOFTECH Solutions",
  location: "Varanasi, Uttar Pradesh, India",
  brochureSubtitle:
    "Websites, apps, software and AI built for your business - by a Varanasi team you can meet in person.",
  summary:
    "Full-stack IT development company delivering websites, mobile apps, CRM/ERP software, AI automation, and digital growth solutions — from idea to production, hosting, launch, and ongoing support.",
  mission:
    "To help businesses in Varanasi meet their customers online — with websites, mobile apps, business software and AI that are affordable, easy to use and supported by a local team you can meet in person, from the first design to launch and beyond.",
  managerMessage: [
    "Today, your customers find you on Google, order from their phones and expect a quick reply on WhatsApp. NEURALQORE helps businesses in Varanasi meet those customers where they already are — with websites, mobile apps, business software and AI that are affordable, easy to use and supported by a local team you can meet in person.",
    "This is what we build: solutions that help you get found, take orders and bookings, keep your leads, billing and daily work organised in one place, and answer customers faster — even outside working hours. Every solution is handled end to end by our own team, from the first design to launch, training and ongoing maintenance.",
    "We keep the process clear: a free consultation, a fixed quote, regular updates while we build, and support after launch. No hidden charges, and no big-city agency rates.",
  ],
  commitments: [
    "Free consultation and site visit",
    "Free Google Business Profile setup with any website package",
    "3 months of free maintenance on every project",
    "Fixed quotes with no hidden charges",
  ],
  contact: {
    // Verified company input required before production launch
    email: "[NEEDS COMPANY INPUT — Official Email]",
    phone: "[NEEDS COMPANY INPUT — Phone Number]",
    whatsapp: "[NEEDS COMPANY INPUT — WhatsApp Number]",
    address: "Varanasi, Uttar Pradesh [NEEDS STREET ADDRESS]",
    domain: SITE_URL,
  },
  socials: [
    { name: "LinkedIn", href: "#", pending: true },
    { name: "X / Twitter", href: "#", pending: true },
    { name: "Instagram", href: "#", pending: true },
  ],
} as const;

export const WHY_CHOOSE_NEURALQORE = [
  {
    num: "01",
    title: "Local Team & Expert Engineers",
    tag: "Varanasi Team",
    image: "/images/why-01-team.jpg",
    desc: "Skilled developers and engineers you can meet face-to-face in Varanasi, experienced across multiple industries and modern technology stacks.",
  },
  {
    num: "02",
    title: "End-to-End Under One Roof",
    tag: "Full Lifecycle",
    image: "/images/nq-why-end-to-end.jpg",
    desc: "Design, development, hosting, Play Store/App Store launch, team training, and 3 months free maintenance — handled by one cohesive team.",
  },
  {
    num: "03",
    title: "Custom-Built & Affordable",
    tag: "Fixed Quotes",
    image: "/images/nq-why-custom.jpg",
    desc: "Every solution is built around your specific workflow with fixed quotes, milestone-based delivery, and no hidden charges or big-city agency rates.",
  },
  {
    num: "04",
    title: "Modern, AI-Ready Technology",
    tag: "Modern Stack",
    image: "/images/nq-service-ai.jpg",
    desc: "Fast, mobile-friendly, secure, and AI-ready architectures engineered with current frameworks for long-term reliability and maintainability.",
  },
] as const;

export const BUSINESS_OUTCOMES = [
  {
    num: "01",
    label: "Automate",
    body: "Intelligent systems that eliminate repetitive work, manual forms, reminders, and operational friction.",
  },
  {
    num: "02",
    label: "Connect",
    body: "Websites, mobile apps, WhatsApp chatbots, and CRMs operating as one unified system.",
  },
  {
    num: "03",
    label: "Predict",
    body: "AI and data intelligence that helps teams answer customers faster and make better decisions.",
  },
  {
    num: "04",
    label: "Scale",
    body: "Reliable software foundations designed to evolve and grow alongside your business.",
  },
] as const;

export const CORE_CAPABILITIES = [
  {
    title: "AI-Powered Applications",
    desc: "Custom ML models, predictive analytics, recommendation engines, chatbots, and intelligent automation built for production.",
    image: "/images/nq-service-ai.jpg",
    tag: "AI & ML",
    visual: "ai",
  },
  {
    title: "Scalable Architecture",
    desc: "Cloud-native systems, microservices, load balancing, and performance tuning that grow with your business.",
    image: "/products/neuralqore-ecosystem-backdrop.jpg",
    tag: "Architecture",
    visual: "architecture",
  },
  {
    title: "Custom Business Systems",
    desc: "Enterprise-grade CRM, ERP, billing, hospital, hotel, school, restaurant, and industry-specific software platforms.",
    image: "/images/nq-service-enterprise.jpg",
    tag: "Enterprise",
    visual: "business",
  },
  {
    title: "Cross-Platform Development",
    desc: "Native Android, native iOS, responsive web, and unified design systems delivered together.",
    image: "/images/nq-service-mobile.jpg",
    tag: "Mobile & Web",
    visual: "mobile",
  },
  {
    title: "Cloud & DevOps",
    desc: "Scalable cloud infrastructure, domain and hosting setup, automated CI/CD, containerization, and reliable deployment pipelines.",
    image: "/images/service-business-systems.jpg",
    tag: "Infrastructure",
    visual: "cloud",
  },
  {
    title: "Data-Driven Solutions",
    desc: "Data engineering, SQL/NoSQL databases, real-time analytics, dashboards, and reporting systems.",
    image: "/images/nq-capability-data.jpg",
    tag: "Data & Analytics",
    visual: "data",
  },
  {
    title: "Secure Engineering",
    desc: "Encryption, authentication, authorization, audit trails, and compliance-aligned development practices.",
    image: "/images/nq-capability-security.jpg",
    tag: "Security",
    visual: "security",
  },
  {
    title: "End-to-End Product Development",
    desc: "Discovery, architecture, design, development, testing, deployment, training, and ongoing support — complete lifecycle.",
    image: "/images/nq-service-web.jpg",
    tag: "Lifecycle",
    visual: "product",
  },
] as const;

export const TEAM_ROLES = [
  {
    role: "Engineering Lead",
    image: "/images/team-engineering-lead.jpg",
    tag: "ENGINEERING",
    name: "[NEEDS COMPANY INPUT]",
    note: "Verified team member profile pending.",
  },
  {
    role: "Design Director",
    image: "/images/team-design-director.jpg",
    tag: "PRODUCT DESIGN",
    name: "[NEEDS COMPANY INPUT]",
    note: "Verified team member profile pending.",
  },
  {
    role: "AI / ML Engineer",
    image: "/images/team-ai-engineer.jpg",
    tag: "AI & INTELLIGENCE",
    name: "[NEEDS COMPANY INPUT]",
    note: "Verified team member profile pending.",
  },
  {
    role: "Solutions Architect",
    image: "/images/team-solutions-architect.jpg",
    tag: "INFRASTRUCTURE",
    name: "[NEEDS COMPANY INPUT]",
    note: "Verified team member profile pending.",
  },
] as const;
