import { ArrowRight } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export const FORM_ANCHOR = "#agendar";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1168px] px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm font-medium text-brand", className)}>{children}</p>;
}

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const ctaStyles = {
  navy: "bg-navy text-navy-foreground hover:bg-navy/90 shadow-card",
  brand: "bg-brand text-primary-foreground hover:bg-brand/90 shadow-float",
  white: "bg-card text-brand hover:bg-card/90",
} as const;

export function CtaLink({
  children,
  variant = "navy",
  className,
}: {
  children: ReactNode;
  variant?: keyof typeof ctaStyles;
  className?: string;
}) {
  return (
    <a
      href={FORM_ANCHOR}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
        ctaStyles[variant],
        className,
      )}
    >
      {children}
      <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

/** Rounded-diamond outline taken from the Imobitech mark, used as a background shape. */
export function BrandShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <rect x="40" y="40" width="120" height="120" rx="34" transform="rotate(45 100 100)" stroke="currentColor" strokeWidth="6" />
      <rect x="58" y="58" width="84" height="84" rx="26" transform="rotate(45 100 100)" stroke="currentColor" strokeWidth="4" opacity="0.55" />
    </svg>
  );
}
