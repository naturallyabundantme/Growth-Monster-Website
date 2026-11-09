import {
  MetricFormat,
  MetricSection,
  TrafficSource,
  METRIC_DEFS,
  ORGANIC_METRIC_DEFS,
} from "./types";

// --- ROI priority analysis ---
// Models the funnel as multiplicative: each conversion-rate lever, when brought
// up to its benchmark, grows downstream closed deals by (target/current - 1).
// Cost levers above benchmark, when brought down, save volume × (current - target).
// Profit impact = additional closed deals × LTV (revenue) + cost savings.

export interface RoiPriority {
  id: number;
  metricName: string;
  section: MetricSection;
  format: MetricFormat;
  current: number;
  target: number;
  withinBenchmark: boolean;
  profitImpact: number; // $ additional profit if fixed to benchmark
  leverType: "conversion" | "cost";
  downstreamDeals?: number; // extra closed deals from fixing a conversion lever
  costSaved?: number; // $ saved from fixing a cost lever
  fixAction: string;
}

interface ConversionLever {
  id: number;
  name: string;
  section: MetricSection;
  fix: string;
}

interface CostLever {
  id: number;
  name: string;
  section: MetricSection;
  volumeId: number; // metric id whose count the cost applies to
  fix: string;
}

const CONVERSION_LEVERS: ConversionLever[] = [
  {
    id: 9,
    name: "Landing Page View %",
    section: "ADVERTISING",
    fix: "Fix page load speed, broken redirects, and confirm the tracking pixel fires on every page load — recover the ad clicks that never reach your page.",
  },
  {
    id: 11,
    name: "Optin Rate",
    section: "FUNNEL",
    fix: "Rewrite the landing-page headline + CTA, add social proof, and reduce form fields to lift opt-in.",
  },
  {
    id: 13,
    name: "VSL Watch Rate",
    section: "FUNNEL",
    fix: "Rewrite the VSL hook (first 15s), tighten pacing, and add pattern interrupts every 2–3 minutes.",
  },
  {
    id: 15,
    name: "VSL → Calendar Conversion",
    section: "FUNNEL",
    fix: "Add a clear 'Book Your Call' CTA immediately after the VSL and reduce friction to the calendar page.",
  },
  {
    id: 17,
    name: "Booking Completion Rate",
    section: "FUNNEL",
    fix: "Embed the calendar directly, enable 1-click booking, and remove every extra step from the booking flow.",
  },
  {
    id: 20,
    name: "Show-Up Rate",
    section: "SALES",
    fix: "Run a 3-touch reminder sequence (email + SMS + call) with a reschedule link to defend booked calls.",
  },
  {
    id: 22,
    name: "Close Rate",
    section: "SALES",
    fix: "Sharpen the sales script, add an objection-handling framework, and record & review calls daily.",
  },
];

const COST_LEVERS: CostLever[] = [
  {
    id: 4,
    name: "Cost per CTR (CPC All)",
    section: "ADVERTISING",
    volumeId: 7,
    fix: "Tighten targeting, refresh creatives, and pause ads with high CPC/CPM.",
  },
  {
    id: 6,
    name: "Cost per Link Click",
    section: "ADVERTISING",
    volumeId: 7,
    fix: "Prune expensive clicks and double down on your winning ad angles.",
  },
  {
    id: 12,
    name: "Cost per Lead",
    section: "FUNNEL",
    volumeId: 10,
    fix: "Lift LPV % and opt-in rate above — cheaper views and leads bring cost per lead down.",
  },
  {
    id: 18,
    name: "Cost per Booked Call",
    section: "FUNNEL",
    volumeId: 16,
    fix: "Raise booking completion rate; cheaper, more plentiful leads flow through to cheaper calls.",
  },
];

const num = (values: Record<number, string>, id: number): number => {
  const raw = values[id] || "";
  const n = parseFloat(String(raw).replace(/[^0-9.\-]/g, ""));
  return isNaN(n) ? 0 : n;
};

// Compute the ROI-ordered priorities for metrics outside their benchmark.
export const computeRoiPriorities = (
  values: Record<number, string>,
  targets: Record<number, number>,
  trafficSource: TrafficSource = "ads",
): RoiPriority[] => {
  const closed = num(values, 21);
  const ltv = num(values, 23);

  const allDefs = [...METRIC_DEFS, ...ORGANIC_METRIC_DEFS];
  const formatFor = (id: number): MetricFormat =>
    allDefs.find((m) => m.id === id)?.format ?? "number";
  const sectionFor = (id: number): MetricSection =>
    allDefs.find((m) => m.id === id)?.section ?? "FUNNEL";

  const out: RoiPriority[] = [];

  for (const lever of CONVERSION_LEVERS) {
    const current = num(values, lever.id);
    const target = targets[lever.id] ?? 0;
    if (current <= 0 || target <= 0) continue;
    const within = current >= target;
    const factor = target / current - 1; // >0 when below target
    const extraDeals = factor > 0 ? closed * factor : 0;
    const profitImpact = extraDeals * ltv;
    out.push({
      id: lever.id,
      metricName: lever.name,
      section: lever.section,
      format: formatFor(lever.id),
      current,
      target,
      withinBenchmark: within,
      profitImpact,
      leverType: "conversion",
      downstreamDeals: Math.round(extraDeals),
      fixAction: lever.fix,
    });
  }

  for (const lever of COST_LEVERS) {
    const current = num(values, lever.id);
    const target = targets[lever.id] ?? 0;
    if (current <= 0 || target <= 0) continue;
    const within = current <= target;
    const volume = num(values, lever.volumeId);
    const overspend = current - target; // >0 when above target (bad)
    const saved = overspend > 0 ? volume * overspend : 0;
    out.push({
      id: lever.id,
      metricName: lever.name,
      section: lever.section,
      format: formatFor(lever.id),
      current,
      target,
      withinBenchmark: within,
      profitImpact: saved,
      leverType: "cost",
      costSaved: Math.round(saved),
      fixAction: lever.fix,
    });
  }

  // Suppress the organic-only advertising levers that don't apply.
  const filtered =
    trafficSource === "organic"
      ? out.filter((p) => p.section !== "ADVERTISING")
      : out;

  // Rank by profit impact descending — only out-of-bucket metrics first,
  // then the in-benchmark ones so the user can see the full picture.
  return filtered.sort(
    (a, b) =>
      Number(a.withinBenchmark) - Number(b.withinBenchmark) ||
      b.profitImpact - a.profitImpact,
  );
};

// Default benchmark targets keyed by metric id (percent/currency as a number).
export const DEFAULT_LEVER_TARGETS: Record<number, number> = {
  4: 3, // CPC All $
  6: 5, // Cost per link click $
  9: 80, // LPV % min
  11: 20, // Optin % min
  12: 20, // Cost per lead $
  13: 20, // VSL watch % min (startup)
  15: 10, // VSL → calendar %
  17: 80, // Booking completion %
  18: 200, // Cost per booked call $
  20: 60, // Show rate %
  22: 20, // Close rate %
};

// Parse a benchmark-range string ("Min: 80% | Max: 90%+", "$30 - $60",
// "Target: 60%", "Needs to be at least 2") into a numeric target (the floor).
export const parseBenchmarkTarget = (
  text: string,
  format: MetricFormat,
): number | null => {
  if (!text) return null;
  const t = String(text).trim();
  // Prefer an explicit "Min:" or "Target:" value.
  const minMatch = t.match(/min[:\s]+\$?([0-9]+(?:\.[0-9]+)?)/i);
  const targetMatch = t.match(/target[:\s]+\$?([0-9]+(?:\.[0-9]+)?)/i);
  const atLeastMatch = t.match(/at least\s+\$?([0-9]+(?:\.[0-9]+)?)/i);
  const picked = minMatch?.[1] || targetMatch?.[1] || atLeastMatch?.[1] || null;

  let n: number;
  if (picked) {
    n = parseFloat(picked);
  } else {
    // First number in the string (the low end of a range).
    const m = t.match(/\$?\s*([0-9]+(?:\.[0-9]+)?)/);
    if (!m) return null;
    n = parseFloat(m[1]);
  }
  if (isNaN(n)) return null;
  // Percent strings are already whole numbers ("80%"), no scaling needed.
  return n;
};
