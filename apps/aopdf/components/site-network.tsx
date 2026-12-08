import destinations from "../../../src/lib/site-network.json";

export function SiteNetwork({ current = "axiomordo" }: { current?: string }) {
  return <nav data-site-network="true" aria-label="AxiomOrdo network" style={{ borderTop: "1px solid currentColor", marginTop: "24px", paddingTop: "16px", fontSize: "14px", lineHeight: 1.5 }}>
    <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Part of AxiomOrdo</p>
    <ul style={{ display: "flex", flexWrap: "wrap", columnGap: "24px", rowGap: "4px", listStyle: "none", padding: 0, margin: 0 }}>
      {destinations.filter(item => item.id !== current).map(item => <li key={item.id}><a href={item.href} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}>{item.label}</a></li>)}
    </ul>
  </nav>;
}
