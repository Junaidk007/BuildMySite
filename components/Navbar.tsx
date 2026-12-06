import { ArrowUpRight } from "lucide-react";
import { NavbarMobileDrawer } from "./NavbarMobileDrawer";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Work", href: "#work" },
  { label: "Team", href: "#team" },
];

/**
 * Sticky floating pill navbar. Keeps the brand logo, center anchor links,
 * and persistent "Start a project" CTA visible while scrolling.
 */
export function Navbar() {
  return (
    <header className="sticky top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="relative mx-auto flex max-w-[1200px] items-center justify-between gap-2 rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/90 px-2.5 py-1.5 shadow-nav backdrop-blur-md sm:px-4 sm:py-2">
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
              <rect x="3" y="4" width="8" height="8" rx="2" fill="#E7FD3A" />
              <rect x="13" y="4" width="8" height="8" rx="2" fill="#983BFF" />
              <rect x="3" y="14" width="18" height="6" rx="2" fill="#FE5139" />
            </svg>
          </span>
          <span className="whitespace-nowrap font-heading text-sm font-bold tracking-tight sm:text-lg">
            Build My Site
          </span>
        </a>

        {/* Desktop center navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#525252] transition-colors hover:bg-[#F5F5F5] hover:text-[#0A0A0A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions: persistent CTA pill + mobile drawer toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="#enquiry"
            className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#0A0A0A] px-3 py-2 text-[11px] font-medium text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#983BFF] sm:gap-1.5 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3 w-3 text-[#E7FD3A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFFFF] sm:h-3.5 sm:w-3.5" />
          </a>
          <NavbarMobileDrawer links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
