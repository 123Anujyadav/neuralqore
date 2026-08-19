import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "700"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI Softech Solutions — Intelligent Technology • Advanced Software",
  description:
    "Full-stack IT solutions company delivering web, mobile, AI/ML, and custom software from idea to production.",
  openGraph: {
    title: "AI Softech Solutions — Intelligent Technology • Advanced Software",
    description:
      "Full-stack IT solutions company delivering web, mobile, AI/ML, and custom software from idea to production.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${instrumentSans.variable} h-full`}>
      <body className="min-h-full bg-void text-cream selection:bg-gold/20 selection:text-cream font-body">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
