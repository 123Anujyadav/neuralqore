import type { Metadata } from "next";
import { Geist_Mono, Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";
import MotionObserver from "@/components/motion/MotionObserver";
import { COMPANY, SITE_URL } from "@/data/company";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "600", "700"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NEURALQORE — Intelligence • Reimagined",
    template: "%s | NEURALQORE",
  },
  description:
    "Full-stack IT, AI, web, mobile, CRM, and digital solutions company in Varanasi — building websites, apps, custom software, and proprietary products including Lily AI and MedBridge.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "NEURALQORE — Intelligence • Reimagined",
    description:
      "Websites, mobile apps, custom software, CRM/ERP, AI automation, and digital growth solutions built end-to-end by NEURALQORE.",
    type: "website",
    siteName: COMPANY.name,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "NEURALQORE — Intelligence • Reimagined",
    description:
      "Websites, mobile apps, custom software, CRM/ERP, and AI systems engineered by NEURALQORE.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  slogan: COMPANY.tagline,
  description: COMPANY.summary,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/neuralqore-logo.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Varanasi",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  owns: [
    {
      "@type": "SoftwareApplication",
      name: "Lily AI",
      url: `${SITE_URL}/products/lily-ai`,
    },
    {
      "@type": "SoftwareApplication",
      name: "MedBridge",
      url: `${SITE_URL}/products/medbridge`,
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: COMPANY.name,
  url: SITE_URL,
  publisher: {
    "@type": "Organization",
    name: COMPANY.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistMono.variable} ${fraunces.variable} ${instrumentSans.variable} h-full`}
    >
      <body className="min-h-full bg-[#061322] text-[#EAF2F6] selection:bg-[#0E849A]/30 selection:text-white font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#0E849A] focus:text-white focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <SiteNavbar />
          <div id="main-content" className="min-h-screen">
            {children}
          </div>
          <SiteFooter />
          <MotionObserver />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
