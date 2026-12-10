"use client";

import { siteData } from "@/lib/data";

const DOT_COLORS = ["#E2FF00", "#8B1DFF", "#FF3B1F"];

/**
 * Jet black auto-scrolling marquee strip with a Hyper Violet outline
 * and poppy accent separator dots.
 */
export function Marquee() {
  const { items } = siteData.marquee;

  return (
    <section
      aria-label="Capabilities highlight"
      className="w-full overflow-hidden border-y-2 border-[#8B1DFF] bg-[#0A0A0A] py-4 text-[#FFFFFF]"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
        {[0, 1, 2, 3].map((copyIndex) => (
          <span
            key={copyIndex}
            aria-hidden={copyIndex > 0}
            className="font-heading inline-flex items-center text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF] sm:text-sm"
          >
            {items.map((item, itemIdx) => (
              <span
                key={`${copyIndex}-${item}`}
                className="inline-flex items-center"
              >
                <span>{item}</span>
                <span
                  className="mx-4 inline-block h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: DOT_COLORS[itemIdx % DOT_COLORS.length],
                  }}
                />
              </span>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}
