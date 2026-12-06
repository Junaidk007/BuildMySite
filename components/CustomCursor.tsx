"use client";

import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Determines whether the element (or its nearest opaque ancestor) has a dark
 * background so the cursor can switch to a white outline for crisp contrast.
 */
function isElementOverDarkSurface(startEl: Element | null): boolean {
  let el: Element | null = startEl;
  while (el && el !== document.documentElement) {
    const bg = window.getComputedStyle(el).backgroundColor;
    const match = bg.match(
      /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/
    );
    if (match) {
      const r = Number(match[1]);
      const g = Number(match[2]);
      const b = Number(match[3]);
      const a = match[4] !== undefined ? Number(match[4]) : 1;

      if (a > 0.25) {
        const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
        return luminance < 120;
      }
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Custom rounded pointer cursor matching the chunky reference silhouette.
 * Shows solid black on light surfaces and adds a crisp white outline on dark
 * surfaces. Automatically disabled on touch devices and reduced-motion setups.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [overDark, setOverDark] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor-enabled");

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        setVisible(false);
        return;
      }

      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);

      const target =
        event.target instanceof Element
          ? event.target
          : document.elementFromPoint(event.clientX, event.clientY);

      setIsInteractive(
        Boolean(
          target?.closest(
            'a, button, [role="tab"], [role="button"], input, textarea, select, label'
          )
        )
      );
      setOverDark(isElementOverDarkSurface(target));
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        setPressed(true);
      }
    };

    const handlePointerUp = () => setPressed(false);

    const handlePointerLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      root.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  const scale = pressed ? 0.86 : isInteractive ? 1.12 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
    >
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-6px",
          translateY: "-4px",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale,
        }}
        transition={{
          scale: { type: "spring", stiffness: 500, damping: 28 },
          opacity: { duration: 0.12 },
        }}
        className="fixed left-0 top-0"
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          className="overflow-visible drop-shadow-[0_4px_10px_rgba(10,10,10,0.18)]"
        >
          <path
            d="M 6.2 6.8 C 6.0 3.7 8.8 2.6 11.2 4.4 L 25.2 14.8 C 27.6 16.6 26.8 20.0 23.8 20.1 L 19.2 20.2 C 16.2 20.3 14.5 21.4 12.6 23.8 L 10.7 26.2 C 8.7 28.6 5.9 27.4 6.1 24.2 Z"
            fill="#0A0A0A"
            stroke={overDark ? "#FFFFFF" : "transparent"}
            strokeWidth={overDark ? 3.2 : 0}
            strokeLinejoin="round"
            paintOrder="stroke fill"
          />
        </svg>
      </motion.div>
    </div>
  );
}
