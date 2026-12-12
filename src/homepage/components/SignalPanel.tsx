import { signal } from "../content";
import { cn } from "../../utils/cn";
import { ScoreBar } from "./ScoreBar";
import { Arrow } from "./ui";

/**
 * The one Signal action. It is rendered in the first screen always, and after
 * the report example only in the experiment's second arm. Label and
 * destination are identical in both places; `data-placement` tells them apart
 * for whatever permitted measurement already exists.
 */
export function SignalAction({
  placement,
  tone,
  className,
}: {
  placement: "hero" | "after-example";
  tone: "on-dark" | "on-paper";
  className?: string;
}) {
  return (
    <a
      href={signal.action.href}
      data-tool="ordo-signal"
      data-placement={placement}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-base font-semibold transition-colors",
        tone === "on-dark"
          ? "bg-champagne text-carbon hover:bg-[#e3c995]"
          : "bg-navy text-paper hover:bg-ink",
        className,
      )}
    >
      {signal.action.label}
      <Arrow />
    </a>
  );
}

/**
 * The featured Ordo Signal block, and the only dark surface inside the paper
 * body. Everything a visitor needs to act sits above the divider; the report
 * detail below it can fall under the fold on a phone without hiding the action.
 */
export function SignalPanel() {
  return (
    <section
      aria-labelledby="signal-offer"
      className="on-dark relative isolate overflow-hidden rounded-[1.25rem] bg-carbon text-white shadow-[0_28px_60px_-32px_rgba(5,8,16,0.6)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(98,187,255,0.18),transparent_58%)]"
      />

      <div className="px-5 pb-5 pt-5 sm:px-8 sm:pb-7 sm:pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-evidence">{signal.name}</p>
        <h2
          id="signal-offer"
          className="mt-2 text-[1.625rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:mt-3 sm:text-[2.125rem] lg:text-[1.75rem] xl:text-[2.125rem]"
        >
          {signal.offer.lead}{" "}
          <span className="whitespace-nowrap text-champagne">{signal.offer.price}</span>
        </h2>
        <p className="mt-2 text-[0.9375rem] leading-6 text-mist sm:mt-3 sm:text-[1.0625rem] sm:leading-7">
          {signal.summary}
        </p>
        <SignalAction placement="hero" tone="on-dark" className="mt-3.5 w-full sm:mt-6 sm:w-auto" />
        <p className="mt-3 text-[0.8125rem] leading-5 text-haze sm:text-sm">{signal.actionNote}</p>
        <a href="/signal#services" className="mt-2 inline-block text-sm font-semibold text-evidence underline underline-offset-4">See report prices and scope</a>
      </div>

      <div className="border-t border-white/10 px-5 py-4 sm:px-8 sm:py-5">
        <p className="text-sm leading-6 text-mist">{signal.reportLine}</p>
        <ScoreBar variant="mini" className="mt-3" />
        <p className="mt-2 text-[0.8125rem] leading-5 text-haze">{signal.scoreCaption}</p>
      </div>
    </section>
  );
}
