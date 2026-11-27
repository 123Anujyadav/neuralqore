export interface IndustrySector {
  slug: string;
  name: string;
  shortName: string;
  categoryGroup: "Healthcare" | "Hospitality" | "Education" | "Retail & E-commerce" | "Professional Services" | "Startups & Growing Businesses";
  source: "local-brochure" | "enterprise" | "both";
  summary: string;
  image: string;
  challenges: string[];
  potentialSolutions: string[];
  recommendedSolutions: string[];
  serviceLinks: { label: string; href: string }[];
}

export const INDUSTRIES: IndustrySector[] = [
  {
    slug: "shops-retailers-wholesalers",
    name: "Shops, Retailers & Wholesalers",
    shortName: "Retail & Wholesale",
    categoryGroup: "Retail & E-commerce",
    source: "both",
    summary:
      "Digital storefronts, daily billing, stock management, UPI/card payments, and local Google discovery.",
    image: "/images/nq-industry-shops.jpg",
    challenges: [
      "Billing counters and stock records kept in separate notebooks or spreadsheets",
      "Nearby customers unable to find shop timings, location, or product availability online",
      "Manual order coordination over scattered phone calls and chats",
    ],
    potentialSolutions: [
      "Basic or E-commerce Website with WhatsApp button, Google Maps, and UPI/card checkout",
      "Billing and inventory software tailored to everyday retail and wholesale trade",
      "Google Business Profile setup and local SEO so nearby buyers find you first",
    ],
    recommendedSolutions: ["Basic / E-commerce Website", "Billing & Inventory Software", "Google Business Profile"],
    serviceLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "CRM & Business Software", href: "/services/crm-erp-business-software" },
      { label: "Digital Marketing & Support", href: "/services/digital-marketing-support" },
    ],
  },
  {
    slug: "banarasi-saree-handicraft",
    name: "Banarasi Saree & Handicraft Sellers",
    shortName: "Saree & Handicrafts",
    categoryGroup: "Retail & E-commerce",
    source: "local-brochure",
    summary:
      "High-trust online product catalogues, cart & UPI/card checkouts, WhatsApp order links, and bilingual storefronts.",
    image: "/images/nq-industry-retail.jpg",
    challenges: [
      "Showcasing rich craftsmanship and product catalogues clearly to out-of-city and local buyers",
      "Handling high-touch product enquiries directly on WhatsApp without losing order tracking",
      "Serving both Hindi-preferring and English-preferring shoppers cleanly",
    ],
    potentialSolutions: [
      "E-commerce Website with curated product catalogue, cart, UPI/card gateway, and order management",
      "Optional Hindi / English bilingual storefront with direct WhatsApp enquiry buttons",
      "Managed social media presence and consistent brand identity",
    ],
    recommendedSolutions: ["E-commerce Website", "Hindi / English Bilingual Site", "Managed Social Media"],
    serviceLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Digital Marketing & Support", href: "/services/digital-marketing-support" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
  },
  {
    slug: "clinics-hospitals",
    name: "Clinics & Hospitals",
    shortName: "Healthcare",
    categoryGroup: "Healthcare",
    source: "both",
    summary:
      "Patient records, appointment booking, pharmacy, billing, staff management, and 24/7 enquiry handling.",
    image: "/images/nq-industry-healthcare.jpg",
    challenges: [
      "Coordinating patient intake, appointments, pharmacy stock, and billing across separate desks",
      "Patients calling or messaging outside clinic hours for doctor timings and booking steps",
      "Need for clean, role-scoped administrative and staff workflows",
    ],
    potentialSolutions: [
      "Hospital or clinic management system unifying patient records, billing, pharmacy, and staff",
      "Business Website with Google Maps directions and clear department information",
      "WhatsApp & website assistant to answer timing FAQs and route appointment requests",
    ],
    recommendedSolutions: ["Hospital Management System", "Business Website", "WhatsApp / Website Chatbot"],
    serviceLinks: [
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Website Development", href: "/services/website-development" },
    ],
  },
  {
    slug: "hotels-hospitality",
    name: "Hotels & Hospitality",
    shortName: "Hospitality",
    categoryGroup: "Hospitality",
    source: "both",
    summary:
      "Direct room bookings, housekeeping, billing, guest experience apps, and local Maps visibility.",
    image: "/images/nq-industry-hospitality.jpg",
    challenges: [
      "Managing room availability, housekeeping updates, and guest billing manually",
      "Dependence on third-party aggregators instead of direct guest bookings",
      "Ensuring travellers searching Google Maps find accurate photos, rooms, and contact details",
    ],
    potentialSolutions: [
      "Hotel Management System covering bookings, rooms, housekeeping, and billing",
      "Business Website with direct WhatsApp/enquiry booking and Google Maps optimisation",
      "Guest mobile app with booking notifications and direct service requests",
    ],
    recommendedSolutions: ["Hotel Management System", "Business Website", "Mobile App"],
    serviceLinks: [
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
    ],
  },
  {
    slug: "schools-coaching-centres",
    name: "Schools & Coaching Centres",
    shortName: "Education",
    categoryGroup: "Education",
    source: "local-brochure",
    summary:
      "Institutional management, student lead capture, follow-ups, portals, and parent/student communication.",
    image: "/images/nq-industry-education.jpg",
    challenges: [
      "Student admission enquiries getting lost during peak enrollment seasons",
      "Disconnected registers for admissions, fee billing, staff, and schedules",
      "Parents and students needing clear online course, timing, and portal access",
    ],
    potentialSolutions: [
      "School Management System or Custom Web Portal with user logins",
      "Basic or Custom CRM to track admission leads and automate counsellor follow-ups",
      "Business Website with structured course pages, gallery, and admin panel",
    ],
    recommendedSolutions: ["School Management System", "Basic CRM", "Custom Web Portal"],
    serviceLinks: [
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
  },
  {
    slug: "real-estate-sales-teams",
    name: "Real Estate & Sales Teams",
    shortName: "Sales & Real Estate",
    categoryGroup: "Professional Services",
    source: "local-brochure",
    summary:
      "Centralised lead pipelines, automated reminders, and property showcase websites so no enquiry is missed.",
    image: "/images/nq-industry-realestate.jpg",
    challenges: [
      "Property and client enquiries scattered across personal phones and notebooks",
      "Delayed follow-ups when prospects message on evenings or weekends",
      "Need for structured daily reporting across active sales agents",
    ],
    potentialSolutions: [
      "Basic or Custom CRM built around your team's lead follow-up workflow",
      "WhatsApp & website chatbot capturing prospect requirements 24/7 into the CRM",
      "Business Website showcasing active projects with Google Maps and quick contact",
    ],
    recommendedSolutions: ["Basic / Custom CRM", "Business Website", "WhatsApp Chatbot"],
    serviceLinks: [
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Website Development", href: "/services/website-development" },
    ],
  },
  {
    slug: "food-restaurants-delivery",
    name: "Food, Restaurants & Delivery",
    shortName: "Food & Delivery",
    categoryGroup: "Hospitality",
    source: "enterprise",
    summary:
      "Customer and delivery partner apps, restaurant dashboards, live tracking, and payment integration.",
    image: "/images/project-food-delivery.jpg",
    challenges: [
      "Coordinating customer orders, kitchen preparation, and delivery riders in real time",
      "Building direct ordering channels that keep repeat customers engaged",
      "Integrating reliable online payments and daily restaurant reporting",
    ],
    potentialSolutions: [
      "Advanced Mobile App (Android + iOS) with delivery partner workflow and live tracking",
      "Restaurant management & ordering web dashboard with integrated payments",
      "Push notification workflows to encourage repeat direct orders",
    ],
    recommendedSolutions: ["Advanced Mobile App", "Restaurant Management", "Food Delivery Ecosystem"],
    serviceLinks: [
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "Website Development", href: "/services/website-development" },
    ],
  },
  {
    slug: "startups-freelancers-gaming",
    name: "Startups, Freelancers & Gaming Platforms",
    shortName: "Startups & Offices",
    categoryGroup: "Startups & Growing Businesses",
    source: "both",
    summary:
      "From lean 5-page launch sites and MVPs to high-concurrency real-time platforms and cloud backends.",
    image: "/images/cta-developer-workspace.jpg",
    challenges: [
      "Launching a credible digital presence or MVP quickly on a clear budget",
      "Scaling backend architecture, databases, and payments as user concurrency grows",
      "Automating repetitive onboarding forms, notifications, and support workflows",
    ],
    potentialSolutions: [
      "Basic Website (up to 5 pages) or Custom Web Portal with database-backed logins",
      "Custom full-stack web, mobile, and cloud engineering tailored to product roadmap",
      "Practical AI workflow automation and ongoing technical support",
    ],
    recommendedSolutions: ["Custom Web Portal", "Custom Software", "AI & ML Integration"],
    serviceLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
  },
];

export const CROSS_INDUSTRY_CAPABILITIES = [
  {
    title: "Web Development",
    desc: "Fast, responsive websites, e-commerce stores, and custom web portals built for local and global accessibility.",
    href: "/services/website-development",
  },
  {
    title: "Mobile Applications",
    desc: "Android and iOS apps for ordering, bookings, notifications, and live delivery tracking.",
    href: "/services/mobile-app-development",
  },
  {
    title: "CRM & ERP Systems",
    desc: "Workflow-tailored software unifying leads, billing, inventory, staff, and institutional records.",
    href: "/services/crm-erp-business-software",
  },
  {
    title: "AI & Automation",
    desc: "WhatsApp and website chatbots, support assistants, automated forms, reminders, and reports.",
    href: "/services/ai-automation",
  },
  {
    title: "Business Workflow Optimisation",
    desc: "Connecting websites, apps, chatbots, and back-office databases into one streamlined system.",
    href: "/process",
  },
  {
    title: "Digital Support & Maintenance",
    desc: "Google Business Profile setup, local SEO, branding, and ongoing technical maintenance.",
    href: "/services/digital-marketing-support",
  },
] as const;
