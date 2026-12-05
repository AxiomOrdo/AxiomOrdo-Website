import { company, nav, type NavItem } from "../content";
import { Container } from "./ui";

const visibility: Record<NavItem["show"], string> = {
  always: "",
  "not-tiny": "max-[359px]:hidden",
  desktop: "hidden lg:block",
};

/**
 * Graphite group header. It is not sticky, so it never covers part of a small
 * screen, and it carries no Signal button: the paid action has one home in the
 * first screen, which keeps its position testable.
 */
export function SiteHeader() {
  return (
    <header className="on-dark bg-graphite text-white">
      <Container className="flex h-14 items-center justify-between gap-3 sm:h-16">
        <a href="/" className="flex h-11 shrink-0 items-center gap-2 sm:gap-2.5">
          <span aria-hidden="true" className="brand-mark h-7 sm:h-8" />
          <span>
            <span className="block text-base font-bold leading-none tracking-[-0.01em] sm:text-[1.0625rem]">
              AxiomOrdo
            </span>
            <span className="mt-1.5 hidden text-[0.625rem] font-medium uppercase leading-none tracking-[0.2em] text-haze sm:block">
              {company.descriptor}
            </span>
          </span>
        </a>

        <nav aria-label="Primary">
          <ul className="-mr-2 flex items-center sm:-mr-3">
            {nav.map((item) => (
              <li key={item.label} className={visibility[item.show]}>
                <a
                  href={item.href}
                  className="flex h-11 items-center whitespace-nowrap px-2 text-sm text-mist underline-offset-4 transition-colors hover:text-white hover:underline sm:px-3 sm:text-[0.9375rem]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
