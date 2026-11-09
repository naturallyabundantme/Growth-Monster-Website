import React, { useMemo } from "react";
import { TrendingUp, DollarSign, ArrowRight } from "lucide-react";
import { computeRoiPriorities, RoiPriority } from "./roi";
import { TrafficSource } from "./types";

interface RoiPanelProps {
  values: Record<number, string>;
  targets: Record<number, number>;
  trafficSource: TrafficSource;
}

const fmtMoney = (n: number) =>
  n >= 1000
    ? `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
    : `$${n.toFixed(0)}`;

const fmtPct = (n: number) => `${Number(n.toFixed(2))}%`;

const fmtValue = (p: RoiPriority) =>
  p.format === "currency" ? fmtMoney(p.current) : fmtPct(p.current);

const fmtTarget = (p: RoiPriority) =>
  p.format === "currency" ? fmtMoney(p.target) : fmtPct(p.target);

export const RoiPanel: React.FC<RoiPanelProps> = ({
  values,
  targets,
  trafficSource,
}) => {
  const priorities = useMemo(
    () => computeRoiPriorities(values, targets, trafficSource),
    [values, targets, trafficSource],
  );

  const outOfBench = priorities.filter((p) => !p.withinBenchmark);
  const totalImpact = outOfBench.reduce((s, p) => s + p.profitImpact, 0);
  const totalExtraDeals = outOfBench.reduce(
    (s, p) => s + (p.downstreamDeals ?? 0),
    0,
  );
  const totalSaved = outOfBench.reduce((s, p) => s + (p.costSaved ?? 0), 0);

  if (outOfBench.length === 0) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          <h2 className="text-base font-extrabold font-display text-foreground">
            ROI Priority Analysis — All Clear
          </h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Every lever is inside its benchmark. Add your Ad Spend, LTV, and
          closed-deal numbers below to see the dollar impact of each
          out-of-benchmark metric.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-6 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-base font-extrabold font-display text-foreground">
            ROI Priority Analysis — Fix the Biggest Leak First
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold">
            +{fmtMoney(totalImpact)} profit if all fixed
          </span>
          {totalExtraDeals > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-primary/15 text-primary border border-primary/30 font-bold">
              +{totalExtraDeals} deals
            </span>
          )}
          {totalSaved > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30 font-bold">
              {fmtMoney(totalSaved)} spend saved
            </span>
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
        Each lever below is outside its benchmark. Fixing it to benchmark lifts
        downstream closed deals (× LTV) or trims wasted spend — ranked by dollar
        impact on your funnel's profitability.
      </p>

      <ol className="space-y-2.5">
        {outOfBench.map((p, i) => (
          <li
            key={p.id}
            className="flex items-start gap-3 p-3 rounded-xl border border-border bg-background/40"
          >
            <div className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 border border-primary/30 text-sm font-black text-primary">
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-foreground">
                  {p.metricName}
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                  {p.section}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${p.leverType === "conversion" ? "bg-primary/10 text-primary border-primary/30" : "bg-amber-500/10 text-amber-400 border-amber-500/30"}`}
                >
                  {p.leverType === "conversion" ? "Growth lever" : "Cost lever"}
                </span>
              </div>
              <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                {fmtValue(p)} now{" "}
                <ArrowRight className="inline w-3 h-3 mx-0.5" /> {fmtTarget(p)}{" "}
                target
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                {p.fixAction}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-sm font-black text-emerald-400">
                +{fmtMoney(p.profitImpact)}
              </div>
              {p.downstreamDeals ? (
                <div className="text-[10px] text-muted-foreground font-mono">
                  +{p.downstreamDeals} deals
                </div>
              ) : p.costSaved ? (
                <div className="text-[10px] text-muted-foreground font-mono">
                  {fmtMoney(p.costSaved)} saved
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground border-t border-border pt-3">
        <DollarSign className="w-3.5 h-3.5 text-primary" />
        <span>
          Impact = extra closed deals × LTV (for conversion levers) or spend
          recovered (for cost levers). Enter your Ad Spend, LTV, and Deals
          Closed in the sheet above to power the numbers.
        </span>
      </div>
    </div>
  );
};
