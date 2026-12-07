export type StepAccent = "coral" | "violet" | "lime";

interface StepCardProps {
  stepNumber: string;
  title: string;
  description: string;
  accent?: StepAccent;
}

const STEP_CIRCLE_CLASSES: Record<StepAccent, string> = {
  coral: "bg-[#FF3B1F] text-[#0A0A0A] border-2 border-[#0A0A0A]",
  violet: "bg-[#8B1DFF] text-[#FFFFFF] border-2 border-[#0A0A0A]",
  lime: "bg-[#E2FF00] text-[#0A0A0A] border-2 border-[#0A0A0A]",
};

const STEP_CARD_SHADOWS: Record<StepAccent, string> = {
  coral: "shadow-pop-coral",
  violet: "shadow-pop-violet",
  lime: "shadow-pop-lime",
};

/**
 * Bold numbered process card for the "How It Works" section.
 */
export function StepCard({
  stepNumber,
  title,
  description,
  accent = "coral",
}: StepCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-3xl border-2 border-[#0A0A0A] bg-[#FFFFFF] p-6 text-[#0A0A0A] transition-all duration-300 hover:-translate-y-1 sm:p-8 ${STEP_CARD_SHADOWS[accent]}`}
    >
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
