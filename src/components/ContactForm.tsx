"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckSquare, Copy, Check, Send } from "lucide-react";

const SERVICE_OPTIONS = [
  { value: "website-development", label: "Website Development (Basic, Business, E-commerce, Portal)" },
  { value: "mobile-app-development", label: "Mobile App Development (Android / iOS)" },
  { value: "crm-business-software", label: "CRM, ERP & Business Management Software" },
  { value: "ai-automation", label: "AI & Automation (WhatsApp Chatbot, AI Assistant)" },
  { value: "digital-marketing", label: "Digital Marketing, Local SEO & Support" },
  { value: "lily-ai", label: "Product Inquiry — Lily AI" },
  { value: "medbridge", label: "Product Inquiry — MedBridge" },
  { value: "general-consultation", label: "General Free Consultation" },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  siteVisit: boolean;
  description: string;
}

interface ValidatedSummary {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget?: string;
  siteVisit?: boolean;
  description: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,19}$/;

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initialService =
    searchParams.get("service") || searchParams.get("product") || "website-development";
  const matchedInitial = SERVICE_OPTIONS.some((o) => o.value === initialService)
    ? initialService
    : "general-consultation";

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    service: matchedInitial,
    budget: "",
    siteVisit: false,
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pendingDelivery, setPendingDelivery] = useState<{
    message: string;
    summary: ValidatedSummary;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function validateClient(): Record<string, string> {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!PHONE_REGEX.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!form.service) {
      next.service = "Please select a service or product.";
    }
    if (form.description.trim().length < 15) {
      next.description = "Please describe your project requirements (at least 15 characters).";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);
    setPendingDelivery(null);

    const clientErrors = validateClient();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.status === 400 && data.errors) {
        setErrors(data.errors);
        setServerError(data.message || "Please fix the highlighted fields.");
      } else if (data.deliveryStatus === "pending_integration" && data.submittedSummary) {
        setPendingDelivery({
          message: data.message,
          summary: data.submittedSummary,
        });
      } else if (!response.ok) {
        setServerError(data.message || "Unable to validate request right now.");
      }
    } catch {
      setServerError("Network error while validating your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopySummary() {
    if (!pendingDelivery) return;
    const s = pendingDelivery.summary;
    const serviceLabel =
      SERVICE_OPTIONS.find((opt) => opt.value === s.service)?.label ?? s.service;
    const text = [
      `NEURALQORE Project Enquiry`,
      `Name: ${s.name}`,
      `Email: ${s.email}`,
      `Phone: ${s.phone}`,
      `Service/Product: ${serviceLabel}`,
      `Budget (Optional): ${s.budget || "Not specified"}`,
      `Varanasi Site Visit Requested: ${s.siteVisit ? "Yes" : "No"}`,
      `Project Description: ${s.description}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="nq-glass rounded-2xl p-6 sm:p-8 md:p-10">
      <div className="mb-7">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#22C7D6] block mb-2">
          Project Enquiry Form
        </span>
        <h2 className="text-[24px] md:text-[28px] font-display font-light text-[#EAF2F6] mb-2">
          Request a Free Consultation &amp; Fixed Quote
        </h2>
        <p className="text-[14px] text-[#8BA7BA]">
          Share what your business needs — we provide clear scope, realistic timelines, and transparent pricing with no hidden charges.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="nq-name" className="block text-[12px] font-mono uppercase tracking-wider text-[#EAF2F6] mb-2">
              Full Name *
            </label>
            <input
              id="nq-name"
              name="name"
              type="text"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "nq-name-error" : undefined}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name or business owner name"
              className="w-full rounded-lg bg-[#061322]/90 border border-[rgba(34,199,214,0.22)] px-4 py-3 text-[14px] text-[#EAF2F6] placeholder:text-[#8BA7BA]/50 focus:outline-none focus:border-[#22C7D6]"
            />
            {errors.name && (
              <p id="nq-name-error" role="alert" className="nq-appear mt-1.5 text-[12px] text-amber-300">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="nq-email" className="block text-[12px] font-mono uppercase tracking-wider text-[#EAF2F6] mb-2">
              Email Address *
            </label>
            <input
              id="nq-email"
              name="email"
              type="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "nq-email-error" : undefined}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className="w-full rounded-lg bg-[#061322]/90 border border-[rgba(34,199,214,0.22)] px-4 py-3 text-[14px] text-[#EAF2F6] placeholder:text-[#8BA7BA]/50 focus:outline-none focus:border-[#22C7D6]"
            />
            {errors.email && (
              <p id="nq-email-error" role="alert" className="nq-appear mt-1.5 text-[12px] text-amber-300">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="nq-phone" className="block text-[12px] font-mono uppercase tracking-wider text-[#EAF2F6] mb-2">
              Phone / WhatsApp Number *
            </label>
            <input
              id="nq-phone"
              name="phone"
              type="tel"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "nq-phone-error" : undefined}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 00000 00000"
              className="w-full rounded-lg bg-[#061322]/90 border border-[rgba(34,199,214,0.22)] px-4 py-3 text-[14px] text-[#EAF2F6] placeholder:text-[#8BA7BA]/50 focus:outline-none focus:border-[#22C7D6]"
            />
            {errors.phone && (
              <p id="nq-phone-error" role="alert" className="nq-appear mt-1.5 text-[12px] text-amber-300">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="nq-budget" className="block text-[12px] font-mono uppercase tracking-wider text-[#EAF2F6] mb-2">
              Estimated Budget (Optional)
            </label>
            <input
              id="nq-budget"
              name="budget"
              type="text"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              placeholder="Optional — or request a fixed quote"
              className="w-full rounded-lg bg-[#061322]/90 border border-[rgba(34,199,214,0.22)] px-4 py-3 text-[14px] text-[#EAF2F6] placeholder:text-[#8BA7BA]/50 focus:outline-none focus:border-[#22C7D6]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="nq-service" className="block text-[12px] font-mono uppercase tracking-wider text-[#EAF2F6] mb-2">
            Service or Product Interest *
          </label>
          <select
            id="nq-service"
            name="service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "nq-service-error" : undefined}
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-lg bg-[#061322]/90 border border-[rgba(34,199,214,0.22)] px-4 py-3 text-[14px] text-[#EAF2F6] focus:outline-none focus:border-[#22C7D6]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#061322] text-[#EAF2F6]">
                {opt.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="nq-service-error" role="alert" className="nq-appear mt-1.5 text-[12px] text-amber-300">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="nq-description" className="block text-[12px] font-mono uppercase tracking-wider text-[#EAF2F6] mb-2">
            Project Description *
          </label>
          <textarea
            id="nq-description"
            name="description"
            rows={4}
            required
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "nq-description-error" : undefined}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Tell us what you sell or run (shop, hotel, clinic, school, enterprise) and what you want to build..."
            className="w-full rounded-lg bg-[#061322]/90 border border-[rgba(34,199,214,0.22)] px-4 py-3 text-[14px] text-[#EAF2F6] placeholder:text-[#8BA7BA]/50 focus:outline-none focus:border-[#22C7D6]"
          />
          {errors.description && (
            <p id="nq-description-error" role="alert" className="nq-appear mt-1.5 text-[12px] text-amber-300">
              {errors.description}
            </p>
          )}
        </div>

        <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
          <input
            type="checkbox"
            checked={form.siteVisit}
            onChange={(e) => setForm({ ...form, siteVisit: e.target.checked })}
            className="mt-1 h-4 w-4 rounded border-[rgba(34,199,214,0.4)] bg-[#061322] accent-[#0E849A]"
          />
          <span className="text-[13.5px] text-[#8BA7BA]">
            Request a <strong className="text-[#EAF2F6] font-medium">free in-person site visit</strong> in Varanasi (optional).
          </span>
        </label>

        {serverError && (
          <div role="alert" className="nq-appear rounded-xl border border-amber-400/40 bg-amber-950/30 p-4 flex items-start gap-3 text-[13.5px] text-amber-200">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        {pendingDelivery && (
          <div className="nq-appear rounded-xl border border-[#22C7D6]/45 bg-[#061322]/90 p-5 space-y-3">
            <div className="flex items-start gap-3 text-[#22C7D6]">
              <CheckSquare className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em]">
                  Validation Passed — Delivery Integration Pending
                </div>
                <p className="text-[13.5px] text-[#EAF2F6]/90 mt-1 leading-relaxed">
                  {pendingDelivery.message}
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(34,199,214,0.14)]">
              <span className="text-[12px] font-mono text-[#8BA7BA]">
                Enquiry validated for {pendingDelivery.summary.name} ({pendingDelivery.summary.email})
              </span>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] px-3.5 py-2 rounded-md bg-[#0B2239] border border-[rgba(34,199,214,0.28)] text-[#22C7D6] hover:bg-[#12314F] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied Brief" : "Copy Validated Brief"}</span>
              </button>
            </div>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="nq-btn-luxury inline-flex items-center justify-center gap-2.5 text-[12px] font-semibold tracking-[0.15em] uppercase bg-[#0E849A] text-white px-8 py-4 rounded-md hover:bg-[#14A3BA] disabled:opacity-60 transition-all duration-200 shadow-[0_8px_24px_rgba(14,132,154,0.3)]"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? "Validating Enquiry..." : "Validate & Prepare Enquiry"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
