import { InstagramIcon, LinkedInIcon } from "./SocialIcons";

interface TeamCardProps {
  name: string;
  initials: string;
  role: string;
  instagramUrl: string;
  linkedinUrl: string;
  avatarTone?: "violet" | "coral" | "lime";
}

const AVATAR_TONES = {
  violet: "bg-[#983BFF] text-[#FFFFFF]",
  coral: "bg-[#FE5139] text-[#0A0A0A] border border-[#0A0A0A]/15",
  lime: "bg-[#E7FD3A] text-[#0A0A0A] border border-[#0A0A0A]/15",
};

/**
 * Team member card with a poppy squircle avatar tile and social links.
 */
export function TeamCard({
  name,
  initials,
  role,
  instagramUrl,
  linkedinUrl,
  avatarTone = "violet",
}: TeamCardProps) {
  return (
    <article className="group flex flex-col items-center rounded-3xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 text-center text-[#0A0A0A] shadow-soft transition-all duration-300 hover:scale-[1.01] hover:border-[#0A0A0A]/30 sm:p-10">
      <div
        aria-hidden="true"
        className={`flex h-20 w-20 items-center justify-center rounded-3xl font-heading text-xl font-bold tracking-tight shadow-tile transition-transform duration-300 group-hover:-translate-y-1 sm:h-24 sm:w-24 sm:text-2xl ${AVATAR_TONES[avatarTone]}`}
      >
        {initials}
      </div>

      <h3 className="mt-5 font-heading text-xl font-bold tracking-tight sm:mt-6 sm:text-2xl">
        {name}
      </h3>
      <p className="mt-1 text-sm font-medium text-[#525252]">{role}</p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-6 sm:gap-3">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on Instagram`}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A0A0A] hover:bg-[#E7FD3A]"
        >
          <InstagramIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Instagram</span>
        </a>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on LinkedIn`}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#983BFF] hover:bg-[#983BFF] hover:text-[#FFFFFF]"
        >
          <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </div>
    </article>
  );
}
