import nodemailer from "nodemailer";

function env(name: string): string {
  return (process.env[name] || "").trim();
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    env("SMTP_HOST") && env("SMTP_USER") && env("SMTP_PASS"),
  );
}

export function getContactRecipient(): string {
  return env("CONTACT_EMAIL") || env("CONTACT_TO_EMAIL") || "info@monoingredients.com";
}

export function getCareersRecipient(): string {
  return env("CAREERS_EMAIL") || getContactRecipient();
}

export function getEmailConfigHelp(): string {
  return "Email delivery is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_EMAIL and CAREERS_EMAIL in your environment.";
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip control characters and cap length for safer email content. */
export function sanitizeText(value: unknown, maxLength = 5000): string {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function parseSecure(port: number): boolean {
  const raw = env("SMTP_SECURE").toLowerCase();
  if (raw === "true" || raw === "1") return true;
  if (raw === "false" || raw === "0") return false;
  return port === 465;
}

export async function sendMail(options: {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  attachments?: Array<{
    filename: string;
    content: Buffer;
    contentType?: string;
  }>;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSmtpConfigured()) {
    return { ok: false, error: getEmailConfigHelp() };
  }

  const port = Number(env("SMTP_PORT") || "587");
  const transporter = nodemailer.createTransport({
    host: env("SMTP_HOST"),
    port,
    secure: parseSecure(port),
    auth: {
      user: env("SMTP_USER"),
      pass: env("SMTP_PASS"),
    },
  });

  const from =
    env("CONTACT_FROM_EMAIL") ||
    `Mono Ingredients <${env("SMTP_USER")}>`;

  try {
    await transporter.sendMail({
      from,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
      replyTo: options.replyTo,
      attachments: options.attachments,
    });
    return { ok: true };
  } catch (error) {
    console.error("Email send failed:", error instanceof Error ? error.message : "unknown error");
    return {
      ok: false,
      error:
        "We could not deliver your message due to a mail server error. Please try again later or email us directly.",
    };
  }
}

export function buildEnquiryHtml(rows: Array<{ label: string; value: string }>): string {
  const bodyRows = rows
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e8e2d6;color:#5c6356;font-size:13px;width:180px;vertical-align:top;">${escapeHtml(row.label)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e8e2d6;color:#252820;font-size:14px;white-space:pre-wrap;">${escapeHtml(row.value || "—")}</td>
      </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f5f0e8;font-family:Segoe UI,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e0d6c4;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:#102b1c;color:#f5f0e8;font-size:18px;font-weight:600;">
          Mono Ingredients website enquiry
        </td>
      </tr>
      <tr>
        <td style="padding:8px 12px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${bodyRows}</table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px;color:#5c6356;font-size:12px;">
          Sent from the Mono Ingredients website contact form.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildCareersHtml(rows: Array<{ label: string; value: string }>): string {
  const bodyRows = rows
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e8e2d6;color:#5c6356;font-size:13px;width:180px;vertical-align:top;">${escapeHtml(row.label)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e8e2d6;color:#252820;font-size:14px;white-space:pre-wrap;">${escapeHtml(row.value || "—")}</td>
      </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f5f0e8;font-family:Segoe UI,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e0d6c4;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:#102b1c;color:#f5f0e8;font-size:18px;font-weight:600;">
          Mono Ingredients careers application
        </td>
      </tr>
      <tr>
        <td style="padding:8px 12px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${bodyRows}</table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px;color:#5c6356;font-size:12px;">
          Resume is attached when provided. Reply directly to the candidate email.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
