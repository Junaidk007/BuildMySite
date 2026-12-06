export type StepAccent = "coral" | "violet" | "lime";

interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  accent?: StepAccent;
}

const STEP_CIRCLE_CLASSES: Record<StepAccent, string> = {
  coral: "bg-[#FE5139] text-[#0A0A0A] border border-[#0A0A0A]/15",
  violet: "bg-[#983BFF] text-[#FFFFFF] border border-[#983BFF]",
  lime: "bg-[#E7FD3A] text-[#0A0A0A] border border-[#0A0A0A]/15",
};

/**
 * Numbered process card for the "How It Works" light section.
 */
export function StepCard({
  stepNumber,
  title,
  description,
  accent = "coral",
}: StepCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 text-[#0A0A0A] shadow-soft transition-all duration-300 hover:scale-[1.01] hover:border-[#0A0A0A]/30 sm:p-8">
      <div
        className={`mb-6 flex h-12 w-12 items-center justify-center rounded-full font-heading text-lg font-bold transition-transform duration-300 group-hover:scale-105 sm:mb-10 sm:h-14 sm:w-14 sm:text-xl ${STEP_CIRCLE_CLASSES[accent]}`}
      >
        {stepNumber}
      </div>

      <div>
        <h3 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
          {description}
        </p>
      </div>
    </article>
  );
}
