import { NextResponse } from "next/server";

export interface ContactSubmissionPayload {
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

function validatePayload(data: Partial<ContactSubmissionPayload>) {
  const errors: Record<string, string> = {};

  const name = (data.name ?? "").trim();
  const email = (data.email ?? "").trim();
  const phone = (data.phone ?? "").trim();
  const service = (data.service ?? "").trim();
  const description = (data.description ?? "").trim();

  if (name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!PHONE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  if (!service) {
    errors.service = "Please select a service or product.";
  }
  if (description.length < 15) {
    errors.description = "Please share at least 15 characters describing your project or goals.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      email,
      phone,
      service,
      budget: (data.budget ?? "").trim() || undefined,
      siteVisit: Boolean(data.siteVisit),
      description,
    },
  };
}

/**
 * NEURALQORE Contact Intake Route Handler
 *
 * Performs strict server-side validation. External email / WhatsApp / CRM delivery
 * is intentionally NOT connected until verified delivery credentials are provided
 * (e.g., RESEND_API_KEY, SMTP credentials, or CONTACT_WEBHOOK_URL).
 */
export async function POST(request: Request) {
  let rawBody: Partial<ContactSubmissionPayload>;
  try {
    rawBody = (await request.json()) as Partial<ContactSubmissionPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const { isValid, errors, sanitized } = validatePayload(rawBody);

  if (!isValid) {
    return NextResponse.json(
      {
        ok: false,
        validated: false,
        errors,
        message: "Please review the highlighted fields and try again.",
      },
      { status: 400 }
    );
  }

  // Delivery integration is intentionally unconfigured until approved credentials are supplied.
  return NextResponse.json(
    {
      ok: false,
      validated: true,
      deliveryStatus: "pending_integration",
      message:
        "Your enquiry passed validation, but automated email/CRM delivery is not yet connected. Please copy your enquiry summary below or wait until official contact channels are activated.",
      submittedSummary: sanitized,
    },
    { status: 503 }
  );
}
