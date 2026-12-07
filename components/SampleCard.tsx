import Image from "next/image";
import { ArrowOutwardMuiIcon } from "./Icons";

interface SampleCardProps {
  title: string;
  descriptor: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel?: string;
}

/**
 * Bold product-style sample work card sitting inside a dark panel.
 */
export function SampleCard({
  title,
  descriptor,
  url,
  imageSrc,
  imageAlt,
  ctaLabel = "Open site",
}: SampleCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#E2FF00] bg-[#FFFFFF] p-4 text-[#0A0A0A] shadow-pop-lime transition-all duration-300 hover:-translate-y-1 sm:p-6">
      <div>
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#0A0A0A] bg-[#FAFAFA]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1200}
            height={750}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>

        <div className="mt-5 text-center sm:mt-6">
          <h3 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[#525252] sm:text-base">
            {descriptor}
          </p>
        </div>
      </div>

      <div className="mt-5 flex justify-center sm:mt-6">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A0A0A] bg-[#8B1DFF] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-tile transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2FF00] hover:text-[#0A0A0A] sm:w-auto sm:py-2.5"
        >
          <span>{ctaLabel}</span>
          <ArrowOutwardMuiIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}
