import { Check } from "lucide-react";
import { PackageSelectButton } from "./PackageSelectButton";

export interface PricingCardProps {
  name: "Your Online Presence" | "E-Commerce Website";
  price: string;
  paymentType: string;
  tag?: string;
  features: string[];
  featured?: boolean;
}

/**
 * White product-style pricing card designed to sit on a dark panel.
 */
export function PricingCard({
  name,
  price,
  paymentType,
  tag,
  features,
  featured = false,
}: PricingCardProps) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-3xl border bg-[#FFFFFF] p-7 text-[#0A0A0A] shadow-soft transition-all duration-300 hover:scale-[1.01] sm:p-9 ${
        featured ? "border-[#983BFF] ring-2 ring-[#983BFF]/20" : "border-[#E5E5E5]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-2xl font-bold tracking-tight">
            {name}
          </h3>
          {tag && (
            <span className="shrink-0 rounded-full bg-[#983BFF] px-3 py-1 text-xs font-semibold text-[#FFFFFF]">
              {tag}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-baseline gap-2.5 border-b border-[#E5E5E5] pb-6">
          <span className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            {price}
          </span>
          <span className="text-sm font-medium text-[#525252]">
            {paymentType}
          </span>
        </div>

        <ul className="mt-6 space-y-3.5" aria-label={`${name} features`}>
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-sm sm:text-base"
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  featured
                    ? "border border-[#0A0A0A]/15 bg-[#E7FD3A] text-[#0A0A0A]"
                    : "bg-[#0A0A0A] text-[#E7FD3A]"
                }`}
              >
                <Check className="h-3 w-3" strokeWidth={2.75} />
              </span>
              <span className="text-[#0A0A0A]">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-2">
        <PackageSelectButton
          packageName={name}
          label="Get started"
          accent={featured ? "violet" : "black"}
        />
      </div>
    </article>
  );
}
