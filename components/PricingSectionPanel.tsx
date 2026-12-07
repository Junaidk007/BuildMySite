"use client";

import { useState, type ReactNode } from "react";
import { siteData } from "@/lib/data";
import { TuneMuiIcon } from "./Icons";

type PricingFilter = "all" | "business" | "store";

interface PricingSectionPanelProps {
  businessCard: ReactNode;
  storeCard: ReactNode;
}

/**
 * Interactive dark panel wrapper for Pricing, featuring segmented tabs
 * ("Business site" / "Online store") and a rounded filter bar.
 */
export function PricingSectionPanel({
  businessCard,
  storeCard,
}: PricingSectionPanelProps) {
  const [activeTab, setActiveTab] = useState<PricingFilter>("all");
  const { tabs, filterNote } = siteData.pricing;

  return (
    <div className="rounded-3xl border-2 border-[#8B1DFF]/50 bg-[#111111] p-4 shadow-pop-violet sm:p-8 md:p-10">
      {/* Filter bar + segmented tabs */}
      <div className="mb-6 flex flex-col items-stretch justify-between gap-3 sm:mb-8 sm:flex-row sm:items-center sm:gap-4">
        <div
          role="tablist"
          aria-label="Filter website packages"
          className="flex w-full items-center gap-1 rounded-full border border-white/20 bg-[#0A0A0A] p-1 sm:inline-flex sm:w-auto"
        >
          {tabs.map((tab) => {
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
                    ? "bg-[#E2FF00] text-[#0A0A0A]"
                    : "text-[#E5E5E5] hover:text-[#FFFFFF]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E2FF00]/40 bg-[#0A0A0A] px-4 py-2 text-center text-xs font-medium text-[#E2FF00] sm:w-auto">
          <TuneMuiIcon className="h-4 w-4 shrink-0" />
          <span>{filterNote}</span>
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
