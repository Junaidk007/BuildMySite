import {
  ArrowDownRight,
  ArrowUpRight,
  Image as ImageIcon,
  Phone,
  Search,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { FloatingTile } from "./FloatingTile";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Hero section on an off-white dot-grid background with poppy accent tiles,
 * centered bold typography, primary/secondary CTAs, and rotating sticker badge.
 */
export function Hero() {
  const whatsappHref = buildWhatsAppLink(
    "Hi Build My Site! I'd like to chat about building a website for my business."
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-dot-light pt-10 pb-16 sm:pt-16 sm:pb-24 md:pt-28 md:pb-32"
    >
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Desktop floating app-icon tiles (6 scattered around the hero) */}
        <FloatingTile
          label="Phone contact"
          tone="black"
          hideOnMobile
          parallaxStrength={16}
          floatDuration={5.4}
          floatDelay={0}
          className="absolute left-6 top-2 lg:left-16"
        >
          <Phone className="h-7 w-7 text-[#E7FD3A]" strokeWidth={1.8} />
        </FloatingTile>

        <FloatingTile
          label="WhatsApp integration"
          tone="lime"
          hideOnMobile
          parallaxStrength={22}
          floatDuration={5.8}
          floatDelay={0.6}
          className="absolute left-4 top-36 lg:left-8"
        >
          <WhatsAppIcon className="h-8 w-8" />
        </FloatingTile>

        <FloatingTile
          label="Image gallery"
          tone="white"
          hideOnMobile
          parallaxStrength={14}
          floatDuration={6}
          floatDelay={1.1}
          className="absolute bottom-2 left-12 lg:left-24"
        >
          <ImageIcon className="h-7 w-7 text-[#0A0A0A]" strokeWidth={1.8} />
        </FloatingTile>

        <FloatingTile
          label="Online store cart"
          tone="violet"
          hideOnMobile
          parallaxStrength={20}
          floatDuration={5.2}
          floatDelay={0.3}
          className="absolute right-8 top-6 lg:right-20"
        >
          <ShoppingCart className="h-7 w-7" strokeWidth={1.8} />
        </FloatingTile>

        <FloatingTile
          label="Search and SEO"
          tone="coral"
          hideOnMobile
          parallaxStrength={18}
          floatDuration={5.7}
          floatDelay={0.9}
          className="absolute right-4 top-40 lg:right-10"
        >
          <Search className="h-7 w-7" strokeWidth={1.9} />
        </FloatingTile>

        <FloatingTile
          label="Mobile responsive design"
          tone="black"
          hideOnMobile
          parallaxStrength={24}
          floatDuration={5.5}
          floatDelay={1.4}
          className="absolute bottom-0 right-16 lg:right-28"
        >
          <Smartphone className="h-7 w-7 text-[#FE5139]" strokeWidth={1.8} />
        </FloatingTile>

        {/* Mobile floating tile strip (3 tiles cleanly positioned above copy) */}
        <div
          aria-hidden="true"
          className="mb-7 flex items-center justify-center gap-4 md:hidden"
        >
          <FloatingTile
            label="WhatsApp integration"
            tone="lime"
            floatDuration={5.6}
            floatDelay={0.2}
          >
            <WhatsAppIcon className="h-6 w-6" />
          </FloatingTile>
          <FloatingTile
            label="Online store cart"
            tone="violet"
            floatDuration={5.2}
            floatDelay={0.7}
          >
            <ShoppingCart className="h-6 w-6" strokeWidth={1.8} />
          </FloatingTile>
          <FloatingTile
            label="Mobile responsive design"
            tone="black"
            floatDuration={5.8}
            floatDelay={1.1}
          >
            <Smartphone className="h-6 w-6 text-[#FE5139]" strokeWidth={1.8} />
          </FloatingTile>
        </div>

        {/* Centered hero copy & actions */}
        <Reveal className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0A0A0A]/15 bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0A0A0A] shadow-nav">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#FE5139]"
            />
            <span>Websites for small businesses</span>
          </span> */}

          <h1 className="font-heading text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A] sm:text-6xl md:text-7xl">
            Your business, online.{" "}
            <span className="mt-1 inline-block rounded-xl bg-[#E7FD3A] px-2.5 py-0.5 text-[#0A0A0A] sm:mt-0 sm:rounded-2xl sm:px-3">
              No drama.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#525252] sm:mt-6 sm:text-lg">
            We help small businesses build a professional online presence
            through affordable websites, custom digital solutions and reliable
            ongoing support.
          </p>

          <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-3.5">
            <a
              href="#enquiry"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3.5 text-sm font-medium text-[#FFFFFF] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#983BFF] sm:w-auto sm:px-7"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4 text-[#E7FD3A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFFFF]" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0A0A0A] bg-[#FFFFFF] px-6 py-3.5 text-sm font-medium text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7FD3A] sm:w-auto sm:px-7"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Rotating circular sticker badge */}
          <div className="mt-10 flex justify-center sm:mt-12 md:mt-14">
            <a
              href="#pricing"
              aria-label="Starting at ₹2,999, one-time payment. View pricing."
              className="group relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#983BFF] shadow-tile transition-transform duration-200 hover:scale-105 sm:h-32 sm:w-32"
            >
              <svg
                viewBox="0 0 140 140"
                className="h-full w-full animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="hero-badge-circle"
                    d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                  />
                </defs>
                <text
                  fill="#FFFFFF"
                  fontSize="9.6"
                  fontWeight="700"
                  letterSpacing="1.15"
                >
                  <textPath
                    href="#hero-badge-circle"
                    startOffset="0%"
                    textLength="308"
                  >
                    Starting at ₹2,999 • One-time payment •
                  </textPath>
                </text>
              </svg>
              <span className="absolute flex h-10 w-10 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#E7FD3A] text-[#0A0A0A] transition-transform duration-200 group-hover:rotate-12 sm:h-11 sm:w-11">
                <ArrowDownRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
