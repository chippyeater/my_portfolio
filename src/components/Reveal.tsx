import { useEffect, useRef, useState, type CSSProperties, type Key, type ReactNode } from "react";

export type RevealAs = "div" | "section" | "article" | "figure" | "aside";

interface RevealProps {
  key?: Key;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: RevealAs;
  id?: string;
  /** Slight stagger delay for sibling cards in a grid (auto-capped to keep scrolling snappy) */
  delayMs?: number;
  /** Vertical translate distance in px (8-12px recommended) */
  offsetY?: number;
  /** Duration in ms (300-450ms recommended) */
  durationMs?: number;
  /** IntersectionObserver rootMargin */
  rootMargin?: string;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scroll-into-view reveal wrapper.
 * Progressive-enhancement safe:
 * - Renders visible by default before hydration / if JS fails.
 * - Immediately shows elements already in or above the viewport on mount (zero initial flicker).
 * - Reveals below-the-fold elements once via IntersectionObserver with subtle fade + 8-12px rise.
 * - Respects prefers-reduced-motion: reduce.
 */
export function Reveal({
  children,
  className = "",
  style,
  as = "div",
  id,
  delayMs = 0,
  offsetY = 10,
  durationMs = 380,
  rootMargin = "0px 0px -28px 0px",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  // Start visible (null = untouched / visible) so SSR or no-JS never traps content invisible
  const [phase, setPhase] = useState<"idle" | "hidden" | "revealed">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (getPrefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setPhase("revealed");
      return;
    }

    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight || document.documentElement.clientHeight || 800;

    // Elements already visible or above the fold appear immediately without hiding first
    if (rect.top < viewportH * 0.96) {
      setPhase("revealed");
      return;
    }

    setPhase("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < viewportH) {
            setPhase("revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin,
        threshold: 0.02,
      }
    );

    observer.observe(el);

    // Safety fallback in case a layout/anchor jump bypasses intersection
    const handleScrollFallback = () => {
      const currentRect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      if (currentRect.top < vh * 0.98) {
        setPhase("revealed");
        observer.unobserve(el);
      }
    };
    window.addEventListener("scroll", handleScrollFallback, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollFallback);
    };
  }, [rootMargin]);

  const cappedDelay = Math.min(Math.max(delayMs, 0), 200);
  const clampedOffset = Math.min(Math.max(offsetY, 6), 12);
  const clampedDuration = Math.min(Math.max(durationMs, 300), 450);

  const revealStyle: CSSProperties =
    phase === "hidden"
      ? {
          opacity: 0,
          transform: `translate3d(0, ${clampedOffset}px, 0)`,
          transitionProperty: "opacity, transform",
          transitionDuration: `${clampedDuration}ms`,
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          transitionDelay: `${cappedDelay}ms`,
          ...style,
        }
      : phase === "revealed"
        ? {
            opacity: 1,
            transform: "none",
            transitionProperty: "opacity, transform",
            transitionDuration: `${clampedDuration}ms`,
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: `${cappedDelay}ms`,
            ...style,
          }
        : style || {};

  const Tag = as;

  return (
    <Tag
      id={id}
      ref={ref as never}
      className={`reveal-motion-target ${className}`}
      style={revealStyle}
    >
      {children}
    </Tag>
  );
}
