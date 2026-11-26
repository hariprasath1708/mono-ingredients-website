"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  Building2,
  ChevronDown,
  Leaf,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { isValidEmail, isValidPhone, required } from "@/lib/validation";

const enquiryTypes = [
  "Ingredient Sourcing",
  "Product Availability",
  "Specifications / Quotation",
  "Partnership Enquiry",
  "General Enquiry",
] as const;

type FormState = {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  enquiryType: string;
  message: string;
  ingredientRequired: string;
  website: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const empty: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  phoneNumber: "",
  enquiryType: "",
  message: "",
  ingredientRequired: "",
  website: "",
};

export function ContactFormLoader() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product") || "";
  return <ContactForm key={product || "default"} presetProduct={product} />;
}

function ContactForm({ presetProduct = "" }: { presetProduct?: string }) {
  const [form, setForm] = useState<FormState>(() => ({
    ...empty,
    ingredientRequired: presetProduct,
    enquiryType: presetProduct ? "Product Availability" : "",
    message: presetProduct
      ? `I am enquiring about ${presetProduct}.`
      : "",
  }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const fullNameError = required(form.fullName, "Full name");
    const emailRequired = required(form.businessEmail, "Business email");
    const messageError = required(form.message, "Message");

    if (fullNameError) next.fullName = fullNameError;
    if (emailRequired) next.businessEmail = emailRequired;
    else if (!isValidEmail(form.businessEmail)) {
      next.businessEmail = "Enter a valid business email address.";
    }
    if (form.phoneNumber.trim() && !isValidPhone(form.phoneNumber)) {
      next.phoneNumber = "Enter a valid phone number.";
    }
    if (messageError) next.message = messageError;
    else if (form.message.trim().length < 10) {
      next.message = "Please provide a bit more detail (at least 10 characters).";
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
      setFeedback("Please correct the highlighted fields and try again.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName.trim(),
          email: form.businessEmail.trim(),
          company: form.companyName.trim(),
          phone: form.phoneNumber.trim(),
          enquiryType: form.enquiryType.trim(),
          productInterest: form.ingredientRequired.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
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
          if (data.fieldErrors.email) mapped.businessEmail = data.fieldErrors.email;
          if (data.fieldErrors.company) mapped.companyName = data.fieldErrors.company;
          if (data.fieldErrors.phone) mapped.phoneNumber = data.fieldErrors.phone;
          if (data.fieldErrors.enquiryType) mapped.enquiryType = data.fieldErrors.enquiryType;
          if (data.fieldErrors.productInterest) {
            mapped.ingredientRequired = data.fieldErrors.productInterest;
          }
          if (data.fieldErrors.message) mapped.message = data.fieldErrors.message;
        }
        setErrors(mapped);
        setStatus("error");
        setFeedback(
          data?.error ||
            "We could not send your enquiry. Please try again or email info@monoingredients.com.",
        );
        return;
      }

      setErrors({});
      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you. Your enquiry has been sent successfully. Our team will reply shortly.",
      );
      setForm({
        ...empty,
        ingredientRequired: presetProduct,
        enquiryType: presetProduct ? "Product Availability" : "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your enquiry. Please check your connection and try again.",
      );
    }
  }

  return (
    <form
      className="grid gap-4 md:grid-cols-2 md:gap-5"
      onSubmit={onSubmit}
      noValidate
    >
      {presetProduct ? (
        <div className="rounded-[0.9rem] border border-amber/35 bg-ivory px-4 py-3 text-sm text-charcoal md:col-span-2">
          Product context: <strong>{presetProduct}</strong>
        </div>
      ) : null}

      <div>
        <label className="field-label" htmlFor="contact-full-name">
          Full Name <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <UserRound
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="contact-full-name"
            className="input-field !pl-11"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            autoComplete="name"
            required
            disabled={status === "loading"}
          />
        </div>
        {errors.fullName ? <p className="field-error">{errors.fullName}</p> : null}
      </div>

      <div>
        <label className="field-label" htmlFor="contact-business-email">
          Business Email <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="contact-business-email"
            type="email"
            className="input-field !pl-11"
            value={form.businessEmail}
            onChange={(e) => update("businessEmail", e.target.value)}
            autoComplete="email"
            required
            disabled={status === "loading"}
          />
        </div>
        {errors.businessEmail ? (
          <p className="field-error">{errors.businessEmail}</p>
        ) : null}
      </div>

      <div>
        <label className="field-label" htmlFor="contact-company-name">
          Company Name
        </label>
        <div className="relative">
          <Building2
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="contact-company-name"
            className="input-field !pl-11"
            value={form.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            autoComplete="organization"
            disabled={status === "loading"}
          />
        </div>
        {errors.companyName ? (
          <p className="field-error">{errors.companyName}</p>
        ) : null}
      </div>

      <div>
        <label className="field-label" htmlFor="contact-phone-number">
          Phone Number
        </label>
        <div className="relative">
          <Phone
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="contact-phone-number"
            type="tel"
            className="input-field !pl-11"
            value={form.phoneNumber}
            onChange={(e) => update("phoneNumber", e.target.value)}
            autoComplete="tel"
            disabled={status === "loading"}
          />
        </div>
        {errors.phoneNumber ? (
          <p className="field-error">{errors.phoneNumber}</p>
        ) : null}
      </div>

      <div>
        <label className="field-label" htmlFor="contact-enquiry-type">
          Enquiry Type
        </label>
        <div className="relative">
          <select
            id="contact-enquiry-type"
            className="select-field appearance-none !pr-11"
            value={form.enquiryType}
            onChange={(e) => update("enquiryType", e.target.value)}
            disabled={status === "loading"}
          >
            <option value="">Select enquiry type</option>
            {enquiryTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
        </div>
        {errors.enquiryType ? (
          <p className="field-error">{errors.enquiryType}</p>
        ) : null}
      </div>

      <div>
        <label className="field-label" htmlFor="contact-product-interest">
          Product / Ingredient Interest
        </label>
        <div className="relative">
          <Leaf
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-amber"
            aria-hidden
          />
          <input
            id="contact-product-interest"
            className="input-field !pl-11"
            value={form.ingredientRequired}
            onChange={(e) => update("ingredientRequired", e.target.value)}
            placeholder="e.g. Guar gum, Curcumin 95%"
            disabled={status === "loading"}
          />
        </div>
        {errors.ingredientRequired ? (
          <p className="field-error">{errors.ingredientRequired}</p>
        ) : null}
      </div>

      <div className="md:col-span-2">
        <label className="field-label" htmlFor="contact-message">
          Message <span aria-hidden>*</span>
        </label>
        <div className="relative">
          <MessageSquare
            className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-amber"
            aria-hidden
          />
          <textarea
            id="contact-message"
            className="textarea-field !pl-11"
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Share your requirements, application details or questions."
            required
            disabled={status === "loading"}
          />
        </div>
        {errors.message ? <p className="field-error">{errors.message}</p> : null}
      </div>

      <div className="honeypot" aria-hidden>
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      {status === "success" || status === "error" ? (
        <div
          className={`form-status md:col-span-2 ${
            status === "success" ? "form-status-success" : "form-status-error"
          }`}
          role="status"
        >
          {feedback}
        </div>
      ) : null}

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-6">
        <Button
          type="submit"
          variant="primary"
          disabled={status === "loading"}
          showArrow={false}
          className="min-w-[12rem]"
        >
          {status === "loading" ? "Sending…" : "Send Enquiry"}
        </Button>
        <p className="flex max-w-sm items-start gap-2 text-xs leading-relaxed text-muted md:text-right md:text-[0.8125rem]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-amber"
            aria-hidden
          />
          <span>
            Your enquiry is used only to respond to your business request.
          </span>
        </p>
      </div>
    </form>
  );
}
