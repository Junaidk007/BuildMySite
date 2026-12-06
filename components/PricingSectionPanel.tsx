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
    <div className="rounded-3xl border border-white/12 bg-[#111111] p-5 sm:p-8 md:p-10">
      {/* Filter bar + segmented tabs */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div
          role="tablist"
          aria-label="Filter website packages"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/12 bg-[#0A0A0A] p-1"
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
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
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

        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0A0A0A] px-4 py-2 text-xs text-[#A3A3A3]">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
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
