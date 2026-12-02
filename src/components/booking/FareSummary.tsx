import { ChevronDown, Info } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { formatINR, type FareEstimate } from "@/lib/booking";

interface FareSummaryProps {
  estimate: FareEstimate | null;
  /** Shown when there is nothing to estimate yet. */
  emptyHint: string;
}

/**
 * Fare estimate. The total stays visible; the itemised breakdown and the list of
 * excluded charges sit behind a disclosure so the booking card stays short enough
 * to fit on a laptop screen without scrolling.
 */
export const FareSummary = ({ estimate, emptyHint }: FareSummaryProps) => {
  if (!estimate) {
    return (
      <p className="flex items-start gap-2 rounded-md border border-dashed border-border bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
        <Info className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {emptyHint}
      </p>
    );
  }

  return (
    <Collapsible className="rounded-md border border-border bg-muted/40">
      <div
        className="flex items-center justify-between gap-3 px-3 py-2.5"
        aria-live="polite"
      >
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">
            Estimated total
            {estimate.chargeableKm != null && ` · ${estimate.chargeableKm} km`}
          </p>
          <p className="text-lg font-bold leading-tight text-primary">
            {formatINR(estimate.total)}
          </p>
        </div>

        <CollapsibleTrigger className="group flex shrink-0 items-center gap-1 rounded-sm text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Breakdown
          <ChevronDown
            className="h-3.5 w-3.5 transition-transform group-data-[state=open]:rotate-180"
            aria-hidden="true"
          />
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent>
        <div className="space-y-3 border-t border-border px-3 py-3">
          <dl className="space-y-1.5 text-xs">
            {estimate.lines.map((line) => (
              <div key={line.label} className="flex items-start justify-between gap-3">
                <dt className="min-w-0">
                  <span className="text-foreground">{line.label}</span>
                  {line.detail && (
                    <span className="block text-muted-foreground">{line.detail}</span>
                  )}
                </dt>
                <dd className="shrink-0 font-medium tabular-nums text-foreground">
                  {formatINR(line.amount)}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 border-t border-border pt-1.5">
              <dt className="text-muted-foreground">GST (5%)</dt>
              <dd className="shrink-0 tabular-nums text-muted-foreground">
                {formatINR(estimate.gst)}
              </dd>
            </div>
          </dl>

          {estimate.minKmApplied && (
            <p className="text-xs text-muted-foreground">
              A minimum chargeable distance applies on this route, so the estimate
              uses the minimum rather than the shorter actual distance.
            </p>
          )}

          <div>
            <p className="mb-1 text-xs font-medium text-foreground">
              Not included
            </p>
            <ul className="space-y-0.5 text-xs text-muted-foreground">
              {estimate.excluded.map((item) => (
                <li key={item} className="flex gap-1.5">
                  <span aria-hidden="true">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-muted-foreground">
            Distances are approximate. Your invoice is raised on the GPS-measured
            distance actually travelled.
          </p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
