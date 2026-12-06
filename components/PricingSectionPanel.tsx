"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState, type ReactNode } from "react";

type PricingFilter = "all" | "business" | "store";

interface PricingSectionPanelProps {
  businessCard: ReactNode;
  storeCard: ReactNode;
}

const TABS: { id: PricingFilter; label: string }[] = [
  { id: "all", label: "All packages" },
  { id: "business", label: "Business site" },
  { id: "store", label: "Online store" },
];

/**
 * Interactive dark panel wrapper for Pricing, featuring segmented tabs
 * ("Business site" / "Online store") and a rounded filter bar inspired by Reference 2.
 */
export function PricingSectionPanel({
  businessCard,
  storeCard,
}: PricingSectionPanelProps) {
  const [activeTab, setActiveTab] = useState<PricingFilter>("all");

  return (
    <div className="rounded-3xl border border-white/12 bg-[#111111] p-4 sm:p-8 md:p-10">
      {/* Filter bar + segmented tabs */}
      <div className="mb-6 flex flex-col items-stretch justify-between gap-3 sm:mb-8 sm:flex-row sm:items-center sm:gap-4">
        <div
          role="tablist"
          aria-label="Filter website packages"
          className="flex w-full items-center gap-1 rounded-full border border-white/12 bg-[#0A0A0A] p-1 sm:inline-flex sm:w-auto"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 whitespace-nowrap rounded-full px-2.5 py-2 text-center text-[11px] font-semibold transition-colors sm:flex-initial sm:px-4 sm:text-sm ${
                  isSelected
                    ? "bg-[#E7FD3A] text-[#0A0A0A]"
                    : "text-[#A3A3A3] hover:text-[#FFFFFF]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-[#0A0A0A] px-4 py-2 text-center text-xs text-[#A3A3A3] sm:w-auto">
          <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>One-time payment • No hidden fees</span>
        </div>
      </div>

      {/* White pricing cards on the dark panel */}
      <div
        className={`grid gap-6 ${
          activeTab === "all"
            ? "grid-cols-1 md:grid-cols-2"
            : "mx-auto max-w-lg grid-cols-1"
        }`}
      >
        {(activeTab === "all" || activeTab === "business") && businessCard}
        {(activeTab === "all" || activeTab === "store") && storeCard}
      </div>
    </div>
  );
}
