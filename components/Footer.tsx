import { buildWhatsAppLink } from "@/lib/whatsapp";
import { InstagramIcon } from "./SocialIcons";
import { WhatsAppIcon } from "./WhatsAppIcon";

const FOOTER_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Work", href: "#work" },
  { label: "Team", href: "#team" },
];

/**
 * Full-bleed dark monochrome footer with navigation columns,
 * WhatsApp & Instagram links, copyright, and oversized bottom wordmark.
 */
export function Footer() {
  const whatsappHref = buildWhatsAppLink(
    "Hi Build My Site! I'd like to enquire about a website."
  );

  return (
    <footer className="overflow-hidden border-t border-white/12 bg-[#0A0A0A] pt-12 text-[#FFFFFF] sm:pt-16">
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
                  <rect x="13" y="4" width="8" height="8" rx="2" fill="#983BFF" />
                  <rect x="3" y="14" width="18" height="6" rx="2" fill="#FE5139" />
                </svg>
              </span>
              <span className="font-heading text-xl font-bold tracking-tight">
                Build My Site
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A3A3A3]">
              Affordable websites for small businesses.
            </p>
            <p className="mt-6 text-xs text-[#A3A3A3]">© 2026 Build My Site</p>
          </div>

          {/* Navigation links column */}
          <div className="md:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
              Links
            </h2>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#E5E5E5] transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials column (no email address per spec) */}
          <div className="md:col-span-4">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
              Contact &amp; Socials
            </h2>
            <div className="mt-4 flex flex-col items-stretch gap-3 sm:items-start">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#E7FD3A] sm:justify-start"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#E7FD3A]" />
                <span>+91 78807 31177</span>
              </a>

              <a
                href="https://www.instagram.com/build_mysitein123/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#FE5139] sm:justify-start"
              >
                <InstagramIcon className="h-4 w-4 text-[#FE5139]" aria-hidden="true" />
                <span>@build_mysitein123</span>
              </a>
            </div>
          </div>
        </div>

        {/* Oversized faded wordmark across bottom */}
        <div
          aria-hidden="true"
          className="select-none border-t border-white/10 pt-6 pb-5 text-center sm:pt-8 sm:pb-6"
        >
          <p className="whitespace-nowrap font-heading text-[clamp(2rem,11.5vw,8.5rem)] font-bold leading-none tracking-[-0.04em] text-[#FFFFFF]/[0.07]">
            BUILD MY SITE
          </p>
        </div>
      </div>
    </footer>
  );
}
