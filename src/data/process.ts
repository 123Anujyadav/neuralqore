export const CLIENT_SIX_STEPS = [
  { num: "01", title: "Free Consultation", desc: "Free initial consultation and on-site visit in Varanasi to understand your goals." },
  { num: "02", title: "Proposal and Quote", desc: "Clear scope, realistic timeline, and a fixed quote with no hidden charges." },
  { num: "03", title: "Design", desc: "Design you review and approve before engineering begins." },
  { num: "04", title: "Development", desc: "Milestone-based custom build with regular updates and live demos." },
  { num: "05", title: "Launch", desc: "Domain, hosting, Play Store / App Store publishing, and hands-on team training." },
  { num: "06", title: "Support", desc: "Ongoing local maintenance — including 3 months free maintenance on every project." },
] as const;

export const ENGINEERING_SEVEN_STAGES = [
  {
    num: "01",
    title: "Discovery",
    tag: "Discovery & Consultation",
    image: "/images/nq-outcomes-editorial.jpg",
    desc: "Align on problems, data reality, and success metrics. Opportunity brief, KPI model, phased roadmap, effort/cost ranges.",
  },
  {
    num: "02",
    title: "Architecture",
    tag: "Architecture & Stack",
    image: "/products/neuralqore-ecosystem-backdrop.jpg",
    desc: "Design the right technology stack and system architecture. Planning, data modeling, and integration mapping for scalability.",
  },
  {
    num: "03",
    title: "Design",
    tag: "Interface Design",
    image: "/images/nq-service-marketing.jpg",
    desc: "Creating intuitive, user-friendly interfaces with modern UI/UX practices tailored to your users and business goals.",
  },
  {
    num: "04",
    title: "Development",
    tag: "Milestone Build",
    image: "/images/nq-service-web.jpg",
    desc: "Agile, milestone-based development with regular updates. Clean code, version control, and continuous integration.",
  },
  {
    num: "05",
    title: "Testing",
    tag: "Quality Assurance",
    image: "/images/nq-service-mobile.jpg",
    desc: "Rigorous testing for performance, security, and reliability. Automated QA, manual testing, and user acceptance validation.",
  },
  {
    num: "06",
    title: "Deployment",
    tag: "Production Launch",
    image: "/images/service-business-systems.jpg",
    desc: "Smooth launch to production and app stores. Monitoring, logging, and rollback strategies built in from the start.",
  },
  {
    num: "07",
    title: "Support & Scale",
    tag: "Training & Care",
    image: "/images/nq-about-architecture.jpg",
    desc: "Ongoing support, updates, and scaling assistance. Performance tuning, feature expansion, and long-term maintenance.",
  },
] as const;

export interface DetailedProcessStage {
  num: string;
  id: string;
  title: string;
  shortTitle: string;
  tag: string;
  image: string;
  purpose: string;
  activities: string[];
  deliverables: string[];
  clientInvolvement: string;
}

export const DETAILED_PROCESS_STAGES: DetailedProcessStage[] = [
  {
    num: "01",
    id: "discovery-consultation",
    title: "Discovery & Consultation",
    shortTitle: "Discovery",
    tag: "Discovery & Consultation",
    image: "/images/nq-outcomes-editorial.jpg",
    purpose:
      "Understand how your business actually operates today, identify operational bottlenecks, and align on practical digital goals before writing any code.",
    activities: [
      "Free initial consultation and optional on-site visit in Varanasi",
      "Mapping existing manual workflows, registers, spreadsheets, or legacy tools",
      "Clarifying target users, devices, languages (including Hindi/English needs), and channels",
    ],
    deliverables: [
      "Clear problem & opportunity brief",
      "Recommended solution category (Website, App, CRM/ERP, AI, or Marketing)",
    ],
    clientInvolvement:
      "Share your business goals, existing workflows, and team pain points in a focused discovery session.",
  },
  {
    num: "02",
    id: "requirements-planning",
    title: "Requirements & Planning",
    shortTitle: "Planning",
    tag: "Requirements & Planning",
    image: "/images/nq-service-enterprise.jpg",
    purpose:
      "Translate discovery insights into an unambiguous project scope, milestone plan, and transparent fixed quote with zero hidden charges.",
    activities: [
      "Defining feature scope across customer-facing, operations, and admin layers",
      "Structuring milestone sequence and realistic effort estimates",
      "Identifying integrations across website, mobile app, WhatsApp, or CRM",
    ],
    deliverables: [
      "Written scope specification & milestone roadmap",
      "Fixed-price proposal and project timeline",
    ],
    clientInvolvement:
      "Review and confirm the feature priorities, scope boundaries, and milestone schedule.",
  },
  {
    num: "03",
    id: "architecture-design",
    title: "Architecture & Design",
    shortTitle: "Design",
    tag: "Architecture & Design",
    image: "/images/nq-process-architecture.jpg",
    purpose:
      "Select the right technology stack, model clean data structures, and design intuitive interfaces that you review and approve before engineering begins.",
    activities: [
      "System architecture, database schema, and API integration planning",
      "Responsive UI/UX layout design tailored to mobile and desktop users",
      "Interactive prototype or visual walkthrough for stakeholder sign-off",
    ],
    deliverables: [
      "System & data architecture blueprint",
      "Approved UI/UX design screens prior to development",
    ],
    clientInvolvement:
      "Review the visual design and user flows and provide feedback until approved for build.",
  },
  {
    num: "04",
    id: "development-engineering",
    title: "Development & Engineering",
    shortTitle: "Engineering",
    tag: "Development & Engineering",
    image: "/images/nq-service-web.jpg",
    purpose:
      "Build clean, maintainable, modular software in agile milestones with regular updates and working demos.",
    activities: [
      "Frontend, backend, database, mobile, and AI/automation implementation",
      "Version-controlled engineering with modular, readable codebases",
      "Milestone check-ins and live progress demonstrations",
    ],
    deliverables: [
      "Staging builds at completed milestones",
      "Integrated website, app, CRM, or automation modules",
    ],
    clientInvolvement:
      "Attend periodic milestone demos to verify real workflows match your expectations.",
  },
  {
    num: "05",
    id: "testing-qa",
    title: "Testing & Quality Assurance",
    shortTitle: "Testing & QA",
    tag: "Testing & Quality Assurance",
    image: "/images/nq-service-mobile.jpg",
    purpose:
      "Validate reliability, security hygiene, mobile responsiveness, and real-world usability prior to production launch.",
    activities: [
      "Cross-device responsive testing across phones, tablets, and desktops",
      "Form, payment, role-permission, and edge-case validation",
      "Performance checks and user acceptance walkthroughs",
    ],
    deliverables: [
      "QA verification checklist & resolved issue log",
      "Pre-launch staging sign-off",
    ],
    clientInvolvement:
      "Participate in user acceptance testing to confirm daily business scenarios work smoothly.",
  },
  {
    num: "06",
    id: "deployment-launch",
    title: "Deployment & Launch",
    shortTitle: "Launch",
    tag: "Deployment & Launch",
    image: "/images/service-business-systems.jpg",
    purpose:
      "Take your website, software, or mobile application live cleanly — handling domain, hosting, and store publishing under one roof.",
    activities: [
      "Domain configuration, SSL, and production hosting setup",
      "Google Play Store and Apple App Store publishing support where applicable",
      "Google Business Profile setup alongside website launches",
    ],
    deliverables: [
      "Live production website, web system, or published mobile app",
      "Configured admin access and environment credentials",
    ],
    clientInvolvement:
      "Confirm final go-live readiness and verify live customer-facing flows.",
  },
  {
    num: "07",
    id: "training-ongoing-support",
    title: "Training & Ongoing Support",
    shortTitle: "Support",
    tag: "Training & Ongoing Support",
    image: "/images/nq-process-support.jpg",
    purpose:
      "Ensure your team can operate the system confidently from day one, backed by ongoing local maintenance and technical care.",
    activities: [
      "Hands-on launch training for your team on admin panels, CRMs, or AI handovers",
      "Post-launch monitoring, bug fixes, and maintenance updates",
      "Iterative feature expansion as your business grows",
    ],
    deliverables: [
      "Team onboarding walkthroughs",
      "3 months of free maintenance included on every project",
    ],
    clientInvolvement:
      "Bring staff to the launch training session and reach out whenever updates or help are needed.",
  },
];

export const COLLABORATION_PRACTICES = [
  {
    title: "Direct Local & Remote Communication",
    desc: "Speak directly with the team building your product — with in-person meetings available in Varanasi alongside digital updates.",
  },
  {
    title: "Design Approval Before Build",
    desc: "Engineering starts only after you review and approve the visual direction and user flow, preventing costly late surprises.",
  },
  {
    title: "Milestone Demos & Feedback Loops",
    desc: "Regular progress check-ins let you test working screens early and refine details step by step.",
  },
  {
    title: "Launch Training & Post-Launch Care",
    desc: "Every delivery includes hands-on staff training so your team feels comfortable using the system every day.",
  },
] as const;

export const QUALITY_PRINCIPLES = [
  {
    num: "01",
    title: "Security-Conscious Engineering",
    desc: "Clean authentication boundaries, role-scoped permissions, and careful input validation designed into system architecture from the start.",
  },
  {
    num: "02",
    title: "Maintainable Architecture",
    desc: "Modular TypeScript, Python, and cloud-ready structures written cleanly so features can evolve without brittle rewrites.",
  },
  {
    num: "03",
    title: "Responsive Experiences",
    desc: "Mobile-first interfaces tested across Android phones, iPhones, tablets, and wide desktop displays.",
  },
  {
    num: "04",
    title: "Testing & Validation",
    desc: "Structured functional, responsive, and acceptance checks before every release goes to production.",
  },
  {
    num: "05",
    title: "Transparent Project Communication",
    desc: "Clear scope, fixed quotes, honest status reporting, and zero hidden charges at every stage.",
  },
] as const;

export const TYPICAL_TIMELINES = [
  { category: "Websites", duration: "1–3 weeks" },
  { category: "CRM & Business Software", duration: "3–6 weeks" },
  { category: "Mobile Apps", duration: "4–12 weeks" },
] as const;
