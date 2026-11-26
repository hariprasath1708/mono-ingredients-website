"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  ChevronDown,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Upload,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  isAllowedResume,
  isValidEmail,
  isValidPhone,
  required,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  positionOfInterest: string;
  experience: string;
  message: string;
  website: string;
};

type FieldErrors = Partial<
  Record<keyof FormState | "resume" | "privacy", string>
>;

const empty: FormState = {
  fullName: "",
  email: "",
  phone: "",
  positionOfInterest: "",
  experience: "",
  message: "",
  website: "",
};

const positionOptions = [
  "Business Development",
  "Customer Coordination",
  "Procurement Support",
  "Operations & Logistics Coordination",
  "Marketing & Communications",
  "General / Open Application",
] as const;

const experienceOptions = [
  "Fresher / Entry level",
  "1–2 years",
  "3–5 years",
  "6–10 years",
  "10+ years",
] as const;

export function CareersForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [resume, setResume] = useState<File | null>(null);
  const [privacy, setPrivacy] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function applyResume(file: File | null) {
    setResume(file);
    if (file) {
      const resumeError = isAllowedResume(file);
      setErrors((prev) => ({
        ...prev,
        resume: resumeError || undefined,
      }));
    }
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const nameError = required(form.fullName, "Full name");
    const emailRequired = required(form.email, "Email");
    const phoneRequired = required(form.phone, "Phone");
    const positionError = required(
      form.positionOfInterest,
      "Position of interest",
    );
    const coverError = required(form.message, "Cover letter / message");

    if (nameError) next.fullName = nameError;
    if (emailRequired) next.email = emailRequired;
    else if (!isValidEmail(form.email)) next.email = "Enter a valid email.";
    if (phoneRequired) next.phone = phoneRequired;
    else if (!isValidPhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (positionError) next.positionOfInterest = positionError;
    if (coverError) next.message = coverError;
    else if (form.message.trim().length < 20) {
      next.message = "Please share a bit more detail (at least 20 characters).";
    }
    if (!resume) next.resume = "Please upload your resume.";
    else {
      const resumeError = isAllowedResume(resume);
      if (resumeError) next.resume = resumeError;
    }
    if (!privacy) {
      next.privacy = "Please confirm you agree to the privacy notice.";
    }
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields and try again.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const payload = new FormData();
      payload.append("name", form.fullName.trim());
      payload.append("email", form.email.trim());
      payload.append("phone", form.phone.trim());
      payload.append("position", form.positionOfInterest.trim());
      payload.append("experience", form.experience.trim());
      payload.append("coverLetter", form.message.trim());
      payload.append("website", form.website);
      if (resume) payload.append("resume", resume);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: payload,
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string> | null;
      } | null;

      if (!response.ok || !data?.ok) {
        const mapped: FieldErrors = {};
        if (data?.fieldErrors) {
          if (data.fieldErrors.name) mapped.fullName = data.fieldErrors.name;
          if (data.fieldErrors.email) mapped.email = data.fieldErrors.email;
          if (data.fieldErrors.phone) mapped.phone = data.fieldErrors.phone;
          if (data.fieldErrors.position) {
            mapped.positionOfInterest = data.fieldErrors.position;
          }
          if (data.fieldErrors.experience) {
            mapped.experience = data.fieldErrors.experience;
          }
          if (data.fieldErrors.coverLetter) {
            mapped.message = data.fieldErrors.coverLetter;
          }
          if (data.fieldErrors.resume) mapped.resume = data.fieldErrors.resume;
        }
        setErrors(mapped);
        setStatus("error");
        setMessage(
          data?.error ||
            "We could not send your application. Please try again or email info@monoingredients.com.",
        );
        return;
      }

      setErrors({});
      setStatus("success");
      setMessage(
        data.message ||
          "Thank you. Your application has been sent successfully. Our team will be in touch.",
      );
      setForm(empty);
      setResume(null);
      setPrivacy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      setStatus("error");
      setMessage(
        "Network error while sending your application. Please check your connection and try again.",
      );
    }
  }

  return (
    <form className="grid gap-4 md:grid-cols-2 md:gap-5" onSubmit={onSubmit} noValidate>
      <div>
        <label className="field-label" htmlFor="career-full-name">
          Full Name <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <UserRound
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="career-full-name"
            className="input-field !pl-11"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            autoComplete="name"
            placeholder="Your full name"
            required
            disabled={status === "loading"}
          />
        </div>
        {errors.fullName ? <p className="field-error">{errors.fullName}</p> : null}
      </div>

      <div>
        <label className="field-label" htmlFor="career-email">
          Email <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="career-email"
            type="email"
            className="input-field !pl-11"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            autoComplete="email"
            placeholder="you@company.com"
            required
            disabled={status === "loading"}
          />
        </div>
        {errors.email ? <p className="field-error">{errors.email}</p> : null}
      </div>

      <div>
        <label className="field-label" htmlFor="career-phone">
          Phone Number <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <Phone
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="career-phone"
            type="tel"
            className="input-field !pl-11"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            autoComplete="tel"
            placeholder="+91 …"
            required
            disabled={status === "loading"}
          />
        </div>
        {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
      </div>

      <div>
        <label className="field-label" htmlFor="career-position">
          Position Interested In <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <select
            id="career-position"
            className="select-field appearance-none !pr-11"
            value={form.positionOfInterest}
            onChange={(e) => update("positionOfInterest", e.target.value)}
            required
            disabled={status === "loading"}
          >
            <option value="" disabled>
              Select a position
            </option>
            {positionOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
        </div>
        {errors.positionOfInterest ? (
          <p className="field-error">{errors.positionOfInterest}</p>
        ) : null}
      </div>

      <div className="md:col-span-2">
        <label className="field-label" htmlFor="career-experience">
          Experience
        </label>
        <div className="relative">
          <Briefcase
            className="pointer-events-none absolute top-1/2 left-3.5 z-10 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <select
            id="career-experience"
            className="select-field appearance-none !pl-11 !pr-11"
            value={form.experience}
            onChange={(e) => update("experience", e.target.value)}
            disabled={status === "loading"}
          >
            <option value="">Select experience level</option>
            {experienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
        </div>
        {errors.experience ? (
          <p className="field-error">{errors.experience}</p>
        ) : null}
      </div>

      <div className="md:col-span-2">
        <label className="field-label" htmlFor="career-resume">
          Resume Upload <span aria-hidden>*</span>
        </label>
        <div
          className={cn(
            "flex flex-col gap-4 rounded-[1rem] border border-dashed border-[var(--line)] bg-white px-4 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-5",
            dragOver && "border-amber bg-amber/[0.04]",
            errors.resume && "border-[#9b2c2c]/55",
          )}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            const file = e.dataTransfer.files?.[0] ?? null;
            applyResume(file);
          }}
        >
          <div className="flex min-w-0 items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber/50 text-amber">
              <Upload className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-charcoal">
                {resume ? resume.name : "Choose a file or drag and drop"}
              </p>
              <p className="mt-1 text-xs text-muted">
                Accepted formats: PDF, DOC, DOCX. Maximum size: 5 MB.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <input
              ref={fileInputRef}
              id="career-resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="sr-only"
              disabled={status === "loading"}
              onChange={(e) => {
                const file = e.target.files?.[0] ?? null;
                applyResume(file);
              }}
            />
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-amber/60 bg-ivory px-4 py-2.5 text-sm text-forest transition-colors hover:border-amber hover:bg-white disabled:opacity-60"
              onClick={() => fileInputRef.current?.click()}
              disabled={status === "loading"}
            >
              Browse
            </button>
          </div>
        </div>
        {errors.resume ? <p className="field-error">{errors.resume}</p> : null}
      </div>

      <div className="md:col-span-2">
        <label className="field-label" htmlFor="career-message">
          Cover Letter / Message <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <MessageSquare
            className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-amber"
            aria-hidden
          />
          <textarea
            id="career-message"
            className="textarea-field !pl-11"
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Share a short note about your experience or interest."
            required
            disabled={status === "loading"}
          />
        </div>
        {errors.message ? <p className="field-error">{errors.message}</p> : null}
      </div>

      <div className="honeypot" aria-hidden>
        <label htmlFor="career-website">Website</label>
        <input
          id="career-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="md:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-charcoal">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--line)] text-forest accent-[var(--forest)]"
            checked={privacy}
            onChange={(e) => setPrivacy(e.target.checked)}
            disabled={status === "loading"}
          />
          <span>
            I agree that Mono Ingredients may store my details for recruitment
            purposes. View our{" "}
            <Link
              href="/contact"
              className="font-medium text-amber underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacy ? <p className="field-error">{errors.privacy}</p> : null}
      </div>

      {status === "success" || status === "error" ? (
        <div
          className={`form-status md:col-span-2 ${
            status === "success" ? "form-status-success" : "form-status-error"
          }`}
          role="status"
        >
          {message}
        </div>
      ) : null}

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-6">
        <Button
          type="submit"
          variant="primary"
          disabled={status === "loading"}
          showArrow={false}
          className="min-w-[14rem]"
        >
          {status === "loading" ? "Submitting…" : "Submit Application"}
        </Button>
        <p className="flex max-w-sm items-start gap-2 text-xs leading-relaxed text-muted md:text-right md:text-[0.8125rem]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-amber"
            aria-hidden
          />
          <span>
            Your information is secure and used only for recruitment purposes.
          </span>
        </p>
      </div>
    </form>
  );
}
