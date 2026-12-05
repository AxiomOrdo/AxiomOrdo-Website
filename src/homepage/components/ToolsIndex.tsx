import { tools, toolsIndex, type Tool } from "../content";
import { cn } from "../../utils/cn";
import { StatusMark } from "./StatusMark";
import { Container, LabelWithArrow } from "./ui";

/**
 * All four tools, visible without opening a menu. Each entry leads with its
 * status in plain words, then the product name, then the product's job. Where
 * a destination is offered, the job is the link label. Where it is not, the
 * job is plain text inside a dashed outline, so availability is readable from
 * structure as well as from the status mark.
 */
export function ToolsIndex() {
  return (
    <section id="tools" aria-labelledby="tools-heading" className="border-b border-line">
      <Container className="py-9 sm:py-12">
        <h2
          id="tools-heading"
          className="text-xl font-semibold tracking-[-0.02em] text-navy sm:text-2xl"
        >
          {toolsIndex.heading}
        </h2>
        <ul className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <li
      className={cn(
        "relative flex flex-col rounded-2xl border p-4 sm:p-5",
        tool.href !== null
          ? "border-edge bg-card transition-colors hover:border-navy"
          : "border-dashed border-edge",
      )}
    >
      <StatusMark status={tool.status} label={tool.statusLabel} />
      <h3 className="mt-3 text-[0.9375rem] font-bold leading-tight text-ink">{tool.name}</h3>

      {tool.href !== null ? (
        <a
          href={tool.href}
          data-tool={tool.id}
          data-placement="tools-index"
          className="mt-1.5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-blue underline decoration-blue/35 underline-offset-4 transition-colors after:absolute after:inset-0 after:rounded-2xl hover:decoration-blue focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-blue"
        >
          <LabelWithArrow label={tool.job} external={tool.external} />
        </a>
      ) : (
        <p className="mt-1.5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-muted">
          {tool.job}
        </p>
      )}

      <p className="mt-2.5 text-sm leading-6 text-muted">{tool.note}</p>
    </li>
  );
}
