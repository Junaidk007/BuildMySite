"use client";

import { ArrowOutwardMuiIcon } from "./Icons";

interface PackageSelectButtonProps {
  packageName: string;
  label?: string;
  accent?: "black" | "violet";
}

/**
 * Dispatches a custom event so EnquiryForm pre-selects the clicked package
 * and smoothly scrolls the user to the enquiry section.
 */
export function PackageSelectButton({
  packageName,
  label = "Get started",
  accent = "black",
}: PackageSelectButtonProps) {
  const handleSelect = () => {
    window.dispatchEvent(
      new CustomEvent("bms:select-package", { detail: packageName })
    );
    const enquirySection = document.getElementById("enquiry");
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleSelect}
      className={`group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] px-6 py-3.5 text-sm font-semibold shadow-tile transition-all duration-200 hover:-translate-y-0.5 ${
        accent === "violet"
          ? "bg-[#8B1DFF] text-[#FFFFFF] hover:bg-[#E2FF00] hover:text-[#0A0A0A]"
          : "bg-[#0A0A0A] text-[#E2FF00] hover:bg-[#8B1DFF] hover:text-[#FFFFFF]"
      }`}
    >
      <span>{label}</span>
      <ArrowOutwardMuiIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}
