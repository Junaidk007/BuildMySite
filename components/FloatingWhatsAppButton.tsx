"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { siteData } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppFaIcon } from "./Icons";

/**
 * Floating Acid Lime WhatsApp button fixed to the bottom-right.
 * Appears only after the Hero section scrolls out of view.
 */
export function FloatingWhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const heroElement = document.getElementById("hero");
    if (!heroElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(heroElement);
    return () => observer.disconnect();
  }, []);

  const whatsappHref = buildWhatsAppLink(
    siteData.enquiry.floatingWhatsAppMessage
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 12 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }
          }
          transition={{ duration: 0.22 }}
          className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#E2FF00] text-[#0A0A0A] shadow-tile transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#8B1DFF] hover:text-[#FFFFFF] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        >
          <WhatsAppFaIcon className="h-5 w-5 sm:h-6 sm:w-6" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
