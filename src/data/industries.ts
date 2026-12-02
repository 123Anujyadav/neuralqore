export type IndustryHeroVariant =
  | "split-right"
  | "cinema-banner"
  | "editorial-left"
  | "monograph";

export interface IndustryChallengeDetail {
  title: string;
  detail: string;
  operationalImpact: string;
}

export interface IndustrySolutionCard {
  id: string;
  category: string;
  title: string;
  summary: string;
  capabilities: string[];
  serviceHref: string;
  serviceLabel: string;
}

export interface IndustryWorkflowExample {
  id: string;
  title: string;
  context: string;
  steps: {
    label: string;
    role: string;
    action: string;
  }[];
}

export interface IndustryBenefitItem {
  title: string;
  desc: string;
}

export interface IndustryRelatedProduct {
  slug: "lily-ai" | "medbridge";
  name: string;
  tag: string;
  relevance: string;
  statusNote: string;
  href: string;
}

export interface IndustrySector {
  slug: string;
  routeSlug: string;
  href: string;
  name: string;
  shortName: string;
  categoryGroup:
    | "Healthcare"
    | "Hospitality"
    | "Education"
    | "Retail & E-commerce"
    | "Professional Services"
    | "Startups & Growing Businesses";
  source: "local-brochure" | "enterprise" | "both";
  summary: string;
  image: string;
  imageAlt: string;
  heroVariant: IndustryHeroVariant;
  heroTag: string;
  heroHeadline: string;
  heroAccent: string;
  heroDescription: string;
  seoTitle: string;
  seoDescription: string;
  primaryContactService: string;
  challenges: string[];
  potentialSolutions: string[];
  recommendedSolutions: string[];
  serviceLinks: { label: string; href: string }[];
  detailedChallenges: IndustryChallengeDetail[];
  solutionCards: IndustrySolutionCard[];
  workflows: IndustryWorkflowExample[];
  benefits: IndustryBenefitItem[];
  relatedProducts?: IndustryRelatedProduct[];
  ctaHeadline: string;
  ctaDescription: string;
}

export const INDUSTRIES: IndustrySector[] = [
  {
    slug: "shops-retailers-wholesalers",
    routeSlug: "retail",
    href: "/industries/retail",
    name: "Shops, Retailers & Wholesalers",
    shortName: "Retail & Wholesale",
    categoryGroup: "Retail & E-commerce",
    source: "both",
    summary:
      "Digital storefronts, daily billing, stock management, UPI/card payments, and local Google discovery.",
    image: "/images/nq-industry-shops.jpg",
    imageAlt:
      "Contemporary retail storefront and organized point-of-sale counter architecture",
    heroVariant: "split-right",
    heroTag: "Sector 01 · Retail & Wholesale Trade",
    heroHeadline: "Modern Storefronts, Billing & Inventory for",
    heroAccent: "Retailers & Wholesalers.",
    heroDescription:
      "From local Varanasi shops taking orders over calls to wholesale distributors reconciling billing and stock registers — NEURALQORE builds connected websites, UPI/card checkouts, and practical billing software built around how trade counters operate.",
    seoTitle: "Software, Websites & Billing for Shops, Retailers & Wholesalers",
    seoDescription:
      "Tailored retail and wholesale websites with UPI/card checkout, Google Business Profile setup, local SEO, and billing & inventory software by NEURALQORE.",
    primaryContactService: "website-development",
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
    recommendedSolutions: [
      "Basic / E-commerce Website",
      "Billing & Inventory Software",
      "Google Business Profile",
    ],
    serviceLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "CRM & Business Software", href: "/services/crm-erp-business-software" },
      { label: "Digital Marketing & Support", href: "/services/digital-marketing-support" },
    ],
    detailedChallenges: [
      {
        title: "Fragmented Billing & Stock Tracking",
        detail:
          "Counters often split GST/non-GST bills, wholesale supplier entries, and remaining shelf inventory across paper registers and spreadsheets.",
        operationalImpact: "Frequent end-of-day stock mismatches and slower counter checkouts.",
      },
      {
        title: "Limited Local Search & Maps Visibility",
        detail:
          "Shoppers searching nearby on Google Search or Google Maps frequently miss established stores without verified business profiles or mobile pages.",
        operationalImpact: "Footfall and phone enquiries flow to competitors listed more clearly.",
      },
      {
        title: "Unstructured Phone & WhatsApp Orders",
        detail:
          "Repeat wholesale buyers and local households message orders directly, leaving owners chasing confirmations, totals, and payment screenshots manually.",
        operationalImpact: "Order confusion and missed follow-ups during busy store hours.",
      },
    ],
    solutionCards: [
      {
        id: "retail-web",
        category: "Web Presence & Checkout",
        title: "Basic or E-Commerce Storefront",
        summary:
          "A fast, mobile-friendly digital storefront displaying categories, product availability, UPI/card payment checkout, and direct WhatsApp ordering.",
        capabilities: [
          "Up to 5-page Basic Website or full E-commerce catalogue",
          "UPI and card payment gateway integration",
          "One-tap WhatsApp order and Google Maps directions",
          "Optional Hindi / English bilingual experience",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
      {
        id: "retail-billing",
        category: "Back-Office Operations",
        title: "Billing, Stock & Trade CRM",
        summary:
          "Dedicated retail and wholesale billing software unifying daily counter invoices, stock levels, supplier records, and repeat trade buyers.",
        capabilities: [
          "Structured product inventory and low-stock visibility",
          "Counter billing and wholesale invoice generation",
          "Customer and distributor contact history in one place",
          "Clear end-of-day sales and operational summaries",
        ],
        serviceHref: "/services/crm-erp-business-software",
        serviceLabel: "Explore CRM & Business Software",
      },
      {
        id: "retail-local-seo",
        category: "Local Discovery & Care",
        title: "Google Business Profile & Ongoing Support",
        summary:
          "Verified Google Search and Maps setup paired with local SEO and a dedicated local Varanasi technical support team.",
        capabilities: [
          "Free Google Business Profile setup with website builds",
          "Local Varanasi search optimisation for product terms",
          "Regular catalogue updates, backups, and maintenance",
          "Hands-on staff training before store launch",
        ],
        serviceHref: "/services/digital-marketing-support",
        serviceLabel: "Explore Digital Marketing & Support",
      },
    ],
    workflows: [
      {
        id: "retail-counter-online",
        title: "Unified Storefront & Counter Order Flow",
        context: "Conceptual workflow connecting nearby digital buyers with in-store inventory",
        steps: [
          {
            label: "01",
            role: "Local Customer",
            action: "Discovers the shop via Google Maps, browses categories on mobile, or taps WhatsApp enquiry.",
          },
          {
            label: "02",
            role: "Online Storefront",
            action: "Captures item selection, confirms availability, and completes UPI or card payment.",
          },
          {
            label: "03",
            role: "Billing & Stock",
            action: "Logs invoice automatically in billing software and adjusts remaining stock count.",
          },
          {
            label: "04",
            role: "Store Staff",
            action: "Prepares pickup or local dispatch with all order details tracked in one dashboard.",
          },
        ],
      },
      {
        id: "wholesale-reorder",
        title: "Repeat Wholesale Buyer Reorder Cycle",
        context: "Conceptual workflow simplifying wholesale trade follow-ups and invoicing",
        steps: [
          {
            label: "01",
            role: "Wholesale Buyer",
            action: "Requests restock quantities through structured portal form or WhatsApp message.",
          },
          {
            label: "02",
            role: "Trade Dashboard",
            action: "Displays previous order history, trade pricing tiers, and available batch stock.",
          },
          {
            label: "03",
            role: "Billing Desk",
            action: "Issues structured wholesale invoice and updates payment settlement status cleanly.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Single Source for Stock & Billing",
        desc: "Reduce reliance on separate handwritten registers and disconnected spreadsheets at the counter.",
      },
      {
        title: "Consistent Local Visibility",
        desc: "Make timings, store location, and product categories easy for nearby buyers to verify on Google.",
      },
      {
        title: "Direct Payment Collection",
        desc: "Accept UPI and card payments cleanly through your own brand storefront rather than fragmented chats.",
      },
      {
        title: "Backed by Local Support",
        desc: "Includes hands-on team onboarding and 3 months of free maintenance after launch.",
      },
    ],
    ctaHeadline: "Ready to connect your shop counters with online discovery?",
    ctaDescription:
      "Tell us what products you stock or distribute — our Varanasi team will outline a tailored website, billing setup, and fixed quote.",
  },
  {
    slug: "banarasi-saree-handicraft",
    routeSlug: "banarasi-saree-handicraft-sellers",
    href: "/industries/banarasi-saree-handicraft-sellers",
    name: "Banarasi Saree & Handicraft Sellers",
    shortName: "Saree & Handicrafts",
    categoryGroup: "Retail & E-commerce",
    source: "local-brochure",
    summary:
      "High-trust online product catalogues, cart & UPI/card checkouts, WhatsApp order links, and bilingual storefronts.",
    image: "/images/nq-industry-retail.jpg",
    imageAlt:
      "Warm architectural Banarasi silk saree and heritage textile showroom interior",
    heroVariant: "editorial-left",
    heroTag: "Sector 02 · Heritage Textiles & Craft",
    heroHeadline: "Digital Flagships Crafted for",
    heroAccent: "Banarasi Saree & Handicraft Sellers.",
    heroDescription:
      "Showcase fine silk weaves, zari craft, and artisan collections to buyers across India and beyond — combining high-clarity online catalogues, UPI/card checkout, direct WhatsApp styling enquiries, and optional Hindi / English storefronts.",
    seoTitle: "E-Commerce Websites & Digital Catalogues for Banarasi Saree & Handicraft Sellers",
    seoDescription:
      "Bilingual Hindi/English e-commerce storefronts, curated Banarasi saree product catalogues, UPI/card checkouts, and WhatsApp enquiry integration by NEURALQORE.",
    primaryContactService: "website-development",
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
    recommendedSolutions: [
      "E-commerce Website",
      "Hindi / English Bilingual Site",
      "Managed Social Media",
    ],
    serviceLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Digital Marketing & Support", href: "/services/digital-marketing-support" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    detailedChallenges: [
      {
        title: "Presenting Craft Details Without Marketplace Noise",
        detail:
          "Sending individual photos over chat fails to communicate weave details, categories, and brand credibility to bridal and outstation buyers.",
        operationalImpact: "Prolonged back-and-forth messaging before buyers feel confident ordering.",
      },
      {
        title: "Lost Context Between WhatsApp & Order Dispatch",
        detail:
          "Customers frequently discuss fabric colours or blouse pieces on WhatsApp while payments and shipping addresses sit in separate threads.",
        operationalImpact: "Risk of dispatch mix-ups during festive and wedding seasons.",
      },
      {
        title: "Reaching Bilingual & Outstation Audiences",
        detail:
          "Showrooms serve local families who prefer Hindi alongside metro and global buyers browsing in English.",
        operationalImpact: "Single-language pages create friction for important customer segments.",
      },
    ],
    solutionCards: [
      {
        id: "saree-ecommerce",
        category: "Direct Storefront",
        title: "Curated E-Commerce & Catalogue Website",
        summary:
          "An editorial online flagship organised by silk weave, occasion, and craft category with cart, UPI/card payments, and an order management dashboard.",
        capabilities: [
          "High-clarity product galleries organised by collection",
          "Shopping cart and integrated UPI / card payment gateway",
          "Order tracking and content update admin panel",
          "Optional Hindi / English bilingual toggle",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
      {
        id: "saree-whatsapp-ai",
        category: "Conversational Commerce",
        title: "WhatsApp Enquiry & Assistant Flow",
        summary:
          "Capture instant product questions from catalogue visitors, share fabric details, and pass qualified bridal or bulk enquiries smoothly to your showroom desk.",
        capabilities: [
          "Direct WhatsApp button from every product page",
          "Automated FAQ replies on shipping, weaves, and timings",
          "24/7 lead capture when showroom staff are occupied",
          "Escalation to human styling or wholesale staff",
        ],
        serviceHref: "/services/ai-automation",
        serviceLabel: "Explore AI & Automation",
      },
      {
        id: "saree-branding",
        category: "Visibility & Identity",
        title: "Brand Identity, Social Presence & Local SEO",
        summary:
          "Cohesive logo design, Google Business Profile verification for Varanasi walk-ins, and consistent social channel presentation.",
        capabilities: [
          "Cohesive logo and brand visual guidelines",
          "Google Business Profile setup and Maps optimisation",
          "Managed social media presence for seasonal collections",
          "Dedicated local maintenance and catalogue refreshes",
        ],
        serviceHref: "/services/digital-marketing-support",
        serviceLabel: "Explore Digital Marketing & Support",
      },
    ],
    workflows: [
      {
        id: "saree-outstation-order",
        title: "Catalogue Discovery to UPI / Card Checkout",
        context: "Conceptual workflow for outstation and festive retail buyers",
        steps: [
          {
            label: "01",
            role: "Shopper",
            action: "Explores filtered Katan, Organza, or Tanchoi collections in Hindi or English on mobile.",
          },
          {
            label: "02",
            role: "Product Page",
            action: "Offers direct 'Order Online' checkout alongside a one-tap WhatsApp question link.",
          },
          {
            label: "03",
            role: "Payment Gateway",
            action: "Completes verified UPI or card payment with instant order record creation.",
          },
          {
            label: "04",
            role: "Showroom Team",
            action: "Reviews order specifications and dispatches via the website order dashboard.",
          },
        ],
      },
      {
        id: "saree-bridal-visit",
        title: "Online Discovery to Varanasi Showroom Visit",
        context: "Conceptual workflow connecting digital searches with in-person consultations",
        steps: [
          {
            label: "01",
            role: "Local / Visiting Buyer",
            action: "Finds the showroom via Google Maps or social media showcase.",
          },
          {
            label: "02",
            role: "WhatsApp Assistant",
            action: "Shares showroom location pin, appointment timings, and saved collection links.",
          },
          {
            label: "03",
            role: "Showroom Desk",
            action: "Pre-pulls preferred saree styles ahead of the family visit.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Sell Without Marketplace Dependency",
        desc: "Present your heritage collections directly on your own branded storefront rather than crowded aggregator listings.",
      },
      {
        title: "Bilingual Buyer Accessibility",
        desc: "Support Hindi and English shoppers seamlessly across mobile and desktop screens.",
      },
      {
        title: "Clear Order & Enquiry Tracking",
        desc: "Bring WhatsApp enquiries, payment confirmations, and dispatch orders into one structured flow.",
      },
      {
        title: "Ongoing Content Care",
        desc: "Update festive arrivals effortlessly via your admin panel, backed by local Varanasi technical support.",
      },
    ],
    ctaHeadline: "Showcase your silk and handicraft heritage online.",
    ctaDescription:
      "Arrange an in-person visit in Varanasi or book a consultation to plan a catalogue, bilingual storefront, and fixed-quote build.",
  },
  {
    slug: "clinics-hospitals",
    routeSlug: "healthcare",
    href: "/industries/healthcare",
    name: "Clinics & Hospitals",
    shortName: "Healthcare",
    categoryGroup: "Healthcare",
    source: "both",
    summary:
      "Patient records, appointment booking, pharmacy, billing, staff management, and 24/7 enquiry handling.",
    image: "/images/nq-industry-healthcare.jpg",
    imageAlt:
      "Serene architectural clinic and hospital reception environment with daylight and clean glass surfaces",
    heroVariant: "cinema-banner",
    heroTag: "Sector 03 · Healthcare Systems",
    heroHeadline: "Connected Software & Care Workflows for",
    heroAccent: "Clinics & Hospitals.",
    heroDescription:
      "Unify patient registration, appointment scheduling, billing, pharmacy inventory, staff coordination, and 24/7 doctor timing enquiries into calm, dependable healthcare systems tailored to your practice.",
    seoTitle: "Hospital & Clinic Management Software, Websites & Automation",
    seoDescription:
      "Patient records, appointment scheduling, billing, pharmacy coordination, clinic websites, and WhatsApp enquiry automation engineered by NEURALQORE.",
    primaryContactService: "crm-erp-business-software",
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
    recommendedSolutions: [
      "Hospital Management System",
      "Business Website",
      "WhatsApp / Website Chatbot",
    ],
    serviceLinks: [
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Website Development", href: "/services/website-development" },
    ],
    detailedChallenges: [
      {
        title: "Disconnected Reception, Pharmacy & Billing Desks",
        detail:
          "When intake registers, pharmacy stock, and consultation billing run on separate tools, staff spend critical minutes re-entering patient details.",
        operationalImpact: "Longer waiting room queues and manual reconciliation errors.",
      },
      {
        title: "After-Hours Patient Calls & Repetitive FAQs",
        detail:
          "Front-desk phones receive repeated questions around OPD hours, specialist availability, and clinic directions around the clock.",
        operationalImpact: "Overloaded receptionists during peak OPD hours and missed off-hour enquiries.",
      },
      {
        title: "Role Clarity Across Clinical & Admin Teams",
        detail:
          "Doctors, nurses, pharmacy operators, and accounts teams each need focused access rather than shared unsecured files.",
        operationalImpact: "Administrative bottlenecks and lack of clean audit visibility.",
      },
    ],
    solutionCards: [
      {
        id: "health-hms",
        category: "Core Clinical Operations",
        title: "Hospital & Clinic Management Suite",
        summary:
          "Role-scoped software connecting patient intake records, appointment queues, pharmacy stock, consultation billing, and staff coordination.",
        capabilities: [
          "Patient registration and structured visit records",
          "Doctor schedules and appointment queue tracking",
          "Pharmacy counter billing and stock alerts",
          "Role-scoped accounts for clinical and admin staff",
        ],
        serviceHref: "/services/crm-erp-business-software",
        serviceLabel: "Explore CRM & Business Software",
      },
      {
        id: "health-web",
        category: "Patient Information",
        title: "Clinic & Hospital Trust Website",
        summary:
          "Clear 12-page Business Website detailing departments, doctor schedules, diagnostic facilities, emergency numbers, and Google Maps directions.",
        capabilities: [
          "Department and specialist schedule directories",
          "Verified Google Business Profile & Maps directions",
          "Direct WhatsApp desk link and appointment request forms",
          "Easy admin panel for updating OPD timings",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
      {
        id: "health-ai",
        category: "Front-Desk Support",
        title: "24/7 Timing & Appointment Routing Bot",
        summary:
          "Dependable WhatsApp and website assistant answering common clinic location, timing, and document questions while routing booking requests.",
        capabilities: [
          "Instant replies on clinic timings, fees, and location",
          "Structured pre-intake symptom-free routing details",
          "Automated follow-up visit and checkup reminders",
          "Direct handoff to front-desk staff when needed",
        ],
        serviceHref: "/services/ai-automation",
        serviceLabel: "Explore AI & Automation",
      },
    ],
    workflows: [
      {
        id: "clinic-patient-journey",
        title: "Patient Enquiry to Consultation & Billing",
        context: "Conceptual clinic operations workflow built for calm front-desk speed",
        steps: [
          {
            label: "01",
            role: "Patient",
            action: "Checks OPD timings on the clinic website or messages the WhatsApp desk to request a slot.",
          },
          {
            label: "02",
            role: "Reception Desk",
            action: "Confirms appointment slot and creates or retrieves the patient profile in one system.",
          },
          {
            label: "03",
            role: "Consultation & Pharmacy",
            action: "Records visit notes and routes prescription fulfillment cleanly to pharmacy inventory.",
          },
          {
            label: "04",
            role: "Accounts & Reports",
            action: "Completes consolidated billing receipt and updates daily operational summaries.",
          },
        ],
      },
      {
        id: "clinic-reminder-flow",
        title: "Automated Visit Confirmation & Follow-Up",
        context: "Conceptual workflow reducing reception phone load",
        steps: [
          {
            label: "01",
            role: "Scheduling System",
            action: "Sends polite WhatsApp appointment confirmation with clinic Maps pin.",
          },
          {
            label: "02",
            role: "Automation Layer",
            action: "Notifies patients ahead of follow-up visits and handles timing FAQ replies automatically.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Calmer Front-Desk Operations",
        desc: "Give reception staff one unified system for intake, schedules, and receipts instead of switching tools.",
      },
      {
        title: "Round-the-Clock Patient Guidance",
        desc: "Ensure patients can verify directions, OPD hours, and appointment request channels at any hour.",
      },
      {
        title: "Connected Pharmacy & Billing",
        desc: "Keep medication stock and clinic billing aligned with daily outpatient flow.",
      },
      {
        title: "Hands-On Staff Onboarding",
        desc: "Includes in-person launch training for reception, pharmacy, and administrative operators.",
      },
    ],
    relatedProducts: [
      {
        slug: "medbridge",
        name: "MedBridge",
        tag: "Healthcare Platform Concept",
        relevance:
          "NEURALQORE's dedicated healthcare management platform concept uniting patient intake, scheduling, care administration, and clinical reporting in a connected experience.",
        statusNote: "Internal NEURALQORE product in development — verified clinical specifications pending.",
        href: "/products/medbridge",
      },
      {
        slug: "lily-ai",
        name: "Lily AI",
        tag: "AI Voice Assistant Concept",
        relevance:
          "Explores how intuitive voice and conversational guidance can assist clinics with routine patient enquiries and smoother scheduling workflows.",
        statusNote: "Internal NEURALQORE product in development — conceptual voice UI.",
        href: "/products/lily-ai",
      },
    ],
    ctaHeadline: "Streamline how your clinic or hospital coordinates care.",
    ctaDescription:
      "Meet with our engineering team to review your front-desk, appointment, billing, or pharmacy requirements and explore custom healthcare software.",
  },
  {
    slug: "hotels-hospitality",
    routeSlug: "hospitality",
    href: "/industries/hospitality",
    name: "Hotels & Hospitality",
    shortName: "Hospitality",
    categoryGroup: "Hospitality",
    source: "both",
    summary:
      "Direct room bookings, housekeeping, billing, guest experience apps, and local Maps visibility.",
    image: "/images/nq-industry-hospitality.jpg",
    imageAlt:
      "Refined luxury hotel lobby and warm evening reception desk architecture",
    heroVariant: "monograph",
    heroTag: "Sector 04 · Hospitality Operations",
    heroHeadline: "Direct Bookings & Calm Property Systems for",
    heroAccent: "Hotels & Hospitality.",
    heroDescription:
      "Equip boutique hotels, heritage stays, and resorts with property management software, direct booking websites, Google Maps prominence, and optional guest experience apps built to improve service and reduce third-party dependency.",
    seoTitle: "Hotel Management Software, Booking Websites & Guest Apps",
    seoDescription:
      "Hotel management systems for rooms, housekeeping, and billing alongside direct booking websites and guest apps engineered by NEURALQORE.",
    primaryContactService: "crm-erp-business-software",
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
    detailedChallenges: [
      {
        title: "Over-Reliance on High-Commission Aggregators",
        detail:
          "Without a credible fast website and instant enquiry flow, travellers default to third-party portals even when searching your property directly.",
        operationalImpact: "Ongoing commission deductions on repeat and local bookings.",
      },
      {
        title: "Front-Desk & Housekeeping Misalignment",
        detail:
          "Verbal updates between housekeeping, reception check-ins, and final guest folio billing slow down turnover on peak check-out mornings.",
        operationalImpact: "Room readiness delays and scattered guest service notes.",
      },
      {
        title: "Incomplete Google Maps & Travel Discovery",
        detail:
          "Outdated property photos or missing direct contact buttons cost bookings from arriving travellers.",
        operationalImpact: "Lower direct walk-in and call conversion.",
      },
    ],
    solutionCards: [
      {
        id: "hotel-pms",
        category: "Property Suite",
        title: "Hotel & Room Management Software",
        summary:
          "Clean operations suite coordinating room status, check-ins, housekeeping checklists, add-on services, and guest billing.",
        capabilities: [
          "Live room availability and reservation log",
          "Housekeeping readiness status tracking",
          "Guest billing and extra service charge folios",
          "Clear front-desk shift summaries",
        ],
        serviceHref: "/services/crm-erp-business-software",
        serviceLabel: "Explore CRM & Business Software",
      },
      {
        id: "hotel-web",
        category: "Direct Bookings",
        title: "Hospitality Website & Google Discovery",
        summary:
          "Editorial property website showcasing rooms, banquet spaces, dining, Google Maps integration, and direct WhatsApp reservation enquiries.",
        capabilities: [
          "Dedicated room & suite showcases with gallery",
          "Direct booking enquiry form and WhatsApp concierge button",
          "Google Business Profile & Maps pin optimisation",
          "Admin panel to update seasonal tariff packages",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
      {
        id: "hotel-app",
        category: "Guest Experience",
        title: "Custom Guest & Concierge Mobile App",
        summary:
          "Optional Android & iOS companion app allowing guests to browse local experiences, submit room service requests, and receive stay updates.",
        capabilities: [
          "Booking confirmation and check-in alerts",
          "Direct in-stay service and housekeeping requests",
          "Property amenities and local city guide",
          "Play Store and App Store publishing support",
        ],
        serviceHref: "/services/mobile-app-development",
        serviceLabel: "Explore Mobile App Development",
      },
    ],
    workflows: [
      {
        id: "hotel-direct-stay",
        title: "Direct Property Search to Front-Desk Check-In",
        context: "Conceptual hospitality workflow connecting direct guests with property operations",
        steps: [
          {
            label: "01",
            role: "Traveller",
            action: "Finds hotel on Google Maps, inspects suite photos on the property website, and sends a direct WhatsApp enquiry.",
          },
          {
            label: "02",
            role: "Front Desk / PMS",
            action: "Confirms room dates, logs reservation in Hotel Management System, and triggers booking confirmation.",
          },
          {
            label: "03",
            role: "Housekeeping",
            action: "Receives room preparation schedule and marks suite ready inside the staff interface.",
          },
          {
            label: "04",
            role: "Checkout Desk",
            action: "Compiles room tariff and dining/add-on charges into a clean final folio receipt.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Stronger Direct Enquiry Channel",
        desc: "Encourage guests to contact and book with your front desk directly via web, Maps, and WhatsApp.",
      },
      {
        title: "Synchronised Housekeeping & Reception",
        desc: "Replace radio calls and paper slips with real-time room status visibility.",
      },
      {
        title: "Polished Hospitality Presentation",
        desc: "Give your rooms, banquets, and dining venues an authoritative digital showcase.",
      },
      {
        title: "Reliable Ongoing Support",
        desc: "Front-desk staff training plus 3 months of free maintenance included at launch.",
      },
    ],
    relatedProducts: [
      {
        slug: "lily-ai",
        name: "Lily AI",
        tag: "AI Voice Assistant Concept",
        relevance:
          "Illustrates multilingual conversational guest enquiry handling around room availability, check-in timings, and property amenities.",
        statusNote: "Internal NEURALQORE product in development — conceptual voice UI.",
        href: "/products/lily-ai",
      },
    ],
    ctaHeadline: "Upgrade how guests discover and book your property.",
    ctaDescription:
      "Schedule a consultation in Varanasi or online to scope a direct booking website or complete Hotel Management System.",
  },
  {
    slug: "schools-coaching-centres",
    routeSlug: "education",
    href: "/industries/education",
    name: "Schools & Coaching Centres",
    shortName: "Education",
    categoryGroup: "Education",
    source: "local-brochure",
    summary:
      "Institutional management, student lead capture, follow-ups, portals, and parent/student communication.",
    image: "/images/nq-industry-education.jpg",
    imageAlt:
      "Modern quiet academic building hall with architectural timber, daylight, and study alcoves",
    heroVariant: "split-right",
    heroTag: "Sector 05 · Education & Coaching",
    heroHeadline: "Structured Admissions, Portals & Operations for",
    heroAccent: "Schools & Coaching Centres.",
    heroDescription:
      "Turn fragmented admission registers and parent enquiries into streamlined school management systems, counsellor follow-up CRMs, structured course websites, and login-protected student portals.",
    seoTitle: "School Management Systems, Admission CRM & Coaching Portals",
    seoDescription:
      "Institutional school and coaching centre websites, student admission CRM, fee and attendance software, and user portals built by NEURALQORE.",
    primaryContactService: "crm-erp-business-software",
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
    recommendedSolutions: [
      "School Management System",
      "Basic CRM",
      "Custom Web Portal",
    ],
    serviceLinks: [
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    detailedChallenges: [
      {
        title: "Peak-Season Admission Enquiry Drop-Offs",
        detail:
          "Walking-in parents, phone callers, and social media enquiries fill handwritten diaries that counsellors struggle to follow up on consistently.",
        operationalImpact: "Qualified prospective enrollments slipping away unnoticed.",
      },
      {
        title: "Fragmented Fee, Batch & Staff Registers",
        detail:
          "Managing class schedules, fee installments, faculty details, and student records across disconnected sheets slows office administration.",
        operationalImpact: "Hours spent cross-checking fee receipts and attendance records manually.",
      },
      {
        title: "Repeated Basic Questions from Parents",
        detail:
          "Offices field dozens of identical calls daily regarding batch timings, admission criteria, and campus location.",
        operationalImpact: "Counsellors pulled away from in-depth family discussions.",
      },
    ],
    solutionCards: [
      {
        id: "edu-sms",
        category: "Institutional Platform",
        title: "School & Coaching Management System",
        summary:
          "Unified operational system organizing admissions records, batch timetables, fee billing, staff management, and daily office reporting.",
        capabilities: [
          "Student profiles and academic batch organisation",
          "Structured fee schedule tracking and billing receipts",
          "Faculty and administrative staff records",
          "Custom role-based portals with user logins",
        ],
        serviceHref: "/services/crm-erp-business-software",
        serviceLabel: "Explore CRM & Business Software",
      },
      {
        id: "edu-crm-bot",
        category: "Admissions Pipeline",
        title: "Admission Lead CRM & WhatsApp Assistant",
        summary:
          "Automatically capture prospective parent enquiries from your website and WhatsApp into a clear follow-up pipeline for admission counsellors.",
        capabilities: [
          "Every admission form and WhatsApp chat logged cleanly",
          "Counsellor assignment and reminder alerts",
          "Automated replies for course fee basics and campus timings",
          "Clear enrollment stage tracking",
        ],
        serviceHref: "/services/ai-automation",
        serviceLabel: "Explore AI & Automation",
      },
      {
        id: "edu-portal-web",
        category: "Public Presence & Portals",
        title: "Academic Website & Login Portal",
        summary:
          "Authoritative up to 12-page Business Website highlighting courses, faculty, results showcase, campus gallery, and optional notice portals.",
        capabilities: [
          "Structured syllabus and batch landing pages",
          "Easy admin panel for publishing notices and events gallery",
          "Google Maps campus location & Google Business Profile",
          "Custom student or parent login portal option",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
    ],
    workflows: [
      {
        id: "edu-admission-pipeline",
        title: "Parent Enquiry to Counsellor Follow-Up & Enrollment",
        context: "Conceptual admission workflow for schools and coaching institutes",
        steps: [
          {
            label: "01",
            role: "Parent / Student",
            action: "Explores courses on the institution website or messages the WhatsApp helpline.",
          },
          {
            label: "02",
            role: "Admission Bot & Form",
            action: "Shares batch timings and campus location, logging prospective student interest into the CRM.",
          },
          {
            label: "03",
            role: "Admission Counsellor",
            action: "Follows up via scheduled CRM reminders until campus visit and admission.",
          },
          {
            label: "04",
            role: "Admin Office",
            action: "Enrolls student inside the School Management System with structured fee schedule setup.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Zero Lost Admission Enquiries",
        desc: "Keep every website, walk-in, and WhatsApp enquiry organised until counsellors close the loop.",
      },
      {
        title: "Faster Fee & Record Administration",
        desc: "Give office staff clean digital records instead of paging through annual fee notebooks.",
      },
      {
        title: "Clear Digital Identity for Parents",
        desc: "Make course details, batch options, and campus notices easy to trust on smartphones.",
      },
      {
        title: "Office Staff Training Included",
        desc: "Hands-on training for counsellors and administrative teams ahead of launch.",
      },
    ],
    ctaHeadline: "Organise your admissions, portals, and campus workflows.",
    ctaDescription:
      "Share your school or coaching institute size and workflow needs to get a tailored roadmap and fixed quote.",
  },
  {
    slug: "real-estate-sales-teams",
    routeSlug: "real-estate-sales-teams",
    href: "/industries/real-estate-sales-teams",
    name: "Real Estate & Sales Teams",
    shortName: "Sales & Real Estate",
    categoryGroup: "Professional Services",
    source: "local-brochure",
    summary:
      "Centralised lead pipelines, automated reminders, and property showcase websites so no enquiry is missed.",
    image: "/images/nq-industry-realestate.jpg",
    imageAlt:
      "Architectural sunlit real estate sales studio interior overlooking calm urban skyline",
    heroVariant: "editorial-left",
    heroTag: "Sector 06 · Property & Field Sales",
    heroHeadline: "Centralised Pipelines & Instant Follow-Ups for",
    heroAccent: "Real Estate & Sales Teams.",
    heroDescription:
      "Stop losing property leads inside personal phones and notebooks. NEURALQORE builds practical CRMs tailored to site-visit pipelines, 24/7 WhatsApp qualification chatbots, and high-trust project showcase websites.",
    seoTitle: "CRM Software, Property Showcase Websites & WhatsApp Bots for Real Estate",
    seoDescription:
      "Centralised real estate CRM, automated follow-up reminders, property websites with Google Maps, and 24/7 WhatsApp lead chatbots by NEURALQORE.",
    primaryContactService: "crm-erp-business-software",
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
    recommendedSolutions: [
      "Basic / Custom CRM",
      "Business Website",
      "WhatsApp Chatbot",
    ],
    serviceLinks: [
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Website Development", href: "/services/website-development" },
    ],
    detailedChallenges: [
      {
        title: "Scattered Leads Across Personal Agent Phones",
        detail:
          "When brokers and executives track calls independently on WhatsApp and note pads, management has zero visibility into active prospects.",
        operationalImpact: "Unfollowed callbacks and lost site-visit momentum.",
      },
      {
        title: "Slow Evening & Weekend Prospect Responses",
        detail:
          "Property buyers frequently browse plots, flats, or commercial spaces after work hours when offices are closed.",
        operationalImpact: "Warm buyers move to competing listings before morning callbacks.",
      },
      {
        title: "Missing Structured Site-Visit Reporting",
        detail:
          "Sales leaders lack a clean daily view of enquiries received, site visits completed, and pending negotiations across developments.",
        operationalImpact: "Decisions rely on manual evening phone check-ins.",
      },
    ],
    solutionCards: [
      {
        id: "realestate-crm",
        category: "Lead Control",
        title: "Basic or Custom Sales & Property CRM",
        summary:
          "A straightforward lead and follow-up hub designed around site visits, budget filters, agent assignment, and status stages.",
        capabilities: [
          "Centralised enquiry capture from site, web, and campaigns",
          "Automated callback and site-visit reminders",
          "Agent ownership and daily summary reporting",
          "Custom fields mapped to your project inventory",
        ],
        serviceHref: "/services/crm-erp-business-software",
        serviceLabel: "Explore CRM & Business Software",
      },
      {
        id: "realestate-bot",
        category: "24/7 Lead Qualification",
        title: "WhatsApp & Web Property Assistant",
        summary:
          "Collects buyer location preference, budget range, and preferred callback slot instantly around the clock — syncing straight to your CRM.",
        capabilities: [
          "Instant replies outside working hours and weekends",
          "Automated collection of requirement & contact details",
          "Location pin and brochure sharing on WhatsApp",
          "Direct CRM lead creation for morning agent outreach",
        ],
        serviceHref: "/services/ai-automation",
        serviceLabel: "Explore AI & Automation",
      },
      {
        id: "realestate-web",
        category: "Project Presentation",
        title: "Project & Developer Showcase Website",
        summary:
          "Clean multi-project website featuring floor-plan galleries, neighbourhood Maps integration, and direct callback request forms.",
        capabilities: [
          "Dedicated pages per residential or commercial site",
          "Interactive Google Maps pin & nearby landmark context",
          "Admin panel for updating unit availability & photos",
          "Fast mobile experience for ad and social traffic",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
    ],
    workflows: [
      {
        id: "realestate-visit-cycle",
        title: "Late-Evening Enquiry to Scheduled Site Visit",
        context: "Conceptual workflow preventing weekend or after-hours lead loss",
        steps: [
          {
            label: "01",
            role: "Property Buyer",
            action: "Clicks WhatsApp on a project showcase page at 9:30 PM asking about 3BHK / plot options.",
          },
          {
            label: "02",
            role: "WhatsApp Assistant",
            action: "Replies immediately with project overview, shares Google Maps location pin, and captures preferred visit time.",
          },
          {
            label: "03",
            role: "Sales CRM",
            action: "Logs qualified buyer record automatically and schedules reminder task for the assigned agent.",
          },
          {
            label: "04",
            role: "Sales Executive",
            action: "Calls with complete requirement context in the morning and confirms the site visit.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Every Lead Accounted For",
        desc: "Eliminate lost phone numbers across personal notebooks and individual agent chats.",
      },
      {
        title: "Immediate Buyer Acknowledgment",
        desc: "Respond around the clock with helpful project information even when sales executives are on-site.",
      },
      {
        title: "Cleaner Management Oversight",
        desc: "Review pipeline health, site visits, and agent follow-ups without manual spreadsheet compilation.",
      },
      {
        title: "Tailored Field Simplicity",
        desc: "Designed for fast mobile adoption by busy sales teams rather than bloated enterprise software.",
      },
    ],
    relatedProducts: [
      {
        slug: "lily-ai",
        name: "Lily AI",
        tag: "AI Voice Assistant Concept",
        relevance:
          "Explores conversational voice-first interaction for screening inbound buyer enquiries and routing property follow-up steps cleanly.",
        statusNote: "Internal NEURALQORE product in development — conceptual voice UI.",
        href: "/products/lily-ai",
      },
    ],
    ctaHeadline: "Give your sales team a system that never drops a lead.",
    ctaDescription:
      "Discuss your projects and sales team size with NEURALQORE for a practical CRM, WhatsApp automation, and fixed quote.",
  },
  {
    slug: "food-restaurants-delivery",
    routeSlug: "food-restaurants-delivery",
    href: "/industries/food-restaurants-delivery",
    name: "Food, Restaurants & Delivery",
    shortName: "Food & Delivery",
    categoryGroup: "Hospitality",
    source: "enterprise",
    summary:
      "Customer and delivery partner apps, restaurant dashboards, live tracking, and payment integration.",
    image: "/images/project-food-delivery.jpg",
    imageAlt:
      "Modern mobile food ordering interface and restaurant operations workflow",
    heroVariant: "cinema-banner",
    heroTag: "Sector 07 · Dining & Delivery",
    heroHeadline: "Direct Ordering Apps & Live Kitchen Workflows for",
    heroAccent: "Food, Restaurants & Delivery.",
    heroDescription:
      "Connect hungry customers, kitchen order stations, and delivery riders inside unified mobile apps and restaurant management dashboards — featuring integrated payments, order notifications, and live delivery status.",
    seoTitle: "Food Delivery Apps & Restaurant Management Software | NEURALQORE",
    seoDescription:
      "Customer ordering apps, delivery partner workflows, live tracking, UPI/card payment integration, and restaurant dashboards engineered by NEURALQORE.",
    primaryContactService: "mobile-app-development",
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
    recommendedSolutions: [
      "Advanced Mobile App",
      "Restaurant Management",
      "Food Delivery Ecosystem",
    ],
    serviceLinks: [
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "CRM, ERP & Business Software", href: "/services/crm-erp-business-software" },
      { label: "Website Development", href: "/services/website-development" },
    ],
    detailedChallenges: [
      {
        title: "Real-Time Order, Kitchen & Rider Sync",
        detail:
          "Phone orders, dine-in tickets, and dispatch riders quickly desynchronise during rush hours without one live operational queue.",
        operationalImpact: "Order mix-ups, late dispatches, and impatient customer support calls.",
      },
      {
        title: "Keeping Repeat Diners on Direct Channels",
        detail:
          "Relying exclusively on third-party delivery apps makes it hard to build direct repeat loyalty and direct menu promos.",
        operationalImpact: "Limited customer ownership and high recurring platform fees.",
      },
      {
        title: "Consolidated Daily Sales Reconciliation",
        detail:
          "Reconciling cash-on-delivery, UPI payments, online card settlements, and menu availability manually every night is tedious.",
        operationalImpact: "Time-consuming closing routines for owners and managers.",
      },
    ],
    solutionCards: [
      {
        id: "food-mobile-apps",
        category: "Ordering & Dispatch Apps",
        title: "Customer & Delivery Partner Mobile Apps",
        summary:
          "Android and iOS ordering experience paired with dedicated delivery partner views, live tracking updates, push notifications, and integrated checkouts.",
        capabilities: [
          "Intuitive digital menu, add-ons, and cart flow",
          "Delivery partner app interface & status tracking",
          "Order alerts via real-time push notifications",
          "Google Play Store and Apple App Store publishing support",
        ],
        serviceHref: "/services/mobile-app-development",
        serviceLabel: "Explore Mobile App Development",
      },
      {
        id: "food-dashboard",
        category: "Kitchen & Store Control",
        title: "Restaurant Management & Billing Suite",
        summary:
          "Live ticket queue, menu availability toggles, outlet inventory basics, and daily payment reconciliation in one streamlined web dashboard.",
        capabilities: [
          "Live incoming order status transitions",
          "Menu item availability and pricing controls",
          "Consolidated UPI / card and cash summaries",
          "Multi-outlet or central kitchen reporting ready",
        ],
        serviceHref: "/services/crm-erp-business-software",
        serviceLabel: "Explore CRM & Business Software",
      },
      {
        id: "food-web",
        category: "Web Ordering & Local Search",
        title: "Direct Ordering Website & Maps Visibility",
        summary:
          "Fast mobile ordering site paired with Google Business Profile setup so local diners searching cuisine find your outlet first.",
        capabilities: [
          "Browser-based ordering without requiring app install",
          "Google Maps outlet directions & table enquiry link",
          "Free Google Business Profile setup on website builds",
          "Easy menu banner updates via admin panel",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
    ],
    workflows: [
      {
        id: "food-order-dispatch",
        title: "Direct Order Checkout to Doorstep Delivery",
        context: "Conceptual multi-role delivery workflow unifying customer, kitchen, and rider",
        steps: [
          {
            label: "01",
            role: "Customer App / Web",
            action: "Selects dishes, customises preferences, and completes UPI or card payment.",
          },
          {
            label: "02",
            role: "Restaurant Dashboard",
            action: "Alerts kitchen immediately; staff confirm preparation stage with estimated handoff timing.",
          },
          {
            label: "03",
            role: "Delivery Partner App",
            action: "Receives pickup cue and updates live en-route milestones back to the customer.",
          },
          {
            label: "04",
            role: "Owner Summary",
            action: "Automatically logs completed delivery and payment method into daily closing totals.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Direct Customer Relationship",
        desc: "Notify loyal diners directly about new menus and direct ordering perks via your own branded app or site.",
      },
      {
        title: "Calmer Rush-Hour Dispatch",
        desc: "Keep kitchen staff, riders, and customers aligned on the exact state of every active order.",
      },
      {
        title: "Simplified Closing Accounts",
        desc: "View UPI, card, and cash transactions cleanly without late-night receipt counting.",
      },
      {
        title: "Store Publishing & Launch Care",
        desc: "Includes Play Store / App Store submission handling and 3 months of free post-launch maintenance.",
      },
    ],
    ctaHeadline: "Launch a direct ordering website or full delivery app suite.",
    ctaDescription:
      "Tell NEURALQORE whether you run a single kitchen or a multi-outlet food brand — we will map a practical scope and fixed quote.",
  },
  {
    slug: "startups-freelancers-gaming",
    routeSlug: "startups-freelancers-gaming",
    href: "/industries/startups-freelancers-gaming",
    name: "Startups, Freelancers & Gaming Platforms",
    shortName: "Startups & Offices",
    categoryGroup: "Startups & Growing Businesses",
    source: "both",
    summary:
      "From lean 5-page launch sites and MVPs to high-concurrency real-time platforms and cloud backends.",
    image: "/images/cta-developer-workspace.jpg",
    imageAlt:
      "Minimalist dark architectural engineering studio workstation for software and product development",
    heroVariant: "monograph",
    heroTag: "Sector 08 · Startups, Digital Offices & Platforms",
    heroHeadline: "Lean Launches to High-Concurrency Systems for",
    heroAccent: "Startups, Freelancers & Platforms.",
    heroDescription:
      "Whether you are an independent consultant needing a fast 5-page launch site or a startup engineering a high-concurrency mobile platform and cloud backend — NEURALQORE pairs disciplined full-stack craftsmanship with predictable milestones.",
    seoTitle: "MVP Web Portals, Mobile Apps & High-Concurrency Software | NEURALQORE",
    seoDescription:
      "Launch websites, custom database-backed web portals, cross-platform mobile apps, AI workflows, and scalable cloud architectures for startups & offices.",
    primaryContactService: "website-development",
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
    recommendedSolutions: [
      "Custom Web Portal",
      "Custom Software",
      "AI & ML Integration",
    ],
    serviceLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    detailedChallenges: [
      {
        title: "Validating Ideas Without Bloated Agency Overhead",
        detail:
          "Early-stage founders and independent professionals need fast, clean digital launches with transparent quotes rather than open-ended agency retainers.",
        operationalImpact: "Delayed go-to-market timing and stretched initial budgets.",
      },
      {
        title: "Scaling Real-Time Platforms Under Concurrency",
        detail:
          "Interactive communities and fantasy gaming platforms demand dependable API throughput, secure user accounts, and clean payment flows.",
        operationalImpact: "Performance bottlenecks when concurrent traffic spikes.",
      },
      {
        title: "Manual Onboarding & User Support Load",
        detail:
          "Lean teams cannot spare engineering hours answering repetitive onboarding queries or manually triaging contact forms.",
        operationalImpact: "Founder distraction from core product iteration.",
      },
    ],
    solutionCards: [
      {
        id: "startup-web-portal",
        category: "Web & MVPs",
        title: "Launch Sites & Custom Database Portals",
        summary:
          "Start lean with a fast 5-page launch website in 1–3 weeks or engineer a full database-backed Custom Web Portal with role-based logins and APIs.",
        capabilities: [
          "5-page Basic Website or multi-role Custom Web Portal",
          "Next.js, React, Python/FastAPI, and Node.js architectures",
          "User authentication, dashboards, and structured SQL/NoSQL data",
          "Fixed-quote milestone execution with upfront design sign-off",
        ],
        serviceHref: "/services/website-development",
        serviceLabel: "Explore Website Development",
      },
      {
        id: "startup-mobile-scale",
        category: "Mobile & High Concurrency",
        title: "Scalable Mobile Apps & Cloud Backends",
        summary:
          "Cross-platform or native Android & iOS applications engineered with real-time capabilities, secure payment integration, and cloud hosting setup.",
        capabilities: [
          "Android and iOS app engineering (4–12 week delivery scope)",
          "High-concurrency state and real-time notification pipelines",
          "Secure UPI / card payment workflows & user accounts",
          "Play Store & App Store submission support",
        ],
        serviceHref: "/services/mobile-app-development",
        serviceLabel: "Explore Mobile App Development",
      },
      {
        id: "startup-automation",
        category: "Lean Operations",
        title: "Automated Onboarding & AI Support Assistants",
        summary:
          "Deploy practical website chatbots, WhatsApp assistants, and automated report/notification triggers to keep lean offices running smoothly.",
        capabilities: [
          "Website & WhatsApp support assistants",
          "Automated form intake, qualification, and alerts",
          "Data processing and custom workflow integration",
          "Ongoing post-launch engineering maintenance",
        ],
        serviceHref: "/services/ai-automation",
        serviceLabel: "Explore AI & Automation",
      },
    ],
    workflows: [
      {
        id: "startup-mvp-launch",
        title: "Design Approval to Scalable Product Launch",
        context: "Conceptual milestone flow tailored for startups and growing digital offices",
        steps: [
          {
            label: "01",
            role: "Founder & Team",
            action: "Reviews scope, database flows, and approved UI designs before active coding begins.",
          },
          {
            label: "02",
            role: "Full-Stack Engineering",
            action: "Delivers core web portal, APIs, payments, or mobile modules in milestone demos.",
          },
          {
            label: "03",
            role: "Cloud & Store Launch",
            action: "Deploys domain, cloud hosting, or store listings cleanly with full administrative documentation.",
          },
          {
            label: "04",
            role: "Lifecycle Care",
            action: "Maintains uptime and post-launch iterations backed by 3 months of free support.",
          },
        ],
      },
    ],
    benefits: [
      {
        title: "Predictable Scope & Fixed Quotes",
        desc: "Move from idea to live MVP or web presence without unpredictable agency billing surprises.",
      },
      {
        title: "Modern, Maintainable Stack",
        desc: "Clean TypeScript, React, Python, Node.js, and SQL/NoSQL foundations built to grow as your product matures.",
      },
      {
        title: "One Partner Across Web, Mobile & AI",
        desc: "Avoid stitching together separate freelancers for design, backend, store submission, and automation.",
      },
      {
        title: "Direct Engineering Access",
        desc: "Collaborate directly with the people designing, coding, deploying, and supporting your platform.",
      },
    ],
    relatedProducts: [
      {
        slug: "lily-ai",
        name: "Lily AI",
        tag: "AI Voice Assistant Concept",
        relevance:
          "Demonstrates how NEURALQORE approaches conversational intelligence and human-centred AI interface design for modern software products.",
        statusNote: "Internal NEURALQORE product in development — conceptual voice UI.",
        href: "/products/lily-ai",
      },
    ],
    ctaHeadline: "Build your launch site, custom portal, or product MVP cleanly.",
    ctaDescription:
      "Share your roadmap with our team to receive a structured architecture recommendation, timeline estimate, and fixed quote.",
  },
];

export function getIndustryByRouteSlug(routeSlug: string): IndustrySector | undefined {
  return INDUSTRIES.find((sector) => sector.routeSlug === routeSlug);
}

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
