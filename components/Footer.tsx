import { siteData } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { InstagramFaIcon, WhatsAppFaIcon } from "./Icons";

/**
 * Full-bleed dark footer with vibrant studio accents reading from data.json.
 */
export function Footer() {
  const { brand, navigation, footer } = siteData;
  const whatsappHref = buildWhatsAppLink(footer.whatsappMessage);

  return (
    <footer className="overflow-hidden border-t-2 border-[#8B1DFF]/40 bg-[#0A0A0A] pt-12 text-[#FFFFFF] sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 pb-10 sm:gap-12 sm:pb-14 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="inline-flex items-center gap-3 text-[#FFFFFF] transition-opacity hover:opacity-80"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#0A0A0A]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="8" height="8" rx="2" fill="#0A0A0A" />
                  <rect x="13" y="4" width="8" height="8" rx="2" fill="#8B1DFF" />
                  <rect x="3" y="14" width="18" height="6" rx="2" fill="#FF3B1F" />
                </svg>
              </span>
              <span className="font-heading text-xl font-bold tracking-tight">
                {brand.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A3A3A3]">
              {brand.tagline}
            </p>
            <p className="mt-6 text-xs text-[#A3A3A3]">{brand.copyright}</p>
          </div>

          {/* Navigation links column */}
          <div className="md:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#E2FF00]">
              Links
            </h2>
            <ul className="mt-4 space-y-3">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-[#E5E5E5] transition-colors hover:text-[#E2FF00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials column (no email address per spec) */}
          <div className="md:col-span-4">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#E2FF00]">
              Contact &amp; Socials
            </h2>
            <div className="mt-4 flex flex-col items-stretch gap-3 sm:items-start">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#E2FF00]/60 bg-[#111111] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2FF00] hover:text-[#0A0A0A] sm:justify-start"
              >
                <WhatsAppFaIcon className="h-4 w-4 text-[#E2FF00] transition-colors group-hover:text-[#0A0A0A]" />
                <span>{brand.whatsappDisplay}</span>
              </a>

              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#FF3B1F]/70 bg-[#111111] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF3B1F] hover:text-[#0A0A0A] sm:justify-start"
              >
                <InstagramFaIcon className="h-4 w-4 text-[#FF3B1F] transition-colors group-hover:text-[#0A0A0A]" />
                <span>{brand.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Oversized wordmark across bottom */}
        <div
          aria-hidden="true"
          className="select-none border-t border-white/15 pt-6 pb-5 text-center sm:pt-8 sm:pb-6"
        >
          <p className="whitespace-nowrap font-heading text-[clamp(2rem,11.5vw,8.5rem)] font-bold leading-none tracking-[-0.04em] text-[#FFFFFF]/[0.11]">
            {footer.wordmark}
          </p>
        </div>
      </div>
    </footer>
  );
}
