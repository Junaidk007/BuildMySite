import type { ReactNode } from "react";

export type BentoAccent = "coral" | "violet" | "lime" | "neutral";

interface BentoCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: "light" | "dark";
  accent?: BentoAccent;
  className?: string;
}

const ACCENT_ICON_CLASSES: Record<BentoAccent, string> = {
  coral: "border-[#0A0A0A]/15 bg-[#FE5139] text-[#0A0A0A]",
  violet: "border-[#983BFF] bg-[#983BFF] text-[#FFFFFF]",
  lime: "border-[#0A0A0A]/15 bg-[#E7FD3A] text-[#0A0A0A]",
  neutral: "border-[#E5E5E5] bg-[#F5F5F5] text-[#0A0A0A]",
};

const ACCENT_HOVER_LIGHT: Record<BentoAccent, string> = {
  coral: "hover:border-[#FE5139]",
  violet: "hover:border-[#983BFF]",
  lime: "hover:border-[#0A0A0A]",
  neutral: "hover:border-[#0A0A0A]/30",
};

const ACCENT_HOVER_DARK: Record<BentoAccent, string> = {
  coral: "hover:border-[#FE5139]/75",
  violet: "hover:border-[#983BFF]/85",
  lime: "hover:border-[#E7FD3A]/85",
  neutral: "hover:border-white/30",
};

/**
 * Reusable Bento card supporting light and dark surfaces with crisp poppy accents.
 */
export function BentoCard({
  icon,
  title,
  description,
  variant = "light",
  accent = "neutral",
  className = "",
}: BentoCardProps) {
  const isDark = variant === "dark";

  const iconClass =
    accent === "neutral" && isDark
      ? "border-white/15 bg-[#0A0A0A] text-[#FFFFFF]"
      : ACCENT_ICON_CLASSES[accent];

  return (
    <article
      className={`group flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:scale-[1.01] sm:p-8 ${
        isDark
          ? `border-white/15 bg-[#111111] text-[#FFFFFF] ${ACCENT_HOVER_DARK[accent]}`
          : `border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A] shadow-soft ${ACCENT_HOVER_LIGHT[accent]}`
      } ${className}`}
    >
      <div
        className={`mb-6 flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:-translate-y-0.5 sm:mb-8 sm:h-12 sm:w-12 ${iconClass}`}
      >
        {icon}
      </div>

      <div>
        <h3 className="font-heading text-lg font-bold tracking-tight sm:text-2xl">
          {title}
        </h3>
        <p
          className={`mt-2.5 text-sm leading-relaxed sm:text-base ${
            isDark ? "text-[#A3A3A3]" : "text-[#525252]"
          }`}
        >
          {description}
        </p>
      </div>
    </article>
  );
}
