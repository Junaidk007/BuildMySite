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
    <header className="sticky top-4 z-50 px-4 sm:px-6">
      <div className="relative mx-auto flex max-w-[1200px] items-center justify-between rounded-full border border-[#E5E5E5] bg-[#FFFFFF]/90 px-3 py-2 shadow-nav backdrop-blur-md sm:px-4">
        {/* Brand mark + wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 rounded-full pl-1 pr-2 py-1 text-[#0A0A0A] transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0A0A0A] text-[#FFFFFF]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="8" height="8" rx="2" fill="#E7FD3A" />
              <rect x="13" y="4" width="8" height="8" rx="2" fill="#983BFF" />
              <rect x="3" y="14" width="18" height="6" rx="2" fill="#FE5139" />
            </svg>
          </span>
          <span className="font-heading text-base font-bold tracking-tight sm:text-lg">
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
        <div className="flex items-center gap-2">
          <a
            href="#enquiry"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#983BFF] sm:px-5 sm:text-sm"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#E7FD3A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFFFF]" />
          </a>
          <NavbarMobileDrawer links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
