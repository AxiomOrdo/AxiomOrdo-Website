import { group, groupBrands } from "../content";
import { Container, LabelWithArrow, SectionHeading } from "./ui";

/**
 * The group's other brands, each linked once to its own website with a
 * descriptive anchor. No prices, no products and no checkout appear here:
 * Meriden sells on its own site and Gate Zero is a pilot.
 */
export function GroupBrands() {
  return (
    <section id="group" aria-labelledby="group-heading" className="border-b border-line">
      <Container className="py-14 sm:py-20">
        <SectionHeading id="group-heading">{group.heading}</SectionHeading>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
          {groupBrands.map((brand) => (
            <li
              key={brand.id}
              className="relative flex flex-col rounded-2xl border border-edge bg-card p-5 transition-colors hover:border-navy sm:p-7"
            >
              <p className="text-[0.8125rem] font-semibold leading-none text-muted">{brand.tag}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink">{brand.name}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-7 text-muted">{brand.summary}</p>
              <a
                href={brand.link.href}
                data-group-brand={brand.id}
                data-placement="group-brands"
                className="mt-auto pt-4 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-blue underline decoration-blue/35 underline-offset-4 transition-colors after:absolute after:inset-0 after:rounded-2xl hover:decoration-blue focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-blue"
              >
                <LabelWithArrow label={brand.link.label} external />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
