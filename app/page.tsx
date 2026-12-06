import {
  CalendarCheck,
  Camera,
  Film,
  Globe,
  Layers,
  MousePointerClick,
  Search,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { BentoCard } from "@/components/BentoCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { PricingCard } from "@/components/PricingCard";
import { PricingSectionPanel } from "@/components/PricingSectionPanel";
import { Reveal } from "@/components/Reveal";
import { SampleCard } from "@/components/SampleCard";
import { StepCard } from "@/components/StepCard";
import { TeamCard } from "@/components/TeamCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const ONLINE_PRESENCE_FEATURES = [
  "Up to 5 pages (Home, About, Services, Gallery, Contact)",
  "Business introduction and services",
  "WhatsApp integration",
  "Contact details",
  "Mobile responsive",
  "Basic SEO",
  "3 revision rounds",
];

const ECOMMERCE_FEATURES = [
  "Up to 7 pages",
  "E-commerce",
  "WhatsApp integration",
  "Booking / enquiry functionality",
  "Mobile responsive",
  "SEO",
  "5 revision rounds",
];

export default function HomePage() {
  const directWhatsAppHref = buildWhatsAppLink(
    "Hi Build My Site! I'd like to discuss a website for my business."
  );

  return (
    <>
      <Navbar />

      <main>
        {/* 1. HERO (light dot grid + floating squircle tiles) */}
        <Hero />

        {/* 2. MARQUEE STRIP (black) */}
        <Marquee />

        {/* 3. SERVICES — BENTO GRID (light) */}
        <section id="services" className="bg-dot-light py-16 sm:py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#525252]">
                  Services
                </p>
                <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl md:text-5xl">
                  Everything your business needs to look legit.
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
                <BentoCard
                  className="md:col-span-2"
                  accent="lime"
                  icon={<Globe className="h-6 w-6" strokeWidth={1.75} />}
                  title="Business website"
                  description="Introduction, services, gallery and contact, all in one clean site."
                />
                <BentoCard
                  className="md:col-span-1"
                  accent="violet"
                  icon={<WhatsAppIcon className="h-6 w-6" />}
                  title="WhatsApp integration"
                  description="Customers message you in one tap."
                />
                <BentoCard
                  className="md:col-span-1"
                  accent="coral"
                  icon={<Smartphone className="h-6 w-6" strokeWidth={1.75} />}
                  title="Mobile responsive"
                  description="Looks sharp on every phone, tablet and laptop."
                />
                <BentoCard
                  className="md:col-span-2"
                  accent="neutral"
                  icon={<Search className="h-6 w-6" strokeWidth={1.75} />}
                  title="SEO"
                  description="Set up so people can actually find you on Google."
                />
                <BentoCard
                  className="md:col-span-1"
                  accent="lime"
                  icon={<CalendarCheck className="h-6 w-6" strokeWidth={1.75} />}
                  title="Booking and enquiry"
                  description="Capture leads and bookings without extra tools."
                />
                <BentoCard
                  className="md:col-span-2"
                  accent="violet"
                  icon={<ShoppingBag className="h-6 w-6" strokeWidth={1.75} />}
                  title="E-commerce"
                  description="Sell your products online with a proper store."
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. PRICING (black section, white cards on dark panel) */}
        <section
          id="pricing"
          className="bg-dot-dark py-16 text-[#FFFFFF] sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Pricing
                </p>
                <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                  Simple pricing. Pay once.
                </h2>
              </div>

              <div className="mt-10 sm:mt-14">
                <PricingSectionPanel
                  businessCard={
                    <PricingCard
                      name="Your Online Presence"
                      price="₹2,999"
                      paymentType="one-time payment"
                      features={ONLINE_PRESENCE_FEATURES}
                    />
                  }
                  storeCard={
                    <PricingCard
                      name="E-Commerce Website"
                      price="₹5,999"
                      paymentType="one-time payment"
                      tag="For stores"
                      featured
                      features={ECOMMERCE_FEATURES}
                    />
                  }
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. HOW IT WORKS (light) */}
        <section id="how-it-works" className="bg-dot-light py-16 sm:py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#525252]">
                  How it works
                </p>
                <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl md:text-5xl">
                  No drama. Just delivery.
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
                <StepCard
                  stepNumber="1"
                  title="Brief"
                  accent="coral"
                  description="Tell us what you need. One call is enough to get moving."
                />
                <StepCard
                  stepNumber="2"
                  title="Build"
                  accent="violet"
                  description="Design, code and AI wired together, with updates along the way."
                />
                <StepCard
                  stepNumber="3"
                  title="Launch"
                  accent="lime"
                  description="You go live. We stick around for support and upgrades."
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. BUILT TO SELL (black section, 4-card bento) */}
        <section
          id="built-to-sell"
          className="bg-dot-dark py-16 text-[#FFFFFF] sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Built to sell
                </p>
                <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                  Small details that turn visitors into customers.
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
                <BentoCard
                  variant="dark"
                  accent="coral"
                  className="md:col-span-2"
                  icon={<Layers className="h-6 w-6" strokeWidth={1.75} />}
                  title="Show fewer options"
                  description="Too many products at once makes people leave. We put your bestsellers first and keep the rest one tap away."
                />
                <BentoCard
                  variant="dark"
                  accent="violet"
                  className="md:col-span-1"
                  icon={<Film className="h-6 w-6" strokeWidth={1.75} />}
                  title="Make your reels findable"
                  description="Visitors remember how a product looked, not its name. We add a strip of your reels on the homepage, each linking straight to the product."
                />
                <BentoCard
                  variant="dark"
                  accent="lime"
                  className="md:col-span-1"
                  icon={<Camera className="h-6 w-6" strokeWidth={1.75} />}
                  title="Use real customer photos"
                  description="Buyers trust photos from real homes more than studio shots. We place one next to the price."
                />
                <BentoCard
                  variant="dark"
                  accent="coral"
                  className="md:col-span-2"
                  icon={
                    <MousePointerClick className="h-6 w-6" strokeWidth={1.75} />
                  }
                  title="A navbar that sells"
                  description="One bold Enquire button in the navbar, on every page, always within thumb reach."
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. SAMPLE WORK (white cards on dark panel) */}
        <section
          id="work"
          className="border-t border-white/10 bg-[#0A0A0A] py-16 text-[#FFFFFF] sm:py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                  Work
                </p>
                <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                  Recent work.
                </h2>
              </div>

              <div className="mt-10 rounded-3xl border border-white/12 bg-[#111111] p-4 sm:mt-14 sm:p-8 md:p-10">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {/* TODO: Replace placeholder screenshot with real Little Knot Studio capture */}
                  <SampleCard
                    title="Little Knot Studio"
                    descriptor="Handmade crochet and custom orders"
                    url="https://littleknot.vercel.app/"
                    imageSrc="/samples/little-knot-placeholder.png"
                    imageAlt="Little Knot Studio website preview placeholder"
                  />

                  {/* TODO: Replace placeholder screenshot with real SweetSis & Co. capture */}
                  <SampleCard
                    title="SweetSis & Co."
                    descriptor="Luxury artisan bakery and patisserie"
                    url="https://sweetsis.netlify.app/"
                    imageSrc="/samples/sweetsis-placeholder.png"
                    imageAlt="SweetSis & Co. website preview placeholder"
                  />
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
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#525252]">
                  Team
                </p>
                <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl md:text-5xl">
                  Two developers. One goal.
                </h2>
              </div>

              <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2">
                <TeamCard
                  name="Junaid Khan"
                  initials="JK"
                  role="Developer"
                  avatarTone="violet"
                  instagramUrl="https://www.instagram.com/junaid.k0007/"
                  linkedinUrl="https://www.linkedin.com/in/junaidkhan0007"
                />
                <TeamCard
                  name="Kanchan Kapri"
                  initials="KK"
                  role="Developer"
                  avatarTone="coral"
                  instagramUrl="https://www.instagram.com/kanchan_the_kitty/"
                  linkedinUrl="https://www.linkedin.com/in/kanchan-kapri/"
                />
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
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                    Start a project
                  </p>
                  <h2 className="mt-3 font-heading text-[1.75rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#FFFFFF] sm:text-4xl md:text-5xl">
                    Ready to get your website?
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#A3A3A3] sm:text-lg lg:mx-0">
                    Send us a quick enquiry. It opens straight in WhatsApp.
                  </p>

                  <div className="mt-7 sm:mt-8">
                    <a
                      href={directWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FFFFFF] px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7FD3A] sm:w-auto"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Chat on WhatsApp</span>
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

      {/* Floating monochrome WhatsApp button (appears after hero scrolls out of view) */}
      <FloatingWhatsAppButton />
    </>
  );
}
