import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface SampleCardProps {
  title: string;
  descriptor: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
}

/**
 * White product-style sample work card sitting inside a dark panel.
 */
export function SampleCard({
  title,
  descriptor,
  url,
  imageSrc,
  imageAlt,
}: SampleCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E5E5] bg-[#FFFFFF] p-4 text-[#0A0A0A] shadow-soft transition-all duration-300 hover:scale-[1.01] sm:p-6">
      <div>
        {/* TODO: Replace placeholder screenshot with a real site capture when ready */}
        <div className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5]">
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
          <p className="mt-1.5 text-sm text-[#525252] sm:text-base">
            {descriptor}
          </p>
        </div>
      </div>

      <div className="mt-5 flex justify-center sm:mt-6">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#983BFF] hover:bg-[#983BFF] sm:w-auto sm:py-2.5"
        >
          <span>Open site</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}
