import { NextResponse } from "next/server";
import { company } from "@/data/company";
import { getEmailConfigHelp, isEmailConfigured, sendMail } from "@/lib/email";
import {
  ALLOWED_RESUME_EXTENSIONS,
  isValidEmail,
  isValidPhone,
  MAX_RESUME_BYTES,
  required,
} from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid form submission." },
      { status: 400 },
    );
  }

  if (String(formData.get("website") || "").trim() !== "") {
    return NextResponse.json(
      { ok: false, message: "Unable to process this submission." },
      { status: 400 },
    );
  }

  const fullName = String(formData.get("fullName") || "");
  const email = String(formData.get("email") || "");
  const phone = String(formData.get("phone") || "");
  const positionOfInterest = String(formData.get("positionOfInterest") || "");
  const message = String(formData.get("message") || "");
  const resume = formData.get("resume");

  const errors = [
    required(fullName, "Full name"),
    required(email, "Email"),
    required(phone, "Phone"),
    required(positionOfInterest, "Position of interest"),
  ].filter(Boolean);

  if (!isValidEmail(email)) errors.push("Enter a valid email.");
  if (!isValidPhone(phone)) errors.push("Enter a valid phone number.");

  if (!(resume instanceof File) || resume.size === 0) {
    errors.push("Please upload your resume.");
  } else {
    const lower = resume.name.toLowerCase();
    const allowed = ALLOWED_RESUME_EXTENSIONS.some((ext) =>
      lower.endsWith(ext),
    );
    if (!allowed) {
      errors.push("Resume must be a PDF or Word document (.pdf, .doc, .docx).");
    }
    if (resume.size > MAX_RESUME_BYTES) {
      errors.push("Resume file must be 5 MB or smaller.");
    }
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
        message: `${getEmailConfigHelp()} Meanwhile, please email ${company.email} with your resume attached.`,
      },
      { status: 503 },
    );
  }

  const resumeFile = resume as File;
  const buffer = Buffer.from(await resumeFile.arrayBuffer());

  const text = [
    "New career enquiry from the Mono Ingredients website",
    "",
    `Full Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Position of Interest: ${positionOfInterest}`,
    "",
    "Message:",
    message || "—",
  ].join("\n");

  const result = await sendMail({
    subject: `Career enquiry: ${positionOfInterest}`,
    text,
    replyTo: email,
    attachments: [
      {
        filename: resumeFile.name,
        content: buffer,
        contentType: resumeFile.type || undefined,
      },
    ],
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
      "Thank you. Your application has been delivered to our team for future consideration.",
  });
}
