export interface CaseStudy {
  slug: string;
  title: string;
  industry: string;
  image: string;
  desc: string;
  services: string[];
  tech: string[];
}

export type PortfolioStatus =
  | "Internal Product — In Development"
  | "Solution Architecture Overview"
  | "Concept / Prototype";

export interface PortfolioWorkItem {
  slug: string;
  title: string;
  category: "Internal Products" | "Healthcare" | "Hospitality" | "Food & Delivery" | "Gaming & Fantasy Sports";
  status: PortfolioStatus;
  shortDesc: string;
  image: string;
  imageAlt: string;
  verifiedTech: string[];
  servicesScope: string[];
  detailsHref?: string;
  contactHref: string;
  storytelling: {
    problem: string;
    proposedSolution: string;
    engineeringApproach: string;
    currentStatusNote: string;
  };
}

// Preserved export used on Homepage FeaturedWork section
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "healthcare-management-platform",
    title: "Healthcare Management Platform",
    industry: "Healthcare",
    image: "/images/nq-industry-healthcare.jpg",
    desc: "End-to-end hospital management system with patient records, billing, pharmacy, and staff management. Built with data security and compliance at its core.",
    services: ["Custom Software", "Web Development", "AI & ML"],
    tech: ["Python", "React", "MongoDB", "Cloud"],
  },
  {
    slug: "hospitality-operations-suite",
    title: "Hospitality Operations Suite",
    industry: "Hospitality",
    image: "/images/nq-industry-hospitality.jpg",
    desc: "Complete hotel operations platform covering bookings, room management, billing, housekeeping, and guest experience — built for hotels and resorts of any size.",
    services: ["Custom Software", "Mobile Development", "Business Systems"],
    tech: ["Node.js", "React Native", "SQL", "AWS"],
  },
  {
    slug: "food-delivery-ecosystem",
    title: "Food Delivery Ecosystem",
    industry: "Food & Delivery",
    image: "/images/project-food-delivery.jpg",
    desc: "Customer and delivery partner apps with restaurant dashboards, real-time tracking, and secure payment integration — a complete delivery ecosystem.",
    services: ["Web Development", "Mobile Development", "Custom Software"],
    tech: ["Java", "React", "MongoDB", "Cloud"],
  },
  {
    slug: "fantasy-sports-platform",
    title: "Fantasy Sports Platform",
    industry: "Gaming & Fantasy Sports",
    image: "/images/nq-project-fantasy-sports.jpg",
    desc: "Real-time fantasy gaming application with secure payments, user management, and scalable backend infrastructure engineered for high concurrency.",
    services: ["Custom Software", "Mobile Development", "AI & ML"],
    tech: ["Python", "Node.js", "SQL/NoSQL", "Cloud"],
  },
];

// Honest, clearly categorized portfolio & product items for /work
export const WORK_PORTFOLIO_ITEMS: PortfolioWorkItem[] = [
  {
    slug: "lily-ai",
    title: "Lily AI",
    category: "Internal Products",
    status: "Internal Product — In Development",
    shortDesc:
      "An AI-powered voice assistant experience by parent company NEURALQORE designed to make conversations, interactions, and everyday workflows more intuitive.",
    image: "/products/lily-ai-voice-backdrop.jpg",
    imageAlt: "Lily AI voice waveform visual backdrop",
    verifiedTech: ["Next.js", "TypeScript", "AI / Voice UI Concept"],
    servicesScope: ["AI & Automation", "Product Engineering"],
    detailsHref: "/products/lily-ai",
    contactHref: "/contact?product=lily-ai",
    storytelling: {
      problem:
        "Routine customer interactions and daily enquiries often rely on rigid forms or manual queues rather than intuitive spoken dialogue.",
      proposedSolution:
        "A conversational voice assistant interface pairing real-time acoustic feedback with structured workflow handoffs.",
      engineeringApproach:
        "Architected inside the NEURALQORE ecosystem with modular UI, multilingual interaction concepts, and CRM integration hooks.",
      currentStatusNote:
        "Internal child product in development — verified production benchmarks and live backend specifications pending confirmation.",
    },
  },
  {
    slug: "medbridge",
    title: "MedBridge",
    category: "Internal Products",
    status: "Internal Product — In Development",
    shortDesc:
      "A healthcare management platform by parent company NEURALQORE designed to bring digital healthcare workflows into a more connected experience.",
    image: "/products/medbridge-clinical-backdrop.jpg",
    imageAlt: "MedBridge connected healthcare platform backdrop",
    verifiedTech: ["Next.js", "TypeScript", "Workflow Architecture"],
    servicesScope: ["Healthcare Software", "Product Engineering"],
    detailsHref: "/products/medbridge",
    contactHref: "/contact?product=medbridge",
    storytelling: {
      problem:
        "Clinics and healthcare teams often manage patient intake, appointments, records, and administrative summaries across disconnected tools.",
      proposedSolution:
        "A connected healthcare management interface unifying patient flow, scheduling, records organisation, and reporting views.",
      engineeringApproach:
        "Designed on NEURALQORE's modular software architecture with role-aware workflows and clean clinical UI clarity.",
      currentStatusNote:
        "Internal child product in development — verified active modules and clinical deployment details pending confirmation.",
    },
  },
  {
    slug: "healthcare-management-platform",
    title: "Healthcare Management Platform",
    category: "Healthcare",
    status: "Solution Architecture Overview",
    shortDesc:
      "End-to-end hospital management system blueprint covering patient records, billing, pharmacy, and staff management.",
    image: "/images/nq-industry-healthcare.jpg",
    imageAlt: "Clean modern medical centre lobby architecture for connected healthcare management",
    verifiedTech: ["Python", "React", "MongoDB", "Cloud"],
    servicesScope: ["Custom Software", "Web Development", "AI & ML"],
    contactHref: "/contact?service=crm-business-software",
    storytelling: {
      problem:
        "Hospitals and multi-department clinics struggle when patient records, pharmacy stock, billing counters, and staff schedules operate in silos.",
      proposedSolution:
        "A unified hospital management platform integrating patient records, billing, pharmacy, and staff coordination in one system.",
      engineeringApproach:
        "Modular full-stack web architecture built with Python backend services, React UI, MongoDB data layer, and cloud deployment.",
      currentStatusNote:
        "Solution overview carried forward from AISOFTECH Solutions portfolio; specific client deployment metrics are omitted unless verified.",
    },
  },
  {
    slug: "hospitality-operations-suite",
    title: "Hospitality Operations Suite",
    category: "Hospitality",
    status: "Solution Architecture Overview",
    shortDesc:
      "Complete hotel operations platform covering bookings, room management, billing, housekeeping, and guest experience.",
    image: "/images/nq-industry-hospitality.jpg",
    imageAlt: "Luxury boutique hotel lobby suite representing modern hospitality operations",
    verifiedTech: ["Node.js", "React Native", "SQL", "AWS"],
    servicesScope: ["Custom Software", "Mobile Development", "Business Systems"],
    contactHref: "/contact?service=crm-business-software",
    storytelling: {
      problem:
        "Hotels and resorts lose visibility when front-desk bookings, housekeeping status, and guest billing live across separate registers.",
      proposedSolution:
        "An integrated hospitality suite connecting room inventory, bookings, housekeeping coordination, billing, and mobile guest touchpoints.",
      engineeringApproach:
        "Node.js APIs backed by relational SQL storage and React Native mobile capabilities hosted on AWS.",
      currentStatusNote:
        "Solution overview carried forward from AISOFTECH Solutions portfolio; client identities and financial metrics are omitted.",
    },
  },
  {
    slug: "food-delivery-ecosystem",
    title: "Food Delivery Ecosystem",
    category: "Food & Delivery",
    status: "Solution Architecture Overview",
    shortDesc:
      "Customer and delivery partner apps with restaurant dashboards, real-time tracking, and integrated payments.",
    image: "/images/project-food-delivery.jpg",
    imageAlt: "Food delivery ecosystem mobile and web dashboards",
    verifiedTech: ["Java", "React", "MongoDB", "Cloud"],
    servicesScope: ["Web Development", "Mobile Development", "Custom Software"],
    contactHref: "/contact?service=mobile-app-development",
    storytelling: {
      problem:
        "Food businesses need synchronized coordination between customer ordering, kitchen prep dashboards, and doorstep delivery riders.",
      proposedSolution:
        "A multi-surface delivery platform linking customer mobile/web ordering, restaurant control panels, live tracking, and payment checkout.",
      engineeringApproach:
        "Java backend services, React web dashboards, MongoDB document storage, and cloud infrastructure.",
      currentStatusNote:
        "Solution overview carried forward from AISOFTECH Solutions portfolio; specific deployment volumes are not claimed.",
    },
  },
  {
    slug: "fantasy-sports-platform",
    title: "Fantasy Sports Platform",
    category: "Gaming & Fantasy Sports",
    status: "Solution Architecture Overview",
    shortDesc:
      "Real-time fantasy gaming application with secure payments, user management, and high-concurrency backend architecture.",
    image: "/images/nq-project-fantasy-sports.jpg",
    imageAlt: "Fan filming a live floodlit football match on a smartphone, representing real-time fantasy sports",
    verifiedTech: ["Python", "Node.js", "SQL/NoSQL", "Cloud"],
    servicesScope: ["Custom Software", "Mobile Development", "AI & ML"],
    contactHref: "/contact?service=mobile-app-development",
    storytelling: {
      problem:
        "Real-time interactive platforms experience sharp concurrency spikes during live events and require dependable transaction handling.",
      proposedSolution:
        "A scalable application combining real-time user workflows, payment integration, and structured account administration.",
      engineeringApproach:
        "Python and Node.js services paired with hybrid SQL/NoSQL data layers and cloud scaling.",
      currentStatusNote:
        "Solution overview carried forward from AISOFTECH Solutions portfolio; concurrency benchmarks are omitted unless verified.",
    },
  },
];
