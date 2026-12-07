"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CloseMuiIcon, MenuMuiIcon } from "./Icons";

interface NavLinkItem {
  label: string;
  href: string;
}

interface NavbarMobileDrawerProps {
  links: NavLinkItem[];
}

/**
 * Interactive mobile drawer toggle + menu for the sticky pill Navbar.
 */
export function NavbarMobileDrawer({ links }: NavbarMobileDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#E2FF00] text-[#0A0A0A] transition-colors hover:bg-[#FF3B1F] sm:h-10 sm:w-10"
      >
        {isOpen ? (
          <CloseMuiIcon className="h-5 w-5" />
        ) : (
          <MenuMuiIcon className="h-5 w-5" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-3xl border-2 border-[#0A0A0A] bg-[#FFFFFF] p-3 shadow-tile"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E2FF00]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
