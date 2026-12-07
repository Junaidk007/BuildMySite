import { siteData } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { FloatingTile } from "./FloatingTile";
import {
  ArrowOutwardMuiIcon,
  CartFaIcon,
  GalleryMuiIcon,
  MobileFaIcon,
  PhoneMuiIcon,
  SearchMuiIcon,
  SouthEastMuiIcon,
  WhatsAppFaIcon,
} from "./Icons";
import { Reveal } from "./Reveal";

/**
 * High-contrast Hero section on a bright dot-grid background with bold poppy
 * squircle tiles, vivid CTA buttons, and rotating pricing sticker.
 */
export function Hero() {
  const { hero } = siteData;
  const whatsappHref = buildWhatsAppLink(hero.whatsappMessage);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-dot-light pt-24 pb-16 sm:pt-28 sm:pb-24 md:pt-36 md:pb-32"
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
          <PhoneMuiIcon className="h-8 w-8 text-[#E2FF00]" />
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
          <WhatsAppFaIcon className="h-8 w-8" />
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
          <GalleryMuiIcon className="h-8 w-8 text-[#8B1DFF]" />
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
          <CartFaIcon className="h-7 w-7 text-[#E2FF00]" />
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
          <SearchMuiIcon className="h-8 w-8 text-[#0A0A0A]" />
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
          <MobileFaIcon className="h-7 w-7 text-[#FF3B1F]" />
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
            <WhatsAppFaIcon className="h-6 w-6" />
          </FloatingTile>
          <FloatingTile
            label="Online store cart"
            tone="violet"
            floatDuration={5.2}
            floatDelay={0.7}
          >
            <CartFaIcon className="h-6 w-6 text-[#E2FF00]" />
          </FloatingTile>
          <FloatingTile
            label="Mobile responsive design"
            tone="coral"
            floatDuration={5.8}
            floatDelay={1.1}
          >
            <MobileFaIcon className="h-6 w-6 text-[#0A0A0A]" />
          </FloatingTile>
        </div>

        {/* Centered hero copy & actions */}
        <Reveal className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* <span className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#FFFFFF] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0A0A0A] shadow-nav">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#FF3B1F]"
            />
            <span>{hero.eyebrow}</span>
          </span> */}

          <h1 className="font-heading text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A] sm:text-6xl md:text-7xl">
            {hero.headlineLead}{" "}
            <span className="mt-1 inline-block rounded-xl border-2 border-[#0A0A0A] bg-[#E2FF00] px-2.5 py-0.5 text-[#0A0A0A] shadow-pop-violet sm:mt-0 sm:rounded-2xl sm:px-3.5">
              {hero.headlineHighlight}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#525252] sm:mt-6 sm:text-lg">
            {hero.subtext}
          </p>

          <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#enquiry"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#8B1DFF] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-tile transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF3B1F] hover:text-[#0A0A0A] sm:w-auto sm:px-7"
            >
              <span>{hero.primaryCta}</span>
              <ArrowOutwardMuiIcon className="h-4 w-4 text-[#E2FF00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A]" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#E2FF00] px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] shadow-tile transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] sm:w-auto sm:px-7"
            >
              <WhatsAppFaIcon className="h-4 w-4" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>

          {/* Rotating circular sticker badge */}
          <div className="mt-10 flex justify-center sm:mt-12 md:mt-14">
            <a
              href="#pricing"
              aria-label="Starting at ₹2,999, one-time payment. View pricing."
              className="group relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#FF3B1F] shadow-tile transition-transform duration-200 hover:scale-105 sm:h-32 sm:w-32"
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
                  fill="#0A0A0A"
                  fontSize="9.6"
                  fontWeight="800"
                  letterSpacing="1.15"
                >
                  <textPath
                    href="#hero-badge-circle"
                    startOffset="0%"
                    textLength="308"
                  >
                    {hero.badgeText}
                  </textPath>
                </text>
              </svg>
              <span className="absolute flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#E2FF00] text-[#0A0A0A] transition-transform duration-200 group-hover:rotate-12 sm:h-11 sm:w-11">
                <SouthEastMuiIcon className="h-5 w-5" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
