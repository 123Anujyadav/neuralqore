export interface ServicePackage {
  name: string;
  audience: string;
  features: string[];
  highlighted?: boolean;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceUseCase {
  sector: string;
  scenario: string;
  solution: string;
}

export interface ServiceDetail {
  slug: string;
  contactKey: string;
  num: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  problemStatement: string;
  valueProposition: string;
  timeline: string;
  accentColor: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
  problemsAddressed: string[];
  packages: ServicePackage[];
  useCases: ServiceUseCase[];
  addOns?: string[];
  serviceLifecycle: { title: string; desc: string }[];
  whyNeuralqore: string[];
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
}

export const OFFERING_PILLARS = [
  {
    title: "Software",
    desc: "Tailored to how your business actually works — websites, mobile apps, CRM and ERP systems, school, hospital and hotel management systems, billing and inventory software, and AI chatbots and assistants.",
  },
  {
    title: "Services",
    desc: "Free consultation and site visit, design approved before we build, custom development, integration with your existing website or CRM, launch, and hands-on training for your team.",
  },
  {
    title: "Hosting & Support",
    desc: "Domain and hosting setup, Play Store and App Store publishing, ongoing website and app maintenance, and a local team you can call or meet when you need help.",
  },
] as const;

export const CLIENT_VALUE_LAYERS = [
  {
    layer: "Customer-Facing",
    subtitle: "How customers find, contact and buy from you",
    items: ["Website", "Mobile App", "Google Business Profile", "Social Media", "WhatsApp Chatbot"],
  },
  {
    layer: "Daily Operations",
    subtitle: "The core work of selling, delivering and serving",
    items: ["Orders and Bookings", "Payments (UPI & Cards)", "Customer Support", "Process Automation"],
  },
  {
    layer: "Administration",
    subtitle: "The back-office work that keeps you organised",
    items: ["CRM and Leads", "Billing", "Inventory", "Staff and Reports", "Management Systems"],
  },
] as const;

export const SERVICES_HUB_DIFFERENTIATORS = [
  {
    num: "01",
    title: "Local Varanasi Team You Can Meet",
    desc: "Face-to-face consultations, on-site workflow visits, and direct accountability with the engineers building your system.",
  },
  {
    num: "02",
    title: "Fixed Quotes & Milestone Clarity",
    desc: "Clear scope, realistic delivery timelines, and fixed quotes agreed upfront — with no hidden charges or big-city agency rates.",
  },
  {
    num: "03",
    title: "Design Approval Before Build",
    desc: "You review and approve the visual design before engineering begins, followed by regular progress updates and demos.",
  },
  {
    num: "04",
    title: "One Connected Ecosystem",
    desc: "Your website, mobile app, WhatsApp chatbot, and CRM connect cleanly so enquiries, orders, and follow-ups flow into one place.",
  },
] as const;

export const SERVICES_HUB_FAQS: ServiceFAQ[] = [
  {
    question: "How do I know which service or package fits my business?",
    answer:
      "Start with a free consultation (and optional on-site visit in Varanasi). Tell us what you sell or run — a shop, hotel, clinic, school, or growing team — and we recommend only what fits your goals and workflow.",
  },
  {
    question: "How does NEURALQORE handle pricing and project timelines?",
    answer:
      "After understanding your requirements, we provide a clear scope, realistic timeline (typically 1–3 weeks for websites, 3–6 weeks for CRM/software, and 4–12 weeks for mobile apps), and a fixed quote with no hidden charges.",
  },
  {
    question: "Do you provide hosting, domain setup, and post-launch support?",
    answer:
      "Yes. Domain and hosting setup, Play Store / App Store publishing support, team training at launch, and 3 months of free maintenance on every project are handled under one roof.",
  },
  {
    question: "Can my website, mobile app, chatbot, and CRM work together?",
    answer:
      "Yes. Every NEURALQORE solution is designed to connect — so website forms, WhatsApp chatbot conversations, and mobile app orders flow directly into your CRM and operational reports.",
  },
];

export const SERVICES: ServiceDetail[] = [
  {
    slug: "website-development",
    contactKey: "website-development",
    num: "01",
    title: "Website Development",
    shortTitle: "Websites",
    seoTitle: "Website Development Services — Business, E-Commerce & Portals",
    seoDescription:
      "Fast, mobile-friendly business websites, e-commerce stores with UPI/card payments, custom web portals, WhatsApp & Google Maps integration, and basic SEO in 1–3 weeks.",
    tagline: "Business websites, e-commerce stores, and custom web portals built for mobile and search.",
    problemStatement:
      "Most customers meet a business online first — on Google, on Maps, or through a link shared on WhatsApp. If your website is slow, hard to use on a phone, or missing altogether, those customers go to a competitor instead.",
    valueProposition:
      "NEURALQORE builds fast, mobile-friendly websites that make your business easy to find, easy to contact, and easy to buy from — featuring clear pages, a WhatsApp button, Google Maps, basic SEO, domain and hosting setup, and an optional Hindi / English bilingual experience.",
    timeline: "1–3 weeks",
    accentColor: "#15437E",
    image: "/images/nq-service-web.jpg",
    imageAlt: "Modern responsive website and web portal studio workstation",
    capabilities: [
      "Business website development",
      "E-commerce development (UPI & cards)",
      "Custom web portals & user logins",
      "Responsive website design",
      "WhatsApp button integration",
      "Google Maps integration",
      "Basic SEO & Google Business Profile",
      "Domain and hosting setup",
      "Website redesign & bilingual option",
    ],
    problemsAddressed: [
      "Outdated or non-responsive websites that break on customer smartphones.",
      "Businesses invisible on Google Search and Google Maps when local buyers search.",
      "Lost enquiries because customers cannot quickly message on WhatsApp or find directions.",
      "Manual order-taking that lacks a structured product catalogue or UPI/card checkout.",
    ],
    packages: [
      {
        name: "Basic Website",
        audience: "Shops, Freelancers, Small Offices",
        features: [
          "Up to 5 responsive pages",
          "Mobile-friendly design",
          "Contact form and WhatsApp button",
          "Google Maps integration",
        ],
      },
      {
        name: "Business Website",
        audience: "Growing Businesses, Hotels, Clinics, Schools",
        highlighted: true,
        features: [
          "Up to 12 pages with custom design",
          "Basic SEO setup",
          "Blog or media gallery",
          "Admin panel for easy content updates",
        ],
      },
      {
        name: "E-commerce Website",
        audience: "Retailers, Banarasi Saree & Handicraft Sellers",
        features: [
          "Product catalogue and shopping cart",
          "Payment gateway (UPI / cards)",
          "Order management dashboard",
        ],
      },
      {
        name: "Custom Web Portal",
        audience: "Booking Systems, Directories, Dashboards",
        features: [
          "Custom business workflows & features",
          "User logins & role-based access",
          "Database-backed web architecture",
        ],
      },
    ],
    useCases: [
      {
        sector: "Banarasi Saree & Handicraft Sellers",
        scenario: "Showcase collections globally and locally without marketplace commissions.",
        solution: "E-commerce storefront with high-clarity catalogue, UPI/card checkout, and WhatsApp enquiry buttons.",
      },
      {
        sector: "Clinics, Hotels & Schools",
        scenario: "Parents, patients, and guests need clear information, directions, and enquiry forms.",
        solution: "Up to 12-page Business Website with Google Maps, admin panel, and free Google Business Profile setup.",
      },
      {
        sector: "Booking & Directory Businesses",
        scenario: "Customers and staff need private accounts, dashboards, or portal workflows.",
        solution: "Database-backed Custom Web Portal with secure user authentication and API integrations.",
      },
    ],
    addOns: ["Hindi / English bilingual site", "Domain + hosting (1 year)", "Website redesign"],
    serviceLifecycle: [
      { title: "Design and Development", desc: "You approve the design before we build, with regular updates and demos during development." },
      { title: "Domain, Hosting & Launch", desc: "We handle domain registration, hosting setup, and taking the site live." },
      { title: "Team Training", desc: "At launch, we train your team to use the admin panel and update pages effortlessly." },
      { title: "Maintenance and Support", desc: "Ongoing maintenance from our local team — including 3 months of free maintenance on every project." },
    ],
    whyNeuralqore: [
      "Deal with a local Varanasi team you can meet in person — not a distant agency.",
      "Fixed quotes with no hidden charges.",
      "Free Google Business Profile setup included with every website package.",
      "Free consultation, site visit, and 3 months of free maintenance.",
    ],
    relatedSlugs: ["digital-marketing-support", "ai-automation", "crm-erp-business-software"],
    faqs: [
      {
        question: "How long does it take to launch a NEURALQORE website?",
        answer: "A typical Basic or Business website takes 1–3 weeks from design approval to live launch, depending on page count and custom portal features.",
      },
      {
        question: "Can you redesign my existing slow or outdated website?",
        answer: "Yes. Website redesign is available as a dedicated upgrade — we modernise the layout, mobile responsiveness, speed, WhatsApp/Maps integration, and SEO structure.",
      },
      {
        question: "Do you offer Hindi and English bilingual websites?",
        answer: "Yes. We offer a Hindi / English bilingual add-on so both local and wider customers can browse comfortably in their preferred language.",
      },
      {
        question: "Are domain and hosting included?",
        answer: "We handle domain and hosting setup for you (available with 1-year domain + hosting packages) so you do not have to manage technical DNS or server configuration.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    contactKey: "mobile-app-development",
    num: "02",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    seoTitle: "Mobile App Development — Android, iOS & Delivery Platforms",
    seoDescription:
      "Android and iOS mobile app development with customer logins, orders & bookings, push notifications, payments, admin dashboards, live delivery tracking, and store publishing in 4–12 weeks.",
    tagline: "Native Android & iOS applications engineered for orders, bookings, notifications, and repeat business.",
    problemStatement:
      "Your regular customers already carry your shop, clinic, or service in their pocket — their phone. An app puts your business one tap away, so orders, bookings, and payments come straight to you, with no middleman in between.",
    valueProposition:
      "A NEURALQORE app is built for repeat business: push notifications bring customers back, and orders and bookings arrive directly with you — paired seamlessly with your website or CRM so enquiries, orders, and follow-ups stay in one place.",
    timeline: "4–12 weeks",
    accentColor: "#5B28C4",
    image: "/images/nq-service-mobile.jpg",
    imageAlt: "Sleek titanium smartphone showcasing mobile application design on dark stone",
    capabilities: [
      "Android application development (Kotlin/Java)",
      "iOS application development (Swift)",
      "Cross-platform mobile frameworks",
      "Customer authentication & user logins",
      "Orders and bookings workflows",
      "Push notifications",
      "Payment gateway integration",
      "Admin dashboards & management",
      "Delivery partner & live tracking",
      "Play Store & App Store publishing support",
    ],
    problemsAddressed: [
      "Dependence on third-party aggregator apps that take high commissions and own your customer relationship.",
      "Orders and appointment bookings scattered across phone calls and manual messages.",
      "Lack of direct re-engagement tools like push notifications for repeat customers.",
      "Complex store approval processes on Google Play Store and Apple App Store.",
    ],
    packages: [
      {
        name: "Basic App",
        audience: "Android",
        features: [
          "Informational or product catalogue app",
          "Clean mobile-native navigation",
          "Play Store publishing support",
        ],
      },
      {
        name: "Business App",
        audience: "Android + iOS",
        highlighted: true,
        features: [
          "Customer authentication & logins",
          "Direct orders and bookings",
          "Push notifications for repeat engagement",
          "Admin dashboard and payment integration",
        ],
      },
      {
        name: "Advanced App",
        audience: "Android + iOS",
        features: [
          "Delivery partner companion workflows",
          "Multi-vendor marketplace capabilities",
          "Real-time live order tracking",
          "Full admin & settlement controls",
        ],
      },
    ],
    useCases: [
      {
        sector: "Restaurants & Food Delivery",
        scenario: "Take direct orders without middlemen and coordinate delivery riders.",
        solution: "Customer + delivery partner apps with live tracking, restaurant dashboards, and integrated payments.",
      },
      {
        sector: "Clinics, Salons & Hotels",
        scenario: "Regular customers want fast booking and reminders on their phones.",
        solution: "Business App for Android & iOS with customer logins, appointment/room bookings, and push notifications.",
      },
      {
        sector: "Retailers & Local Multi-Vendor Networks",
        scenario: "Manage multiple catalogues, vendors, and doorstep deliveries.",
        solution: "Advanced App connected to a central web admin dashboard and inventory database.",
      },
    ],
    addOns: ["Google Play Store & Apple App Store publishing support included with every app"],
    serviceLifecycle: [
      { title: "Design and Development", desc: "You approve the UI/UX design before we build, with regular updates and working demos during development." },
      { title: "Publishing", desc: "We handle build packaging and submission support for Google Play Store and Apple App Store." },
      { title: "Integration", desc: "Connects cleanly to your NEURALQORE website or CRM so orders and follow-ups flow into one system." },
      { title: "Training and Support", desc: "We train your team to operate the admin dashboard and provide 3 months of free maintenance." },
    ],
    whyNeuralqore: [
      "One local team builds your mobile app, website, and backend software together.",
      "Native Android (Kotlin/Java), native iOS (Swift), or cross-platform delivery tailored to scope.",
      "Play Store and App Store publishing support included.",
      "3 months of free maintenance on every project.",
    ],
    relatedSlugs: ["website-development", "crm-erp-business-software", "digital-marketing-support"],
    faqs: [
      {
        question: "How long does it take to build a mobile app?",
        answer: "A typical mobile app takes 4–12 weeks depending on whether you choose a Basic Android catalogue app, a Business Android + iOS app, or an Advanced delivery/multi-vendor platform.",
      },
      {
        question: "Do you publish the app to Google Play Store and Apple App Store?",
        answer: "Yes. Play Store and App Store publishing support is included with every app package.",
      },
      {
        question: "Can my mobile app share data with my website and CRM?",
        answer: "Yes. Your app can connect directly to your NEURALQORE website and CRM so customer logins, orders, bookings, and follow-ups stay synchronized in one place.",
      },
      {
        question: "Will I get an admin panel to manage orders and send notifications?",
        answer: "Yes. Business and Advanced app tiers include an admin dashboard to manage catalogues, orders/bookings, users, payments, and push notifications.",
      },
    ],
  },
  {
    slug: "crm-erp-business-software",
    contactKey: "crm-business-software",
    num: "03",
    title: "CRM, ERP & Business Software",
    shortTitle: "CRM & Software",
    seoTitle: "CRM, ERP & Custom Business Management Software",
    seoDescription:
      "Custom CRM, ERP, inventory, billing software, and school, hospital, and hotel management systems engineered around your workflow in 3–6 weeks.",
    tagline: "One connected system for leads, billing, inventory, staff, and institutional management.",
    problemStatement:
      "When leads live in one notebook, billing in another, and stock in a spreadsheet, enquiries get missed and the day's picture is never clear. One system brings it all together.",
    valueProposition:
      "NEURALQORE software keeps your leads, customers, billing, inventory, and daily operations organised in one place — built around your workflow, not the other way round.",
    timeline: "3–6 weeks",
    accentColor: "#0E7A4B",
    image: "/images/nq-service-enterprise.jpg",
    imageAlt: "Executive glass workspace running structured CRM, ERP, and enterprise operations software",
    capabilities: [
      "Basic CRM for leads & follow-ups",
      "Custom CRM & ERP platforms",
      "Inventory & stock management",
      "Billing & invoicing software",
      "School management systems",
      "Hospital management systems",
      "Hotel management systems",
      "Staff management & permissions",
      "Reports and analytics dashboards",
      "Website, app & WhatsApp lead integration",
    ],
    problemsAddressed: [
      "Missed sales enquiries and forgotten follow-ups across notebooks and chats.",
      "Disconnected billing counters, stock sheets, and end-of-day cash/inventory reconciliation.",
      "Rigid off-the-shelf software that forces staff into unnatural workflows.",
      "Lack of real-time visibility into staff activity, institutional records, and daily reports.",
    ],
    packages: [
      {
        name: "Basic CRM",
        audience: "Small Sales Teams, Coaching Centres, Real Estate",
        features: [
          "Centralised lead & customer directory",
          "Follow-up tracking so no enquiry is missed",
          "Website & WhatsApp enquiry capture",
        ],
      },
      {
        name: "Custom CRM / ERP",
        audience: "Built Around Your Workflow",
        highlighted: true,
        features: [
          "Custom ERP & CRM modules",
          "Inventory, billing, and staff management",
          "Automated reports and analytics dashboards",
          "Role-based permissions & audit clarity",
        ],
      },
      {
        name: "Management Systems",
        audience: "Schools, Hospitals, Hotels & Restaurants",
        features: [
          "Hospital: patient records, billing, pharmacy, staff",
          "Hotel: bookings, rooms, housekeeping, guest billing",
          "School: admissions, fees, attendance & administration",
        ],
      },
      {
        name: "Billing and Inventory Software",
        audience: "Retailers & Wholesalers",
        features: [
          "Fast everyday billing & invoicing",
          "Live stock & supplier tracking",
          "Daily sales & inventory reports",
        ],
      },
    ],
    useCases: [
      {
        sector: "Hospitals & Clinics",
        scenario: "Coordinate patient registration, billing, pharmacy stock, and staff shifts securely.",
        solution: "End-to-end Hospital Management System with patient records, billing, pharmacy, and staff dashboards.",
      },
      {
        sector: "Hotels & Hospitality",
        scenario: "Synchronise room availability, bookings, housekeeping, and guest invoices.",
        solution: "Hospitality Operations Suite connecting front desk, housekeeping, and billing in one system.",
      },
      {
        sector: "Schools, Coaching Centres & Real Estate",
        scenario: "Capture student/buyer enquiries and ensure timely counsellor or agent follow-ups.",
        solution: "Basic or Custom CRM integrated with website forms and automated reminder reports.",
      },
    ],
    serviceLifecycle: [
      { title: "Consultation and Design", desc: "We visit you in Varanasi, understand how your team works, then agree on scope, timeline, and fixed price." },
      { title: "Custom Development", desc: "Built cleanly around your operational workflow with regular progress updates and demos." },
      { title: "Integration", desc: "Connects with your NEURALQORE website, mobile app, or chatbot so enquiries flow straight in." },
      { title: "Training and Support", desc: "Hands-on launch training for your staff plus local, in-person support afterwards." },
    ],
    whyNeuralqore: [
      "On-site workflow study so the software matches how your business actually operates.",
      "Fixed quotes with no hidden charges — typical CRM builds take 3–6 weeks.",
      "One system, fewer registers: leads, billing, stock, and reports in one place.",
      "3 months of free maintenance and local support.",
    ],
    relatedSlugs: ["ai-automation", "website-development", "mobile-app-development"],
    faqs: [
      {
        question: "How is NEURALQORE software different from generic off-the-shelf CRMs?",
        answer: "We visit your team, map your real operational steps, and build the CRM, ERP, or management system around your workflow — eliminating unused clutter while covering your exact billing, stock, or institutional rules.",
      },
      {
        question: "How long does a CRM or business software project take?",
        answer: "A typical CRM implementation takes 3–6 weeks, while larger multi-module ERP or institutional platforms are scoped with clear milestone timelines upfront.",
      },
      {
        question: "Can enquiries from my website and WhatsApp flow directly into the CRM?",
        answer: "Yes. We connect your website forms, mobile app, and WhatsApp/website chatbots directly to your CRM so every enquiry is logged automatically.",
      },
      {
        question: "Do you train our staff to use the new software?",
        answer: "Yes. Hands-on team training at launch is included, supported by 3 months of free post-launch maintenance.",
      },
    ],
  },
  {
    slug: "ai-automation",
    contactKey: "ai-automation",
    num: "04",
    title: "AI & Automation",
    shortTitle: "AI & Automation",
    seoTitle: "Practical AI & Business Workflow Automation",
    seoDescription:
      "WhatsApp chatbots, website chatbots, AI customer-support assistants, automated reports and reminders, form automation, and CRM integrations built for real business workflows.",
    tagline: "Practical AI assistants and workflow automation that respond faster and remove repetitive manual work.",
    problemStatement:
      "Customers message in the evening, on Sundays, and whenever it suits them — and repetitive forms, reports, and reminders eat into your team's day. Practical AI answers the first and removes the second.",
    valueProposition:
      "Customers receive immediate, helpful answers on WhatsApp or your website even outside working hours, and your team picks up the conversation cleanly from there — while routine forms, reports, and follow-up reminders run automatically.",
    timeline: "2–6 weeks (scope-dependent)",
    accentColor: "#8E24AA",
    image: "/images/nq-service-ai.jpg",
    imageAlt: "Optical smoked glass light refraction representing practical AI and intelligent automation",
    capabilities: [
      "WhatsApp chatbots",
      "Website chatbots",
      "AI customer-support assistants",
      "Business workflow automation",
      "Automated reports and reminders",
      "Form automation & data capture",
      "Website, mobile app & CRM integration",
      "Human-in-the-loop handover training",
      "Custom ML, NLP & predictive analytics",
    ],
    problemsAddressed: [
      "Slow or missed responses to customer enquiries after business hours or on weekends.",
      "Staff spending hours manually copying form data, sending payment/appointment reminders, and compiling daily reports.",
      "Disconnected chat threads that never reach your CRM or sales follow-up list.",
      "Unrealistic AI hype — businesses need reliable, controlled assistants with clear human escalation.",
    ],
    packages: [
      {
        name: "WhatsApp / Website Chatbot",
        audience: "24/7 First-Response & Enquiry Capture",
        features: [
          "Instant replies on WhatsApp and your website",
          "Handles common business FAQs, timings, and catalogue prompts",
          "Captures structured customer enquiries automatically",
        ],
      },
      {
        name: "AI Customer-Support Assistant",
        audience: "Customer Service & Operations Teams",
        highlighted: true,
        features: [
          "Trained around your business products, services, and policies",
          "Smooth conversation handover from AI to human staff",
          "Connected directly to your website, app, or CRM",
        ],
      },
      {
        name: "Business Process Automation",
        audience: "Forms, Reports, Reminders & Custom ML",
        features: [
          "Automated enquiry forms & lead routing",
          "Scheduled operational reports and follow-up reminders",
          "Custom ML, recommendation engines, and NLP workflows",
        ],
      },
    ],
    useCases: [
      {
        sector: "Clinics, Hotels & Coaching Centres",
        scenario: "Prospective patients, guests, or students message late at night asking about timings, fees, or availability.",
        solution: "WhatsApp & website assistant answers routine questions immediately and logs bookings/enquiries for morning staff follow-up.",
      },
      {
        sector: "Sales Teams & Retailers",
        scenario: "Staff forget manual follow-ups or spend hours compiling daily enquiry/billing summaries.",
        solution: "Form automation feeds leads straight into the CRM and sends automated daily reports and follow-up reminders.",
      },
      {
        sector: "Growing Platforms & Enterprises",
        scenario: "Need predictive insights, document/form extraction, or recommendation logic.",
        solution: "Targeted Python/FastAPI AI/ML pipelines integrated securely with existing databases and APIs.",
      },
    ],
    serviceLifecycle: [
      { title: "Setup and Development", desc: "We configure your chatbot, assistant, or automation around the real questions and tasks your business handles daily." },
      { title: "Integration", desc: "Connected directly to your website, mobile app, or CRM so conversations and follow-ups stay in one system." },
      { title: "Handover Training", desc: "At launch, we train your staff on how conversations escalate seamlessly from the AI assistant to a human team member." },
      { title: "Support", desc: "Ongoing tuning, maintenance, and local support — with 3 months of free maintenance on every project." },
    ],
    whyNeuralqore: [
      "Practical, grounded AI built around your actual FAQs, forms, and workflows.",
      "Seamless escalation so your human team stays in control of sensitive conversations.",
      "Works best paired with a NEURALQORE website, app, or CRM so enquiries flow into one system.",
      "Local setup, training, and 3 months free maintenance.",
    ],
    relatedSlugs: ["crm-erp-business-software", "website-development", "mobile-app-development"],
    faqs: [
      {
        question: "What happens when a customer asks something the AI chatbot cannot answer?",
        answer: "We design clear escalation rules so the conversation hands over cleanly to your human team with full context, and we train your staff on managing that handover at launch.",
      },
      {
        question: "Can the chatbot work on both WhatsApp and our website?",
        answer: "Yes. Both WhatsApp and website chat channels can share the same structured knowledge base and feed enquiries into one unified CRM.",
      },
      {
        question: "What repetitive tasks can Business Process Automation handle?",
        answer: "Common practical automations include routing web/WhatsApp forms into your CRM, sending scheduled reminders, and generating automated operational reports.",
      },
      {
        question: "Do I need a NEURALQORE website or CRM to use AI & Automation?",
        answer: "It pairs best with a NEURALQORE website, app, or CRM, and we can also integrate with your existing website or workflow tools where supported.",
      },
    ],
  },
  {
    slug: "digital-marketing-support",
    contactKey: "digital-marketing",
    num: "05",
    title: "Digital Marketing & Support",
    shortTitle: "Marketing & Support",
    seoTitle: "Digital Marketing, Local SEO, Branding & Technical Support",
    seoDescription:
      "Google Business Profile setup, local Varanasi SEO, managed social media, logo & branding design, and ongoing website & app maintenance under one roof.",
    tagline: "Get found on Google, Maps, and social media — and keep your website and app running smoothly.",
    problemStatement:
      "Building a website is only half the work. Customers still have to find you — on Google, on Maps, and on social media — and your site and app have to keep running smoothly afterwards.",
    valueProposition:
      "Get found by local customers first: your Google Business Profile, local Varanasi SEO, and managed social media work together so nearby customers reach you before a competitor — supported by the same local team that built your platform.",
    timeline: "Ongoing / Launch-ready",
    accentColor: "#B85226",
    image: "/images/nq-service-marketing.jpg",
    imageAlt: "Editorial creative branding desk with typography lookbooks and material swatches",
    capabilities: [
      "Google Business Profile setup & optimisation",
      "Local Varanasi SEO",
      "Managed social media presence",
      "Branding and logo design",
      "Website maintenance & updates",
      "Application maintenance",
      "Ongoing technical support",
      "End-to-end hosting & domain care",
    ],
    problemsAddressed: [
      "Great websites and shops that fail to appear when nearby customers search on Google or Maps.",
      "Inconsistent or outdated branding and dormant social media pages that reduce customer trust.",
      "Websites or mobile apps left unmaintained after launch when updates or fixes are needed.",
      "Splitting design, development, marketing, and support across disconnected freelancers.",
    ],
    packages: [
      {
        name: "Google Business Profile & Local SEO",
        audience: "Local Discovery on Google & Maps",
        features: [
          "Google Business Profile setup and optimisation",
          "Local Varanasi search & Maps ranking focus",
          "Included free with every NEURALQORE website package",
        ],
      },
      {
        name: "Social Media & Branding",
        audience: "Consistent Professional Identity",
        highlighted: true,
        features: [
          "Regular, managed social media presence",
          "Logo and branding design for a clear, trustworthy identity",
          "Aligned messaging across website, social, and Maps",
        ],
      },
      {
        name: "Website, App & End-to-End Support",
        audience: "Continuous Reliability After Launch",
        features: [
          "Ongoing website maintenance and content/security updates",
          "Application maintenance & store compatibility updates",
          "3 months free maintenance included on every project",
        ],
      },
    ],
    useCases: [
      {
        sector: "Local Shops, Clinics & Hotels",
        scenario: "Nearby customers search on Google Maps before visiting or calling.",
        solution: "Optimised Google Business Profile paired with local Varanasi SEO and a fast mobile website.",
      },
      {
        sector: "New & Rebranding Businesses",
        scenario: "Launching a new venture or modernising an established local brand.",
        solution: "Cohesive logo and visual identity alongside managed social media and digital storefront setup.",
      },
      {
        sector: "Businesses Running Active Apps & Sites",
        scenario: "Need dependable local technical support for updates, hosting, and maintenance.",
        solution: "Single-team website and application maintenance with direct Varanasi support.",
      },
    ],
    serviceLifecycle: [
      { title: "Profile and SEO Setup", desc: "Your Google Business Profile is set up and optimised with local SEO so nearby customers find you first." },
      { title: "Managed Social Media", desc: "A regular, managed presence for your business across relevant social channels." },
      { title: "Branding", desc: "Logo and visual branding that give your business a clear, professional identity." },
      { title: "Maintenance & Support", desc: "Ongoing website and application maintenance and technical support from one local team." },
    ],
    whyNeuralqore: [
      "The full journey with one local team: we build it, customers find it, and we keep it running.",
      "Every NEURALQORE website package includes a free Google Business Profile setup.",
      "Every project includes 3 months of free maintenance after launch.",
      "Free consultation and site visit.",
    ],
    relatedSlugs: ["website-development", "mobile-app-development", "ai-automation"],
    faqs: [
      {
        question: "Is Google Business Profile setup really included with website packages?",
        answer: "Yes. Every NEURALQORE website package includes a free Google Business Profile setup so customers can find you on Google Search and Maps from day one.",
      },
      {
        question: "What does the 3 months of free maintenance cover?",
        answer: "Every project includes 3 months of free post-launch maintenance covering technical support, bug fixes, minor updates, and keeping your website or app running smoothly.",
      },
      {
        question: "Can NEURALQORE maintain an existing website or app alongside marketing?",
        answer: "Yes. We provide ongoing website maintenance, application maintenance, hosting care, local SEO, and managed social media under one local team.",
      },
      {
        question: "Do you design logos and brand guidelines as well?",
        answer: "Yes. Branding and logo design are part of our Marketing & Support offering to ensure your website, social profiles, and business materials share a cohesive identity.",
      },
    ],
  },
];
