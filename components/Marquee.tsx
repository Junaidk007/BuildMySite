"use client";

const MARQUEE_ITEMS = [
  "WHATSAPP INTEGRATION",
  "MOBILE RESPONSIVE",
  "SEO READY",
  "ENQUIRY & BOOKING",
  "E-COMMERCE",
  "REVISION ROUNDS INCLUDED",
];

const DOT_COLORS = ["#FE5139", "#983BFF", "#E7FD3A"];

/**
 * Thin full-bleed black auto-scrolling marquee strip with poppy accent dots.
 */
export function Marquee() {
  return (
    <div
      aria-label="Capabilities highlight"
      className="w-full overflow-hidden border-y border-white/15 bg-[#0A0A0A] py-4 text-[#FFFFFF]"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
        {[0, 1, 2, 3].map((copyIndex) => (
          <span
            key={copyIndex}
            aria-hidden={copyIndex > 0}
            className="font-heading inline-flex items-center text-xs font-semibold uppercase tracking-[0.22em] text-[#FFFFFF] sm:text-sm"
          >
            {MARQUEE_ITEMS.map((item, itemIdx) => (
              <span key={`${copyIndex}-${item}`} className="inline-flex items-center">
                <span>{item}</span>
                <span
                  className="mx-4 inline-block h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: DOT_COLORS[itemIdx % DOT_COLORS.length],
                  }}
                />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
