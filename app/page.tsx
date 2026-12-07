import { BentoCard } from "@/components/BentoCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import {
  CalendarMuiIcon,
  CameraMuiIcon,
  CartFaIcon,
  ClickMuiIcon,
  LanguageMuiIcon,
  LayersMuiIcon,
  MobileFaIcon,
  ReelsMuiIcon,
  SearchMuiIcon,
  WhatsAppFaIcon,
} from "@/components/Icons";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { PricingCard } from "@/components/PricingCard";
import { PricingSectionPanel } from "@/components/PricingSectionPanel";
import { Reveal } from "@/components/Reveal";
import { SampleCard } from "@/components/SampleCard";
import { StepCard } from "@/components/StepCard";
import { TeamCard } from "@/components/TeamCard";
import { siteData, type ServiceIconKey } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/whatsapp";

function renderSectionIcon(iconKey: ServiceIconKey) {
  switch (iconKey) {
    case "globe":
      return <LanguageMuiIcon className="h-6 w-6" />;
    case "whatsapp":
      return <WhatsAppFaIcon className="h-5 w-5" />;
    case "smartphone":
      return <MobileFaIcon className="h-5 w-5" />;
    case "search":
      return <SearchMuiIcon className="h-6 w-6" />;
    case "calendar-check":
      return <CalendarMuiIcon className="h-6 w-6" />;
    case "shopping-bag":
      return <CartFaIcon className="h-5 w-5" />;
    case "layers":
      return <LayersMuiIcon className="h-6 w-6" />;
    case "film":
      return <ReelsMuiIcon className="h-6 w-6" />;
    case "camera":
      return <CameraMuiIcon className="h-6 w-6" />;
    case "mouse-pointer-click":
      return <ClickMuiIcon className="h-6 w-6" />;
  }
}

export default function HomePage() {
  const {
    services,
    pricing,
    howItWorks,
    builtToSell,
    samples,
    team,
    enquiry,
  } = siteData;

  const businessPackage =
    pricing.packages.find((pkg) => pkg.id === "business") ??
    pricing.packages[0];
  const storePackage =
    pricing.packages.find((pkg) => pkg.id === "store") ?? pricing.packages[1];

  const directWhatsAppHref = buildWhatsAppLink(enquiry.whatsappMessage);

  return (
    <>
      <Navbar />

      <main>
        {/* 1. HERO (light dot grid + floating squircle tiles) */}
        <Hero />

        {/* 2. MARQUEE STRIP (Acid Lime) */}
        <Marquee />

        {/* 3. SERVICES — BENTO GRID (light with bold color cards) */}
        <section id="services" className="bg-dot-light py-16 sm:py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="inline-flex rounded-full border-2 border-[#0A0A0A] bg-[#E2FF00] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A]">
                  {services.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl md:text-5xl">
                  {services.heading}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
                {services.items.map((item) => (
                  <BentoCard
                    key={item.id}
                    boldSurface={item.accent !== "neutral"}
                    className={
                      item.colSpan === 2 ? "md:col-span-2" : "md:col-span-1"
                    }
                    accent={item.accent}
                    icon={renderSectionIcon(item.icon)}
                    title={item.title}
                    description={item.description}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. PRICING (black section, white cards on neon-bordered panel) */}
        <section
          id="pricing"
          className="bg-dot-dark py-16 text-[#FFFFFF] sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="inline-flex rounded-full border border-[#8B1DFF] bg-[#8B1DFF] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">
                  {pricing.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                  {pricing.heading}
                </h2>
              </div>

              <div className="mt-10 sm:mt-14">
                <PricingSectionPanel
                  businessCard={
                    <PricingCard
                      name={businessPackage.name}
                      price={businessPackage.price}
                      paymentType={businessPackage.paymentType}
                      tag={businessPackage.tag}
                      featured={businessPackage.featured}
                      features={businessPackage.features}
                      ctaLabel={pricing.ctaLabel}
                    />
                  }
                  storeCard={
                    <PricingCard
                      name={storePackage.name}
                      price={storePackage.price}
                      paymentType={storePackage.paymentType}
                      tag={storePackage.tag}
                      featured={storePackage.featured}
                      features={storePackage.features}
                      ctaLabel={pricing.ctaLabel}
                    />
                  }
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. HOW IT WORKS (light) */}
        <section
          id="how-it-works"
          className="bg-dot-light py-16 sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="inline-flex rounded-full border-2 border-[#0A0A0A] bg-[#FF3B1F] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A]">
                  {howItWorks.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl md:text-5xl">
                  {howItWorks.heading}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
                {howItWorks.steps.map((step) => (
                  <StepCard
                    key={step.stepNumber}
                    stepNumber={step.stepNumber}
                    title={step.title}
                    accent={step.accent}
                    description={step.description}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. BUILT TO SELL (black section, neon-bordered 4-card bento) */}
        <section
          id="built-to-sell"
          className="bg-dot-dark py-16 text-[#FFFFFF] sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="inline-flex rounded-full border border-[#E2FF00] bg-[#E2FF00] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A]">
                  {builtToSell.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                  {builtToSell.heading}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
                {builtToSell.items.map((item) => (
                  <BentoCard
                    key={item.id}
                    variant="dark"
                    accent={item.accent}
                    className={
                      item.colSpan === 2 ? "md:col-span-2" : "md:col-span-1"
                    }
                    icon={renderSectionIcon(item.icon)}
                    title={item.title}
                    description={item.description}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. SAMPLE WORK (white cards on dark panel) */}
        <section
          id="work"
          className="border-t border-white/15 bg-[#0A0A0A] py-16 text-[#FFFFFF] sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="inline-flex rounded-full border border-[#8B1DFF] bg-[#8B1DFF] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">
                  {samples.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                  {samples.heading}
                </h2>
              </div>

              <div className="mt-10 rounded-3xl border-2 border-[#E2FF00]/45 bg-[#111111] p-4 sm:mt-14 sm:p-8 md:p-10">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {samples.items.map((sample) => (
                    <SampleCard
                      key={sample.id}
                      title={sample.title}
                      descriptor={sample.descriptor}
                      url={sample.url}
                      imageSrc={sample.imageSrc}
                      imageAlt={sample.imageAlt}
                      ctaLabel={samples.ctaLabel}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 8. TEAM (light) */}
        <section id="team" className="bg-dot-light py-16 sm:py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="inline-flex rounded-full border-2 border-[#0A0A0A] bg-[#8B1DFF] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">
                  {team.eyebrow}
                </p>
                <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl md:text-5xl">
                  {team.heading}
                </h2>
              </div>

              <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {team.members.map((member) => (
                  <TeamCard
                    key={member.id}
                    name={member.name}
                    role={member.role}
                    imageSrc={member.imageSrc}
                    imageAlt={member.imageAlt}
                    imagePosition={member.imagePosition}
                    avatarTone={member.avatarTone}
                    instagramUrl={member.instagramUrl}
                    linkedinUrl={member.linkedinUrl}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 9. ENQUIRY / CTA BAND (black, large) */}
        <section
          id="enquiry"
          className="bg-dot-dark py-16 text-[#FFFFFF] sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="grid grid-cols-1 items-start gap-10 sm:gap-12 lg:grid-cols-12">
                <div className="text-center lg:col-span-5 lg:text-left">
                  <p className="inline-flex rounded-full border border-[#E2FF00] bg-[#E2FF00] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A]">
                    {enquiry.eyebrow}
                  </p>
                  <h2 className="mt-4 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                    {enquiry.heading}
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#E5E5E5] sm:text-lg lg:mx-0">
                    {enquiry.subtext}
                  </p>

                  <div className="mt-7 sm:mt-8">
                    <a
                      href={directWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-[#0A0A0A] bg-[#8B1DFF] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-pop-lime transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2FF00] hover:text-[#0A0A0A] sm:w-auto"
                    >
                      <WhatsAppFaIcon className="h-4 w-4" />
                      <span>{enquiry.whatsappCta}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <EnquiryForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 10. FOOTER (black) */}
      <Footer />

      {/* Floating WhatsApp button (appears after hero scrolls out of view) */}
      <FloatingWhatsAppButton />
    </>
  );
}
