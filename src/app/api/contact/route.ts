import { NextResponse } from "next/server";
import { company } from "@/data/company";
import { getEmailConfigHelp, isEmailConfigured, sendMail } from "@/lib/email";
import { isValidEmail, isValidPhone, required } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json(
      { ok: false, message: "Unable to process this submission." },
      { status: 400 },
    );
  }

  const fullName = String(body.fullName || "");
  const companyName = String(body.companyName || "");
  const businessEmail = String(body.businessEmail || "");
  const phoneNumber = String(body.phoneNumber || "");
  const enquiryType = String(body.enquiryType || body.industry || "");
  const message = String(
    body.message || body.additionalRequirements || "",
  );
  const ingredientRequired = String(body.ingredientRequired || "");

  const errors = [
    required(fullName, "Full name"),
    required(companyName, "Company name"),
    required(businessEmail, "Business email"),
    required(phoneNumber, "Phone number"),
    required(enquiryType, "Enquiry type"),
    required(message, "Message"),
  ].filter(Boolean);

  if (!isValidEmail(businessEmail)) {
    errors.push("Enter a valid business email address.");
  }
  if (!isValidPhone(phoneNumber)) {
    errors.push("Enter a valid phone number.");
  }

  if (errors.length > 0) {
    return NextResponse.json(
      { ok: false, message: errors[0] },
      { status: 400 },
    );
  }

  if (!isEmailConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message: `${getEmailConfigHelp()} Meanwhile, please email ${company.email} directly.`,
      },
      { status: 503 },
    );
  }

  const subjectFocus = ingredientRequired || enquiryType;

  const text = [
    "New enquiry from the Mono Ingredients website",
    "",
    `Full Name: ${fullName}`,
    `Company: ${companyName}`,
    `Business Email: ${businessEmail}`,
    `Phone: ${phoneNumber}`,
    `Enquiry Type: ${enquiryType}`,
    `Ingredient / Product: ${ingredientRequired || "—"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const result = await sendMail({
    subject: `Website enquiry: ${subjectFocus}`,
    text,
    replyTo: businessEmail,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: result.error },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "Thank you. Your enquiry has been delivered to our team. We will respond shortly.",
  });
}
