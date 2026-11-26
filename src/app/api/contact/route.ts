import { NextResponse } from "next/server";
import {
  buildEnquiryHtml,
  getContactRecipient,
  getEmailConfigHelp,
  isSmtpConfigured,
  sanitizeText,
  sendMail,
} from "@/lib/email";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactBody = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  enquiryType?: string;
  productInterest?: string;
  message?: string;
  website?: string;
};

function jsonError(message: string, status: number, fieldErrors?: Record<string, string>) {
  return NextResponse.json(
    { ok: false, error: message, fieldErrors: fieldErrors ?? null },
    { status },
  );
}

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  // Honeypot — bots fill hidden "website" field
  if (sanitizeText(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 200).toLowerCase();
  const company = sanitizeText(body.company, 160);
  const phone = sanitizeText(body.phone, 40);
  const enquiryType = sanitizeText(body.enquiryType, 80);
  const productInterest = sanitizeText(body.productInterest, 200);
  const message = sanitizeText(body.message, 5000);

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Full name is required.";
  if (!email) fieldErrors.email = "Business email is required.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email address.";
  if (!message) fieldErrors.message = "Message is required.";
  else if (message.length < 10) fieldErrors.message = "Please provide a bit more detail (at least 10 characters).";

  if (Object.keys(fieldErrors).length > 0) {
    return jsonError("Please correct the highlighted fields.", 400, fieldErrors);
  }

  if (!isSmtpConfigured()) {
    console.error("Contact API: SMTP is not configured.");
    return jsonError(getEmailConfigHelp(), 503);
  }

  const rows = [
    { label: "Full Name", value: name },
    { label: "Business Email", value: email },
    { label: "Company Name", value: company },
    { label: "Phone Number", value: phone },
    { label: "Enquiry Type", value: enquiryType },
    { label: "Product / Ingredient Interest", value: productInterest },
    { label: "Message", value: message },
  ];

  const text = rows.map((row) => `${row.label}: ${row.value || "—"}`).join("\n");

  const result = await sendMail({
    to: getContactRecipient(),
    subject: `Website enquiry from ${name}${company ? ` (${company})` : ""}`,
    text,
    html: buildEnquiryHtml(rows),
    replyTo: email,
  });

  if (!result.ok) {
    return jsonError(result.error, 502);
  }

  console.info("Contact enquiry delivered for:", email);
  return NextResponse.json({
    ok: true,
    message: "Thank you. Your enquiry has been sent successfully. Our team will reply shortly.",
  });
}
