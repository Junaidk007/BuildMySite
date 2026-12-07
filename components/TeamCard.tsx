import Image from "next/image";
import { InstagramFaIcon, LinkedInFaIcon } from "./Icons";

interface TeamCardProps {
  name: string;
  role: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  instagramUrl: string;
  linkedinUrl: string;
  avatarTone?: "violet" | "coral" | "lime";
}

const CARD_ACCENTS = {
  violet: "shadow-pop-violet",
  coral: "shadow-pop-coral",
  lime: "shadow-pop-lime",
};

const AVATAR_RING_TONES = {
  violet: "border-[#0A0A0A] ring-4 ring-[#8B1DFF]",
  coral: "border-[#0A0A0A] ring-4 ring-[#FF3B1F]",
  lime: "border-[#0A0A0A] ring-4 ring-[#E2FF00]",
};

/**
 * Team member card with a vivid framed WebP portrait and Font Awesome social links.
 */
export function TeamCard({
  name,
  role,
  imageSrc,
  imageAlt,
  imagePosition = "50% 25%",
  instagramUrl,
  linkedinUrl,
  avatarTone = "violet",
}: TeamCardProps) {
  return (
    <article
      className={`group flex flex-col items-center rounded-3xl border-2 border-[#0A0A0A] bg-[#FFFFFF] p-6 text-center text-[#0A0A0A] transition-all duration-300 hover:-translate-y-1 sm:p-8 ${CARD_ACCENTS[avatarTone]}`}
    >
      <div
        className={`relative h-28 w-28 overflow-hidden rounded-3xl border-2 transition-transform duration-300 group-hover:-translate-y-1 sm:h-32 sm:w-32 ${AVATAR_RING_TONES[avatarTone]}`}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={256}
          height={256}
          loading="lazy"
          style={{ objectPosition: imagePosition }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-5 font-heading text-xl font-bold tracking-tight sm:mt-6 sm:text-2xl">
        {name}
      </h3>
      <p className="mt-1 inline-flex rounded-full bg-[#0A0A0A] px-3 py-0.5 text-xs font-semibold text-[#E2FF00]">
        {role}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-6 sm:gap-3">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on Instagram`}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF3B1F]"
        >
          <InstagramFaIcon className="h-3.5 w-3.5" />
          <span>Instagram</span>
        </a>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on LinkedIn`}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8B1DFF] hover:text-[#FFFFFF]"
        >
          <LinkedInFaIcon className="h-3.5 w-3.5" />
          <span>LinkedIn</span>
        </a>
      </div>
    </article>
  );
}
