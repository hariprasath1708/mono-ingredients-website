import { NextResponse } from "next/server";
import {
  buildCareersHtml,
  getCareersRecipient,
  getEmailConfigHelp,
  isSmtpConfigured,
  sanitizeText,
  sendMail,
} from "@/lib/email";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const ALLOWED_RESUME: Record<
  string,
  { mime: string[]; label: string }
> = {
  ".pdf": {
    mime: ["application/pdf", "application/x-pdf", "application/octet-stream"],
    label: "PDF",
  },
  ".doc": {
    mime: ["application/msword", "application/doc", "application/octet-stream"],
    label: "DOC",
  },
  ".docx": {
    mime: [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/octet-stream",
    ],
    label: "DOCX",
  },
};

function jsonError(message: string, status: number, fieldErrors?: Record<string, string>) {
  return NextResponse.json(
    { ok: false, error: message, fieldErrors: fieldErrors ?? null },
    { status },
  );
}

function getExtension(filename: string): string {
  const match = filename.toLowerCase().match(/\.[a-z0-9]+$/);
  return match ? match[0] : "";
}

export async function POST(request: Request) {
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return jsonError("Invalid form submission.", 400);
  }

  // Honeypot
  if (sanitizeText(formData.get("website"), 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = sanitizeText(formData.get("name"), 120);
  const email = sanitizeText(formData.get("email"), 200).toLowerCase();
  const phone = sanitizeText(formData.get("phone"), 40);
  const position = sanitizeText(formData.get("position"), 160);
  const experience = sanitizeText(formData.get("experience"), 120);
  const coverLetter = sanitizeText(formData.get("coverLetter") ?? formData.get("message"), 5000);
  const resume = formData.get("resume");

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Full name is required.";
  if (!email) fieldErrors.email = "Email is required.";
  else if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email address.";
  if (!phone) fieldErrors.phone = "Phone number is required.";
  if (!position) fieldErrors.position = "Please select or enter a position.";
  if (!coverLetter) fieldErrors.coverLetter = "Cover letter / message is required.";
  else if (coverLetter.length < 20) {
    fieldErrors.coverLetter = "Please share a bit more detail (at least 20 characters).";
  }

  let resumeAttachment:
    | { filename: string; content: Buffer; contentType: string }
    | undefined;

  if (!(resume instanceof File) || resume.size === 0) {
    fieldErrors.resume = "Please upload your resume (PDF, DOC or DOCX, max 5 MB).";
  } else {
    const ext = getExtension(resume.name);
    const allowed = ALLOWED_RESUME[ext];
    if (!allowed) {
      fieldErrors.resume = "Resume must be a PDF, DOC or DOCX file.";
    } else if (resume.size > MAX_RESUME_BYTES) {
      fieldErrors.resume = "Resume must be 5 MB or smaller.";
    } else {
      const mime = (resume.type || "").toLowerCase();
      // Empty MIME is allowed (some browsers omit it); reject clearly wrong types.
      if (mime && !allowed.mime.includes(mime)) {
        fieldErrors.resume = `Invalid resume file type. Expected ${allowed.label}.`;
      }

      if (!fieldErrors.resume) {
        const buffer = Buffer.from(await resume.arrayBuffer());
        const safeName =
          sanitizeText(resume.name, 180).replace(/[^\w.\- ()[\]]+/g, "_") ||
          `resume${ext}`;
        resumeAttachment = {
          filename: safeName,
          content: buffer,
          contentType: mime || allowed.mime[0],
        };
      }
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return jsonError("Please correct the highlighted fields.", 400, fieldErrors);
  }

  if (!isSmtpConfigured()) {
    console.error("Careers API: SMTP is not configured.");
    return jsonError(getEmailConfigHelp(), 503);
  }

  const rows = [
    { label: "Full Name", value: name },
    { label: "Email", value: email },
    { label: "Phone Number", value: phone },
    { label: "Position Interested In", value: position },
    { label: "Experience", value: experience },
    { label: "Cover Letter / Message", value: coverLetter },
    {
      label: "Resume",
      value: resumeAttachment ? resumeAttachment.filename : "Not attached",
    },
  ];

  const text = rows.map((row) => `${row.label}: ${row.value || "—"}`).join("\n");

  const result = await sendMail({
    to: getCareersRecipient(),
    subject: `Careers application: ${position || "Open role"} — ${name}`,
    text,
    html: buildCareersHtml(rows),
    replyTo: email,
    attachments: resumeAttachment ? [resumeAttachment] : undefined,
  });

  if (!result.ok) {
    return jsonError(result.error, 502);
  }

  console.info("Careers application delivered for:", email);
  return NextResponse.json({
    ok: true,
    message: "Thank you. Your application has been sent successfully. Our team will be in touch.",
  });
}
