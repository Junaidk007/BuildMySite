import { CheckFaIcon } from "./Icons";
import { PackageSelectButton } from "./PackageSelectButton";

export interface PricingCardProps {
  name: string;
  price: string;
  paymentType: string;
  tag?: string;
  features: string[];
  featured?: boolean;
  ctaLabel?: string;
}

/**
 * High-contrast product-style pricing card sitting on the dark panel.
 */
export function PricingCard({
  name,
  price,
  paymentType,
  tag,
  features,
  featured = false,
  ctaLabel = "Get started",
}: PricingCardProps) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-3xl border-2 bg-[#FFFFFF] p-5 text-[#0A0A0A] transition-all duration-300 hover:-translate-y-1 sm:p-8 md:p-9 ${
        featured
          ? "border-[#E2FF00] shadow-pop-lime"
          : "border-[#0A0A0A] shadow-pop-coral"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <h3 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
            {name}
          </h3>
          {tag && (
            <span className="shrink-0 rounded-full border-2 border-[#0A0A0A] bg-[#E2FF00] px-3 py-1 text-xs font-bold text-[#0A0A0A]">
              {tag}
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-baseline gap-2 border-b-2 border-[#0A0A0A]/10 pb-5 sm:mt-6 sm:gap-2.5 sm:pb-6">
          <span className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            {price}
          </span>
          <span className="text-xs font-semibold text-[#525252] sm:text-sm">
            {paymentType}
          </span>
        </div>

        <ul className="mt-6 space-y-3.5" aria-label={`${name} features`}>
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-sm font-medium sm:text-base"
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#0A0A0A] ${
                  featured
                    ? "bg-[#8B1DFF] text-[#FFFFFF]"
                    : "bg-[#E2FF00] text-[#0A0A0A]"
                }`}
              >
                <CheckFaIcon className="h-2.5 w-2.5" />
              </span>
              <span className="text-[#0A0A0A]">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-2">
        <PackageSelectButton
          packageName={name}
          label={ctaLabel}
          accent={featured ? "violet" : "black"}
        />
      </div>
    </article>
  );
}
