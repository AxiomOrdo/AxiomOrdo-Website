import { proof, rubric, signal } from "../content";
import { ScoreBar } from "./ScoreBar";
import { SignalAction } from "./SignalPanel";
import { Container, LabelWithArrow, SectionHeading } from "./ui";

export function SignalProof({ repeatAction }: { repeatAction: boolean }) {

  return (
    <section id="signal-report" aria-labelledby="proof-heading" className="border-b border-line">
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          <SectionHeading id="proof-heading">{proof.heading}</SectionHeading>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">{proof.lede}</p>
        </div>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink sm:text-xl">
              {proof.rubricHeading}
            </h3>
            <ScoreBar variant="full" className="mt-4" />
            <table className="mt-2 w-full border-collapse text-left">
              <caption className="sr-only">
                The five areas a Signal audit scores and the points available in each
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="py-2.5 pr-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                  >
                    {proof.rubricColumns.area}
                  </th>
                  <th
                    scope="col"
                    className="py-2.5 text-right text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                  >
                    {proof.rubricColumns.points}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rubric.map((r) => (
                  <tr key={r.area} className="border-t border-edge align-top">
                    <th scope="row" className="py-3 pr-4 font-normal">
                      <span className="block text-[0.9375rem] font-semibold text-ink">{r.area}</span>
                      <span className="mt-0.5 block text-sm leading-6 text-muted">{r.question}</span>
                    </th>
                    <td className="py-3 text-right font-mono text-[0.9375rem] font-semibold tabular-nums text-ink">
                      {r.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-6 text-muted">{proof.ownAudit}</p>
          </div>

          <article className="lg:col-span-7 self-start rounded-2xl border border-edge bg-card p-6 sm:p-8" aria-labelledby="sample-heading">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Illustrative example</p>
            <h3 id="sample-heading" className="mt-3 text-2xl font-semibold tracking-tight text-ink">{proof.sampleTitle}</h3>
            <p className="mt-4 text-base leading-7 text-muted">{proof.sampleBody}</p>
            <ul className="mt-6 space-y-3 border-y border-line py-5 text-sm leading-6 text-ink">
              <li>Five scoring areas, with the evidence behind each check</li>
              <li>Findings explained in plain language</li>
              <li>Prioritised fixes and a record of the pages checked</li>
            </ul>
            <p className="mt-5 text-sm leading-6 text-muted">{proof.sampleNote}</p>
            <a href={proof.exampleReport.href} data-tool="ordo-signal" data-placement="example-report"
              className="mt-5 inline-flex min-h-11 items-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-ink">
              <span><LabelWithArrow label={proof.exampleReport.label} /></span>
            </a>
          </article>
        </div>

        <nav aria-label="Website audit guides" className="mt-8 grid gap-4 text-base font-semibold text-navy underline-offset-4 sm:grid-cols-3">
          <a className="underline" href="/signal/website-audit-service#audit-cost">How much does a UK website audit cost?</a>
          <a className="underline" href="/signal/website-not-showing-on-google#traffic-drop">Why has my Google traffic dropped?</a>
          <a className="underline" href="/signal/why-my-website-isnt-generating-leads#enquiry-rate">Why do visits lead to so few enquiries?</a>
        </nav>

        {repeatAction ? (
          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-edge bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7">
            <div>
              <p className="text-xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
                {signal.offer.lead} {signal.offer.price}
              </p>
              <p className="mt-1.5 text-sm leading-6 text-muted">{signal.actionNote}</p>
            </div>
            <SignalAction placement="after-example" tone="on-paper" className="w-full shrink-0 sm:w-auto" />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
