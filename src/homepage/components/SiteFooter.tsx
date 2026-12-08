import { company, companyLinks, groupBrands, legalLinks, tools, veteranOwned } from "../content";
import { Container } from "./ui";

interface FooterItem {
  label: string;
  href: string | null;
  tool?: string;
  brand?: string;
}

/**
 * Tool and brand links are derived from the same records as the body, so a
 * gate changed in the content file changes the footer too.
 */
const groups: { heading: string; items: FooterItem[] }[] = [
  {
    heading: "Tools",
    items: tools.map((tool) => ({
      label: tool.name === "Document Assurance" ? "Document Assurance (unavailable)" : tool.href === null ? `${tool.name} (${tool.statusLabel.toLowerCase()})` : tool.name,
      href: tool.name === "Document Assurance" ? "https://www.axiomordo.com/da" : tool.href,
      tool: tool.id,
    })),
  },
  {
    heading: "Part of AxiomOrdo",
    items: groupBrands.map((brand) => ({ label: brand.name === "Gate Zero" ? "Gate Zero — enquiry" : brand.name, href: brand.link.href, brand: brand.id })),
  },
  { heading: "Company", items: companyLinks },
  { heading: "Legal", items: legalLinks },
];

/** Legal and company identity lives here and on the About page, not in the page body. */
export function SiteFooter() {
  return (
    <footer className="on-dark bg-graphite text-mist">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 text-white">
              <span aria-hidden="true" className="brand-mark h-8" />
              <a href="https://www.axiomordo.com/" className="text-[1.0625rem] font-bold tracking-[-0.01em]">AxiomOrdo</a>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6">
              {company.name}. {company.registration} {company.registeredOffice}
            </p>
            <a
              href={`mailto:${company.email}`}
              data-placement="footer"
              className="mt-1 inline-flex min-h-11 items-center text-sm text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
            >
              {company.email}
            </a>
            <a href={veteranOwned.href} className="mt-5 flex w-fit flex-col gap-2 rounded text-sm text-mist underline-offset-4 hover:text-white hover:underline">
              <img src={veteranOwned.image} alt="AxiomOrdo Ltd is verified by British Veteran Owned" width={1920} height={1146} className="h-auto w-36" loading="lazy" />
              <span>{veteranOwned.label}</span>
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 lg:col-span-8">
            {groups.map((g) => (
              <div key={g.heading}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-haze">{g.heading}</p>
                <ul className="mt-2">
                  {g.items.map((item) => (
                    <li key={item.label}>
                      {item.href === null ? (
                        <span className="flex min-h-11 items-center py-2 text-sm leading-5 text-haze">{item.label}</span>
                      ) : (
                        <a
                          href={item.href}
                          data-tool={item.tool}
                          data-group-brand={item.brand}
                          data-placement="footer"
                          className="flex min-h-11 items-center py-2 text-sm leading-5 text-mist underline-offset-4 transition-colors hover:text-white hover:underline"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[0.8125rem] leading-5 text-haze sm:flex-row sm:justify-between">
          <p>
            © {company.copyrightYear} {company.name}
          </p>
          <p>
            Homepage last reviewed{" "}
            <time dateTime={company.lastReviewed.iso}>{company.lastReviewed.display}</time>.
          </p>
        </div>
      </Container>
    </footer>
  );
}
