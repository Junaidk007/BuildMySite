import { siteData } from "@/lib/data";
import { ArrowOutwardMuiIcon } from "./Icons";
import { NavbarMobileDrawer } from "./NavbarMobileDrawer";

/**
 * Sticky floating pill navbar with bold black border, pop shadow,
 * and persistent vibrant CTA pill.
 */
export function Navbar() {
  const { brand, navigation } = siteData;

  return (
    <header className="fixed left-0 right-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="relative mx-auto flex max-w-[1200px] items-center justify-between gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#FFFFFF]/95 px-2.5 py-1.5 shadow-nav backdrop-blur-md sm:px-4 sm:py-2">
        {/* Brand mark + wordmark */}
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-2 rounded-full py-1 pl-0.5 pr-1 text-[#0A0A0A] transition-opacity hover:opacity-80 sm:gap-2.5 sm:pl-1 sm:pr-2"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FFFFFF] sm:h-9 sm:w-9 sm:rounded-2xl"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 sm:h-4 sm:w-4"
              fill="none"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="8" height="8" rx="2" fill="#E2FF00" />
              <rect x="13" y="4" width="8" height="8" rx="2" fill="#8B1DFF" />
              <rect x="3" y="14" width="18" height="6" rx="2" fill="#FF3B1F" />
            </svg>
          </span>
          <span className="whitespace-nowrap font-heading text-sm font-bold tracking-tight sm:text-lg">
            {brand.name}
          </span>
        </a>

        {/* Desktop center navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E2FF00]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions: persistent CTA pill + mobile drawer toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="#enquiry"
            className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-2 border-[#0A0A0A] bg-[#8B1DFF] px-3 py-2 text-[11px] font-semibold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2FF00] hover:text-[#0A0A0A] sm:gap-1.5 sm:px-5 sm:py-2 sm:text-sm"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowOutwardMuiIcon className="h-3.5 w-3.5 text-[#E2FF00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A] sm:h-4 sm:w-4" />
          </a>
          <NavbarMobileDrawer links={navigation.links} />
        </div>
      </div>
    </header>
  );
}
