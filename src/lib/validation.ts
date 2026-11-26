const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (!PHONE_RE.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function required(value: string, label: string): string | null {
  if (!value.trim()) return `${label} is required.`;
  return null;
}

export const ALLOWED_RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

export function isAllowedResume(file: File): string | null {
  const name = file.name.toLowerCase();
  const hasExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => name.endsWith(ext));
  if (!hasExt) {
    return "Resume must be a PDF or Word document (.pdf, .doc, .docx).";
  }
  if (file.size > MAX_RESUME_BYTES) {
    return "Resume file must be 5 MB or smaller.";
  }
  if (file.type && !ALLOWED_RESUME_TYPES.includes(file.type as (typeof ALLOWED_RESUME_TYPES)[number])) {
    // Some browsers leave type empty; extension check above still applies.
    if (file.type !== "") {
      return "Unsupported resume file type.";
    }
  }
  return null;
}
