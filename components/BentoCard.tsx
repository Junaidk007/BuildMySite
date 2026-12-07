import type { ReactNode } from "react";

export type BentoAccent = "coral" | "violet" | "lime" | "neutral";

interface BentoCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: "light" | "dark";
  accent?: BentoAccent;
  boldSurface?: boolean;
  className?: string;
}

const LIGHT_BOLD_SURFACES: Record<BentoAccent, string> = {
  lime: "border-2 border-[#0A0A0A] bg-[#E2FF00] text-[#0A0A0A] shadow-tile",
  violet:
    "border-2 border-[#0A0A0A] bg-[#8B1DFF] text-[#FFFFFF] shadow-tile",
  coral:
    "border-2 border-[#0A0A0A] bg-[#FF3B1F] text-[#0A0A0A] shadow-tile",
  neutral:
    "border-2 border-[#0A0A0A] bg-[#FFFFFF] text-[#0A0A0A] shadow-pop-violet",
};

const LIGHT_BOLD_ICONS: Record<BentoAccent, string> = {
  lime: "border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[#E2FF00]",
  violet: "border-2 border-[#0A0A0A] bg-[#E2FF00] text-[#0A0A0A]",
  coral: "border-2 border-[#0A0A0A] bg-[#FFFFFF] text-[#0A0A0A]",
  neutral: "border-2 border-[#0A0A0A] bg-[#8B1DFF] text-[#FFFFFF]",
};

const DARK_BORDER_SURFACES: Record<BentoAccent, string> = {
  coral:
    "border-2 border-[#FF3B1F]/70 bg-[#111111] text-[#FFFFFF] shadow-pop-coral hover:border-[#FF3B1F]",
  violet:
    "border-2 border-[#8B1DFF]/80 bg-[#111111] text-[#FFFFFF] shadow-pop-violet hover:border-[#8B1DFF]",
  lime: "border-2 border-[#E2FF00]/75 bg-[#111111] text-[#FFFFFF] shadow-pop-lime hover:border-[#E2FF00]",
  neutral:
    "border-2 border-white/25 bg-[#111111] text-[#FFFFFF] hover:border-white/50",
};

const DARK_ICONS: Record<BentoAccent, string> = {
  coral: "border-2 border-[#0A0A0A] bg-[#FF3B1F] text-[#0A0A0A]",
  violet: "border-2 border-[#8B1DFF] bg-[#8B1DFF] text-[#FFFFFF]",
  lime: "border-2 border-[#0A0A0A] bg-[#E2FF00] text-[#0A0A0A]",
  neutral: "border border-white/20 bg-[#0A0A0A] text-[#FFFFFF]",
};

/**
 * High-impact Bento card supporting saturated light cards and neon-bordered
 * dark cards.
 */
export function BentoCard({
  icon,
  title,
  description,
  variant = "light",
  accent = "neutral",
  boldSurface = false,
  className = "",
}: BentoCardProps) {
  const isDark = variant === "dark";

  const cardSurfaceClass = isDark
    ? DARK_BORDER_SURFACES[accent]
    : boldSurface
      ? LIGHT_BOLD_SURFACES[accent]
      : "border-2 border-[#0A0A0A] bg-[#FFFFFF] text-[#0A0A0A] shadow-tile";

  const iconBoxClass = isDark
    ? DARK_ICONS[accent]
    : boldSurface
      ? LIGHT_BOLD_ICONS[accent]
      : accent === "lime"
        ? "border-2 border-[#0A0A0A] bg-[#E2FF00] text-[#0A0A0A]"
        : accent === "violet"
          ? "border-2 border-[#0A0A0A] bg-[#8B1DFF] text-[#FFFFFF]"
          : accent === "coral"
            ? "border-2 border-[#0A0A0A] bg-[#FF3B1F] text-[#0A0A0A]"
            : "border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[#E2FF00]";

  const descriptionColorClass = isDark
    ? "text-[#E5E5E5]"
    : boldSurface && accent === "violet"
      ? "text-[#FFFFFF]/90"
      : boldSurface && (accent === "coral" || accent === "lime")
        ? "text-[#0A0A0A]/85"
        : "text-[#525252]";

  return (
    <article
      className={`group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${cardSurfaceClass} ${className}`}
    >
      <div
        className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 sm:mb-8 sm:h-13 sm:w-13 ${iconBoxClass}`}
      >
        {icon}
      </div>

      <div>
        <h3 className="font-heading text-lg font-bold tracking-tight sm:text-2xl">
          {title}
        </h3>
        <p className={`mt-2.5 text-sm leading-relaxed sm:text-base ${descriptionColorClass}`}>
          {description}
        </p>
      </div>
    </article>
  );
}
