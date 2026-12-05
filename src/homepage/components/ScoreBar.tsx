import { rubric } from "../content";
import { cn } from "../../utils/cn";

const total = rubric.reduce((sum, r) => sum + r.points, 0);

/**
 * The 100 points of a Signal audit, drawn to scale: each segment is as wide as
 * the points its area carries.
 *
 * "mini" stands alone in the Signal panel, so it describes itself to assistive
 * technology. "full" sits directly above the table that lists the same
 * numbers, so it is hidden from assistive technology to avoid saying them twice.
 */
export function ScoreBar({ variant, className }: { variant: "mini" | "full"; className?: string }) {
  if (variant === "mini") {
    const label = `Five scored areas totalling ${total} points: ${rubric
      .map((r) => `${r.area}, ${r.points}`)
      .join("; ")}.`;
    return (
      <div role="img" aria-label={label} className={cn("flex gap-[3px]", className)}>
        {rubric.map((r) => (
          <span
            key={r.area}
            style={{ flexGrow: r.points }}
            className="h-2 min-w-0 basis-0 rounded-[2px] bg-evidence"
          />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={cn("flex gap-1", className)}>
      {rubric.map((r) => (
        <span
          key={r.area}
          style={{ flexGrow: r.points }}
          className="flex h-11 min-w-0 basis-0 items-center justify-center rounded-md bg-navy font-mono text-sm font-semibold text-paper"
        >
          {r.points}
        </span>
      ))}
    </div>
  );
}
