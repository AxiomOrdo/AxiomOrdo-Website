import { hero } from "../content";
import { SignalPanel } from "./SignalPanel";
import { Container, GoldRule } from "./ui";

/**
 * First screen: the group promise and the paid Signal action, side by side on
 * a desktop and stacked on a phone. Spacing on small screens is tight on
 * purpose so the action stays above the fold at 390px.
 */
export function Hero() {
  return (
    <section aria-labelledby="promise" className="border-b border-line">
      <Container className="grid gap-5 pb-9 pt-5 sm:gap-8 sm:pb-12 sm:pt-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-14 lg:pt-14">
        <div className="lg:col-span-7">
          <h1
            id="promise"
            className="text-[clamp(2rem,0.9rem_+_3.2vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink"
          >
            {hero.promise}
          </h1>
          <GoldRule className="mt-3.5 sm:mt-6" />
          <p className="mt-3.5 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-xl sm:leading-8">
            {hero.support}
          </p>
        </div>

        <div className="lg:col-span-5">
          <SignalPanel />
        </div>
      </Container>
    </section>
  );
}
