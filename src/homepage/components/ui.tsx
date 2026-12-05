import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

/** Page gutter and measure, matching the live site's container. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

/** The short gold rule the existing identity places under headings. */
export function GoldRule({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("h-[3px] w-14 rounded-full bg-gold", className)} />;
}

/**
 * Direction cue beside a link label. `external` marks links that leave
 * axiomordo.com. Always decorative: the label carries the meaning.
 */
export function Arrow({ external = false, className }: { external?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("inline-block size-[0.85em] shrink-0", className)}
    >
      {external ? <path d="M5 11 11 5M6 5h5v5" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
    </svg>
  );
}

/** A link label followed by its arrow, with the arrow tied to the last word so it never wraps alone. */
export function LabelWithArrow({ label, external = false }: { label: string; external?: boolean }) {
  const cut = label.lastIndexOf(" ");
  const head = cut === -1 ? "" : label.slice(0, cut + 1);
  const tail = cut === -1 ? label : label.slice(cut + 1);
  return (
    <>
      {head}
      <span className="whitespace-nowrap">
        {tail}
        <Arrow external={external} className="ml-[0.35em] -translate-y-[0.06em]" />
      </span>
    </>
  );
}

/** Section heading with the identity's gold rule. */
export function SectionHeading({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2
        id={id}
        className="text-[clamp(1.625rem,1.25rem_+_1.5vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-navy"
      >
        {children}
      </h2>
      <GoldRule className="mt-4 sm:mt-5" />
    </div>
  );
}
