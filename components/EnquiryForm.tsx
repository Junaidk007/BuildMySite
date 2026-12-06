"use client";

import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import {
  buildProjectEnquiryMessage,
  buildWhatsAppLink,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const PACKAGE_OPTIONS = [
  "Your Online Presence",
  "E-Commerce Website",
  "Not sure",
] as const;

type PackageOption = (typeof PACKAGE_OPTIONS)[number] | "";

interface FormErrors {
  name?: string;
  businessType?: string;
  packageName?: string;
}

/**
 * Client-side enquiry form that validates inputs and opens a prefilled
 * WhatsApp message via wa.me. Listens for package pre-selection events
 * triggered by Pricing cards.
 */
export function EnquiryForm() {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [packageName, setPackageName] = useState<PackageOption>("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    const handlePackageSelect = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const selected = customEvent.detail;
      if (
        selected === "Your Online Presence" ||
        selected === "E-Commerce Website"
      ) {
        setPackageName(selected);
        setErrors((prev) => ({ ...prev, packageName: undefined }));
      }
    };

    window.addEventListener("bms:select-package", handlePackageSelect);
    return () =>
      window.removeEventListener("bms:select-package", handlePackageSelect);
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!businessType.trim()) {
      nextErrors.businessType = "Please tell us what your business does.";
    }
    if (!packageName) {
      nextErrors.packageName = "Please select a package option.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const formattedMessage = buildProjectEnquiryMessage({
      name,
      businessType,
      packageName,
      message,
    });
    const link = buildWhatsAppLink(formattedMessage);
    setSubmittedUrl(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/12 bg-[#111111] p-5 text-left sm:p-8"
    >
      <div className="space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-2 block text-sm font-medium text-[#FFFFFF]"
          >
            Name <span className="text-[#A3A3A3]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className={`w-full rounded-2xl border bg-[#0A0A0A] px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#A3A3A3] transition-colors focus:border-[#E7FD3A] focus:outline-none sm:text-sm ${
              errors.name ? "border-[#FE5139]" : "border-white/15"
            }`}
          />
          {errors.name && (
            <p
              id="enquiry-name-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#FFFFFF]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#FE5139]" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Business type */}
        <div>
          <label
            htmlFor="enquiry-business"
            className="mb-2 block text-sm font-medium text-[#FFFFFF]"
          >
            Business type <span className="text-[#A3A3A3]">*</span>
          </label>
          <input
            id="enquiry-business"
            name="businessType"
            type="text"
            required
            value={businessType}
            onChange={(e) => {
              setBusinessType(e.target.value);
              if (errors.businessType) {
                setErrors((prev) => ({ ...prev, businessType: undefined }));
              }
            }}
            placeholder="e.g. Bakery, salon, boutique, clinic"
            aria-invalid={Boolean(errors.businessType)}
            aria-describedby={
              errors.businessType ? "enquiry-business-error" : undefined
            }
            className={`w-full rounded-2xl border bg-[#0A0A0A] px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#A3A3A3] transition-colors focus:border-[#E7FD3A] focus:outline-none sm:text-sm ${
              errors.businessType ? "border-[#FE5139]" : "border-white/15"
            }`}
          />
          {errors.businessType && (
            <p
              id="enquiry-business-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#FFFFFF]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#FE5139]" aria-hidden="true" />
              <span>{errors.businessType}</span>
            </p>
          )}
        </div>

        {/* Package dropdown */}
        <div>
          <label
            htmlFor="enquiry-package"
            className="mb-2 block text-sm font-medium text-[#FFFFFF]"
          >
            Package <span className="text-[#A3A3A3]">*</span>
          </label>
          <select
            id="enquiry-package"
            name="package"
            required
            value={packageName}
            onChange={(e) => {
              setPackageName(e.target.value as PackageOption);
              if (errors.packageName) {
                setErrors((prev) => ({ ...prev, packageName: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.packageName)}
            aria-describedby={
              errors.packageName ? "enquiry-package-error" : undefined
            }
            className={`w-full rounded-2xl border bg-[#0A0A0A] px-4 py-3 text-base text-[#FFFFFF] transition-colors focus:border-[#E7FD3A] focus:outline-none sm:text-sm ${
              errors.packageName ? "border-[#FE5139]" : "border-white/15"
            }`}
          >
            <option value="" disabled className="bg-[#0A0A0A] text-[#A3A3A3]">
              Select a package
            </option>
            {PACKAGE_OPTIONS.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-[#0A0A0A] text-[#FFFFFF]"
              >
                {option}
              </option>
            ))}
          </select>
          {errors.packageName && (
            <p
              id="enquiry-package-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#FFFFFF]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#FE5139]" aria-hidden="true" />
              <span>{errors.packageName}</span>
            </p>
          )}
        </div>

        {/* Optional message */}
        <div>
          <label
            htmlFor="enquiry-message"
            className="mb-2 block text-sm font-medium text-[#FFFFFF]"
          >
            Message <span className="text-xs text-[#A3A3A3]">(optional)</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share anything helpful about your website idea..."
            className="w-full resize-none rounded-2xl border border-white/15 bg-[#0A0A0A] px-4 py-3 text-base text-[#FFFFFF] placeholder:text-[#A3A3A3] transition-colors focus:border-[#E7FD3A] focus:outline-none sm:text-sm"
          />
        </div>

        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E7FD3A] px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Send on WhatsApp</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        {submittedUrl && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-2xl border border-[#E7FD3A]/50 bg-[#0A0A0A] p-4 text-sm text-[#FFFFFF]"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#E7FD3A]"
              aria-hidden="true"
            />
            <p>
              Opening WhatsApp...{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E7FD3A] underline underline-offset-4 hover:text-[#FFFFFF]"
              >
                If nothing opened, tap here
              </a>
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
