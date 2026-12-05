import type { ToolStatus } from "../content";
import { cn } from "../../utils/cn";

const tone: Record<ToolStatus, string> = {
  open: "text-open",
  "details-only": "text-partial",
  "under-repair": "text-closed",
};

/**
 * States a tool's status in words, backed by a shape: a full disc when the
 * tool is open, a half disc when only its product page is offered, an empty
 * ring when it is not available. Colour is the third cue, never the only one.
 */
export function StatusMark({
  status,
  label,
  className,
}: {
  status: ToolStatus;
  label: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-1.5 text-[0.8125rem] font-semibold leading-none",
        tone[status],
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0">
        <circle cx="6" cy="6" r="4.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {status === "open" && <circle cx="6" cy="6" r="4.75" fill="currentColor" />}
        {status === "details-only" && <path d="M6 1.25a4.75 4.75 0 0 0 0 9.5z" fill="currentColor" />}
      </svg>
      {label}
    </p>
  );
}
