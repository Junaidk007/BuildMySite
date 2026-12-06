"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, type ReactNode } from "react";

export type TileTone = "white" | "black" | "grey" | "coral" | "violet" | "lime";

interface FloatingTileProps {
  children: ReactNode;
  label: string;
  tone?: TileTone;
  className?: string;
  parallaxStrength?: number;
  floatDuration?: number;
  floatDelay?: number;
  hideOnMobile?: boolean;
}

const TONE_CLASSES: Record<TileTone, string> = {
  white: "bg-[#FFFFFF] text-[#0A0A0A] border border-[#E5E5E5]",
  black: "bg-[#0A0A0A] text-[#FFFFFF] border border-[#0A0A0A]",
  grey: "bg-[#E5E5E5] text-[#0A0A0A] border border-[#E5E5E5]",
  coral: "bg-[#FE5139] text-[#0A0A0A] border border-[#0A0A0A]/15",
  violet: "bg-[#983BFF] text-[#FFFFFF] border border-[#983BFF]",
  lime: "bg-[#E7FD3A] text-[#0A0A0A] border border-[#0A0A0A]/15",
};

/**
 * Floating monochrome squircle tile for the Hero section.
 * Features a slow staggered vertical float and subtle pointer parallax.
 */
export function FloatingTile({
  children,
  label,
  tone = "white",
  className = "",
  parallaxStrength = 18,
  floatDuration = 5.5,
  floatDelay = 0,
  hideOnMobile = false,
}: FloatingTileProps) {
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      rawX.set(nx * parallaxStrength);
      rawY.set(ny * parallaxStrength);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [parallaxStrength, prefersReducedMotion, rawX, rawY]);

  return (
    <motion.div
      aria-label={label}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className={`${hideOnMobile ? "hidden md:flex" : "flex"} pointer-events-none select-none items-center justify-center ${className}`}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [-7, 7, -7],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: floatDuration,
                delay: floatDelay,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className={`flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center rounded-3xl shadow-tile ${TONE_CLASSES[tone]}`}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
