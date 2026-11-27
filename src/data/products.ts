export interface ChildProduct {
  slug: string;
  name: string;
  parentAttribution: string;
  category: string;
  status: string;
  headline: string;
  summary: string;
  verifiedInputPending: boolean;
  pendingItems: string[];
  accentColor: string;
}

export interface ProductCapabilityGroup {
  category: string;
  statusLabel: "Planned / Concept" | "Architecture Concept" | "Pending Verification";
  description: string;
  items: string[];
}

export interface ProductVideoSlot {
  id: string;
  title: string;
  publicVideoPath: string;
  posterImagePath: string;
  promptDirection: string;
}

export const PARENT_PRODUCT_MODEL = {
  parentName: "NEURALQORE",
  positioning:
    "NEURALQORE serves as the parent technology company engineering custom client solutions while building and operating specialized software products.",
  sharedStandards: [
    "Unified cloud-native & security-first engineering architecture",
    "Backed by NEURALQORE's full-stack AI, web, mobile, and infrastructure team",
    "Direct enterprise onboarding, training, and ongoing support",
  ],
};

export const PRODUCT_PHILOSOPHY = [
  {
    num: "01",
    id: "intelligent-experiences",
    title: "Intelligent Experiences",
    tag: "AI-FIRST INTERACTION",
    summary:
      "Designing interfaces that listen, adapt, and reduce cognitive load — moving beyond static forms toward conversational and context-aware workflows.",
  },
  {
    num: "02",
    id: "scalable-architecture",
    title: "Scalable Architecture",
    tag: "MODULAR SYSTEMS",
    summary:
      "Every NEURALQORE product is architected on modular services, clean APIs, and resilient data layers ready to grow alongside organizational demand.",
  },
  {
    num: "03",
    id: "connected-workflows",
    title: "Connected Workflows",
    tag: "UNIFIED DATA FLOW",
    summary:
      "Bridging voice interactions, clinical operations, dashboards, and back-office systems so critical information never gets trapped in silos.",
  },
  {
    num: "04",
    id: "human-centered-design",
    title: "Human-Centred Design",
    tag: "CLARITY & TRUST",
    summary:
      "Restrained visual hierarchy, clear typography, and predictable interactions tailored for everyday teams, clinicians, and end users.",
  },
  {
    num: "05",
    id: "continuous-improvement",
    title: "Continuous Improvement",
    tag: "ITERATIVE EVOLUTION",
    summary:
      "Built for ongoing telemetry, structured feedback, and practical refinement after launch under NEURALQORE's engineering lifecycle.",
  },
] as const;

export const PRODUCT_VIDEO_SLOTS: Record<"neuralqore" | "lilyAi" | "medbridge", ProductVideoSlot> = {
  neuralqore: {
    id: "neuralqore-ecosystem",
    title: "Video 1 — NEURALQORE Ecosystem",
    publicVideoPath: "/videos/neuralqore-ecosystem.mp4",
    posterImagePath: "/products/neuralqore-ecosystem-backdrop.jpg",
    promptDirection:
      "Abstract hexagonal neural-network structures in deep navy (#061322) with luminous teal and cyan (#22C7D6) particles, slow cinematic camera drift, seamless loop, no text.",
  },
  lilyAi: {
    id: "lily-ai-voice",
    title: "Video 2 — Lily AI Voice Atmosphere",
    publicVideoPath: "/videos/lily-ai-voice.mp4",
    posterImagePath: "/products/lily-ai-voice-backdrop.jpg",
    promptDirection:
      "Abstract fluid 3D voice waveform ribbon with sound-responsive cyan and teal light particles in deep midnight navy, seamless loop, no text.",
  },
  medbridge: {
    id: "medbridge-clinical",
    title: "Video 3 — MedBridge Connected Healthcare",
    publicVideoPath: "/videos/medbridge-clinical.mp4",
    posterImagePath: "/products/medbridge-clinical-backdrop.jpg",
    promptDirection:
      "Modern connected healthcare technology atmosphere with calm clinical teal data pathways and glass light geometry in deep navy, seamless loop, no text.",
  },
};

export const CHILD_PRODUCTS: ChildProduct[] = [
  {
    slug: "lily-ai",
    name: "Lily AI",
    parentAttribution: "A NEURALQORE Product",
    category: "AI Voice Assistant Product",
    status: "In Development — Verified Specifications Pending",
    headline: "MEET LILY. INTELLIGENCE THAT LISTENS.",
    summary:
      "An AI-powered voice assistant experience designed to make conversations, interactions, and everyday workflows more intuitive.",
    verifiedInputPending: true,
    pendingItems: [
      "Verified launch release date, supported platforms, and live deployment URL",
      "Confirmed production language roster and voice latency benchmarks",
      "Verified API / CRM / telephony integrations currently active in production",
      "Production screenshots or live demo credentials (if publicly available)",
    ],
    accentColor: "#22C7D6",
  },
  {
    slug: "medbridge",
    name: "MedBridge",
    parentAttribution: "Built by NEURALQORE",
    category: "Healthcare Management Platform",
    status: "In Development — Verified Specifications Pending",
    headline: "CONNECTED HEALTHCARE. BETTER EXPERIENCES.",
    summary:
      "MedBridge is a healthcare management platform designed to bring digital healthcare workflows into a more connected experience.",
    verifiedInputPending: true,
    pendingItems: [
      "Verified clinical modules active in current release vs. upcoming roadmap",
      "Confirmed relationship to NEURALQORE's Healthcare Management Platform delivery",
      "Target clinic / hospital deployment tiers and onboarding requirements",
      "Verified regulatory / compliance posture and live product screenshots",
    ],
    accentColor: "#0E849A",
  },
];

export const LILY_AI_CAPABILITY_GROUPS: ProductCapabilityGroup[] = [
  {
    category: "Voice Interaction",
    statusLabel: "Planned / Concept",
    description:
      "Natural spoken input and responsive acoustic feedback engineered for hands-free everyday interactions.",
    items: [
      "Continuous wake & listening state UI",
      "Real-time audio waveform feedback",
      "Noise-tolerant conversational turn handling",
    ],
  },
  {
    category: "Conversational AI",
    statusLabel: "Planned / Concept",
    description:
      "Context-aware multi-turn dialogue designed to guide users clearly without rigid menu trees.",
    items: [
      "Multi-turn context retention",
      "Structured intent & entity extraction",
      "Transparent human handover escalation",
    ],
  },
  {
    category: "Multilingual Experience",
    statusLabel: "Pending Verification",
    description:
      "Designed with regional and global accessibility in mind — exact production language support awaiting verification.",
    items: [
      "English & Hindi conversational concept",
      "Seamless mid-session language switching concept",
      "Locale-aware voice & transcript formatting",
    ],
  },
  {
    category: "Intelligent Assistance",
    statusLabel: "Planned / Concept",
    description:
      "Practical day-to-day task assistance for scheduling, enquiries, summaries, and guided navigation.",
    items: [
      "Instant FAQ & service guidance",
      "Structured enquiry & reminder capture",
      "Searchable conversation history concept",
    ],
  },
  {
    category: "Workflow Integration",
    statusLabel: "Architecture Concept",
    description:
      "Built on NEURALQORE's parent engineering stack to connect cleanly with websites, apps, and business CRMs.",
    items: [
      "Website & mobile embed architecture",
      "CRM lead & ticket routing hooks",
      "Modular API & event webhook layer",
    ],
  },
];

export const MEDBRIDGE_CAPABILITY_GROUPS: ProductCapabilityGroup[] = [
  {
    category: "Healthcare Overview",
    statusLabel: "Architecture Concept",
    description:
      "Unified operational command view connecting front-desk activity, schedules, and clinical queues.",
    items: [
      "Daily clinic & department overview layout",
      "Role-aware staff workspace structure",
      "Clear status visibility across care stages",
    ],
  },
  {
    category: "Patient Management",
    statusLabel: "Planned / Concept",
    description:
      "Structured patient profiles and registration workflows designed to reduce manual paperwork.",
    items: [
      "Digital patient registration & demographics",
      "Visit timeline & care coordination notes",
      "Follow-up & reminder tracking concept",
    ],
  },
  {
    category: "Appointment Management",
    statusLabel: "Planned / Concept",
    description:
      "Coordinated scheduling across doctors, departments, and patient arrival queues.",
    items: [
      "Slot booking & rescheduling calendar",
      "Queue & check-in status indicators",
      "Automated reminder workflow concept",
    ],
  },
  {
    category: "Medical Records",
    statusLabel: "Pending Verification",
    description:
      "Organised digital record storage concept — exact clinical formats and compliance certifications pending verification.",
    items: [
      "Structured consultation & visit summaries",
      "Prescription & lab document organisation concept",
      "Role-scoped access control architecture",
    ],
  },
  {
    category: "Administrative Workflows & Analytics",
    statusLabel: "Architecture Concept",
    description:
      "Streamlined operational reporting, billing handoffs, and departmental summaries.",
    items: [
      "Billing & pharmacy coordination interface concept",
      "Operational workload & visit summary views",
      "Exportable management reporting structure",
    ],
  },
];
