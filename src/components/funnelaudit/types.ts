export type FunnelStageStatus = "HEALTHY" | "WATCH" | "BOTTLENECK" | "CRITICAL";

export interface FunnelStage {
  id: string;
  stageName: string;
  volume: number;
  conversionRate: number; // % from previous stage (first stage = 100)
  targetRate: number; // benchmark target conversion %
  status: FunnelStageStatus;
  priority: number; // 1 = highest priority
  nextStep: string;
  notes: string;
}

export interface FunnelBenchmarks {
  targetLandingPageViewRate: number; // ad clicks -> landing page views
  targetOptInRate: number; // landing page views -> lead
  targetVslWatchRate: number; // leads -> VSL watchers
  targetCalendarViewRate: number; // VSL watchers -> calendar page views
  targetBookingCompletionRate: number; // calendar page views -> booked
  targetShowRate: number; // booked -> showed
  targetCloseRate: number; // showed -> closed
}

export const DEFAULT_BENCHMARKS: FunnelBenchmarks = {
  targetLandingPageViewRate: 85,
  targetOptInRate: 25,
  targetVslWatchRate: 60,
  targetCalendarViewRate: 40,
  targetBookingCompletionRate: 80,
  targetShowRate: 75,
  targetCloseRate: 30,
};

const STAGE_KEYS = [
  "Ad Clicks",
  "Landing Page Views",
  "Leads / Opt-ins",
  "VSL Watchers",
  "Calendar Page Views",
  "Booked Calls",
  "Showed Calls",
  "Closed Deals",
] as const;

export const NEXT_STEP_LIBRARY: Record<
  string,
  Record<FunnelStageStatus, string>
> = {
  "Ad Clicks": {
    HEALTHY:
      "Maintain click volume. Test 1 new ad angle per month to expand reach.",
    WATCH: "Monitor CTR. Refresh 1 underperforming creative this week.",
    BOTTLENECK:
      "Scale traffic: add 2 new ad angles, increase daily budget 20%, expand audiences.",
    CRITICAL:
      "Stop the bleed: pause losing ads, rebuild targeting, relaunch with fresh creatives.",
  },
  "Landing Page Views": {
    HEALTHY: "Maintain page load speed. Keep Landing Page View % above 80%.",
    WATCH:
      "Check mobile load speed — 1-2s slower than desktop is quietly costing you views.",
    BOTTLENECK:
      "Fix page load speed, fix broken redirect links, confirm the tracking pixel fires on every page load.",
    CRITICAL:
      "Critical drop-off: clicks aren't reaching your page. Fix load speed, broken redirect, or tracking issue immediately — this is wasted ad spend.",
  },
  "Leads / Opt-ins": {
    HEALTHY: "Maintain opt-in page. A/B test a new headline quarterly.",
    WATCH: "Test a new lead magnet or bonus to lift opt-in rate.",
    BOTTLENECK:
      "Rewrite landing page headline + CTA, add social proof, reduce form fields.",
    CRITICAL:
      "Rebuild opt-in page: new hook, stronger offer, single CTA, mobile-first.",
  },
  "VSL Watchers": {
    HEALTHY:
      "Maintain video quality. Test a new hook in the first 5 seconds quarterly.",
    WATCH: "Shorten the intro. Move the hook to the first 3 seconds.",
    BOTTLENECK:
      "Rewrite VSL hook (first 15 seconds), tighten pacing, add pattern interrupts every 2-3 minutes.",
    CRITICAL:
      "Rebuild VSL: new script, stronger hook, clearer promise, add B-roll and testimonials. This is where most leads drop off.",
  },
  "Calendar Page Views": {
    HEALTHY:
      "Maintain CTA placement. Keep the booking prompt visible after the VSL.",
    WATCH: "Test a mid-VSL calendar CTA overlay.",
    BOTTLENECK:
      "Add a clear 'Book Your Call' CTA immediately after the VSL, reduce friction to the calendar page.",
    CRITICAL:
      "Fix CTA visibility: add a persistent booking button during the VSL, test an exit-intent calendar prompt.",
  },
  "Booked Calls": {
    HEALTHY: "Maintain booking flow. Keep calendar friction low.",
    WATCH: "Test an earlier booking prompt (mid-page CTA).",
    BOTTLENECK:
      "Add calendar on thank-you page, reduce booking friction, add instant SMS confirmation.",
    CRITICAL:
      "Rebuild booking flow: embed calendar directly, 1-click booking, remove every extra step.",
  },
  "Showed Calls": {
    HEALTHY: "Maintain reminder sequence. Review no-shows monthly.",
    WATCH: "Add a 2-hour SMS reminder if missing one.",
    BOTTLENECK:
      "Add confirmation email + SMS sequence, send calendar invite, add reminder calls.",
    CRITICAL:
      "Full no-show defence: 3-touch reminder sequence (email + SMS + call), reschedule link.",
  },
  "Closed Deals": {
    HEALTHY: "Maintain close rate. Record & review 1 call/week.",
    WATCH: "Sharpen 1 objection handler. Role-play weekly.",
    BOTTLENECK:
      "Sharpen sales script, add objection-handling framework, record & review calls.",
    CRITICAL:
      "Rebuild close process: new script, daily call review, coach live calls, tighten offer.",
  },
};

export const getStageNextStep = (
  stageName: string,
  status: FunnelStageStatus,
): string => {
  const lib = NEXT_STEP_LIBRARY[stageName];
  if (lib) return lib[status];
  return `Address the ${status.toLowerCase()} gap at this stage.`;
};

export const recommendStageStatus = (
  conversionRate: number,
  targetRate: number,
): FunnelStageStatus => {
  if (conversionRate >= targetRate) return "HEALTHY";
  if (conversionRate >= targetRate * 0.75) return "WATCH";
  if (conversionRate >= targetRate * 0.5) return "BOTTLENECK";
  return "CRITICAL";
};

// Compute conversion rate for a stage given the previous stage volume.
export const computeConversionRate = (
  currentVolume: number,
  prevVolume: number,
): number => {
  if (!prevVolume || prevVolume <= 0) return 0;
  return (currentVolume / prevVolume) * 100;
};

// Rank stages by leak score (people lost below target) — higher leak = higher priority.
export const computePriorities = (stages: FunnelStage[]): FunnelStage[] => {
  const scored = stages.map((s, i) => {
    const prevVolume = i === 0 ? s.volume : stages[i - 1].volume;
    const leak = Math.max(0, s.targetRate - s.conversionRate) * prevVolume;
    return { stage: s, leak, index: i };
  });
  // Sort by leak descending; tie-break by upstream stage (earlier = higher priority)
  scored.sort((a, b) => b.leak - a.leak || a.index - b.index);
  const ranked = scored.map((entry, rank) => ({
    ...entry.stage,
    priority: rank + 1,
  }));
  // Restore original order
  return ranked.sort((a, b) => {
    const ai = stages.findIndex((s) => s.id === a.id);
    const bi = stages.findIndex((s) => s.id === b.id);
    return ai - bi;
  });
};

export const buildInitialStages = (
  benchmarks: FunnelBenchmarks,
): FunnelStage[] => {
  // Ad Clicks -> LPV -> Leads -> VSL Watchers -> Calendar Views -> Booked -> Showed -> Closed
  const volumes = [4200, 4000, 920, 552, 220, 176, 132, 40];
  const targets = [
    100,
    benchmarks.targetLandingPageViewRate,
    benchmarks.targetOptInRate,
    benchmarks.targetVslWatchRate,
    benchmarks.targetCalendarViewRate,
    benchmarks.targetBookingCompletionRate,
    benchmarks.targetShowRate,
    benchmarks.targetCloseRate,
  ];
  const stamp = Date.now();
  return STAGE_KEYS.map((key, i) => {
    const prevVolume = i === 0 ? volumes[i] : volumes[i - 1];
    const conv = computeConversionRate(volumes[i], prevVolume);
    const status = recommendStageStatus(conv, targets[i]);
    return {
      id: `stage-${stamp}-${i}`,
      stageName: key,
      volume: volumes[i],
      conversionRate: Math.round(conv * 10) / 10,
      targetRate: targets[i],
      status,
      priority: 0,
      nextStep: getStageNextStep(key, status),
      notes: "",
    } as FunnelStage;
  });
};

// --- Full VSL Funnel Tracking Metrics (26 metrics across 4 sections) ---

export type MetricSection =
  "ADVERTISING" | "ORGANIC" | "FUNNEL" | "SALES" | "PROFITABILITY";
export type MetricFormat = "currency" | "percent" | "number";

export type TrafficSource = "ads" | "organic" | "both";

export const TRAFFIC_SOURCE_LABEL: Record<TrafficSource, string> = {
  ads: "Paid Ads",
  organic: "Organic Social",
  both: "Ads + Organic",
};

export interface FunnelMetricDef {
  id: number;
  section: MetricSection;
  name: string;
  targetRange: string;
  format: MetricFormat;
  computed: boolean;
  formula?: string;
}

export const METRIC_DEFS: FunnelMetricDef[] = [
  {
    id: 1,
    section: "ADVERTISING",
    name: "Ad Spend",
    targetRange: "Pull Real data",
    format: "currency",
    computed: false,
  },
  {
    id: 2,
    section: "ADVERTISING",
    name: "CPM",
    targetRange: "$30 - $60",
    format: "currency",
    computed: false,
  },
  {
    id: 3,
    section: "ADVERTISING",
    name: "CTR (All)",
    targetRange: "3% - 4%",
    format: "percent",
    computed: false,
  },
  {
    id: 4,
    section: "ADVERTISING",
    name: 'Cost per CTR ("CPC All")',
    targetRange: "$1.50 - $3.00",
    format: "currency",
    computed: false,
  },
  {
    id: 5,
    section: "ADVERTISING",
    name: "Outbound CTR (Link Clicks)",
    targetRange: "1% - 1.5%",
    format: "percent",
    computed: false,
  },
  {
    id: 6,
    section: "ADVERTISING",
    name: "Cost per Outbound or Link Click",
    targetRange: "Cold: $3 - $5; Retargeting: $20 - $40",
    format: "currency",
    computed: false,
  },
  {
    id: 7,
    section: "ADVERTISING",
    name: "Nº of Clicks",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 8,
    section: "ADVERTISING",
    name: "Nº of Landing Page Views",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 9,
    section: "ADVERTISING",
    name: "Landing Page View %",
    targetRange: "Min: 80% | Max: 90%+",
    format: "percent",
    computed: true,
    formula: "Landing Page Views ÷ Clicks",
  },
  {
    id: 10,
    section: "FUNNEL",
    name: "Nº of Leads",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 11,
    section: "FUNNEL",
    name: "Optin Rate",
    targetRange: "Min: 20% | Target: 40% | Amazing: 60%",
    format: "percent",
    computed: true,
    formula: "Leads ÷ Landing Page Views",
  },
  {
    id: 12,
    section: "FUNNEL",
    name: "Cost per Lead",
    targetRange: "$5 - $20 max",
    format: "currency",
    computed: false,
  },
  {
    id: 13,
    section: "FUNNEL",
    name: "VSL Watch Rate",
    targetRange: "Min: 20% (startup) | Target: 60%",
    format: "percent",
    computed: false,
  },
  {
    id: 14,
    section: "FUNNEL",
    name: "Nº of Calendar Page Views",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 15,
    section: "FUNNEL",
    name: "VSL Page → Calendar Page Conversion Rate",
    targetRange: "Target: 10%",
    format: "percent",
    computed: true,
    formula: "Calendar Views ÷ Leads",
  },
  {
    id: 16,
    section: "FUNNEL",
    name: "Nº of Bookings",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 17,
    section: "FUNNEL",
    name: "Booking Page Completion Rate",
    targetRange: "Target: 80%",
    format: "percent",
    computed: true,
    formula: "Bookings ÷ Calendar Views",
  },
  {
    id: 18,
    section: "FUNNEL",
    name: "Cost per Booked Call",
    targetRange: "$150 - $200",
    format: "currency",
    computed: false,
  },
  {
    id: 19,
    section: "SALES",
    name: "Nº of People who Showed-Up",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 20,
    section: "SALES",
    name: "Show-Up Rate",
    targetRange: "60%",
    format: "percent",
    computed: true,
    formula: "Showed-Up ÷ Bookings",
  },
  {
    id: 21,
    section: "SALES",
    name: "Nº of Deals Closed",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 22,
    section: "SALES",
    name: "Close Rate (of people who showed-up)",
    targetRange: "20% - 25%",
    format: "percent",
    computed: true,
    formula: "Deals Closed ÷ Showed-Up",
  },
  {
    id: 23,
    section: "PROFITABILITY",
    name: "Estimated Lifetime Value of Sales",
    targetRange: "Add your revenue number",
    format: "currency",
    computed: false,
  },
  {
    id: 24,
    section: "PROFITABILITY",
    name: "Return on Ad Spend (ROAS)",
    targetRange: "Needs to be at least 2",
    format: "number",
    computed: true,
    formula: "LTV ÷ Ad Spend",
  },
  {
    id: 25,
    section: "PROFITABILITY",
    name: "Marketing Expenses (weekly)",
    targetRange: "e.g. $4000/mo = $1000/wk",
    format: "currency",
    computed: false,
  },
  {
    id: 26,
    section: "PROFITABILITY",
    name: "Return on Marketing Investment (ROMI)",
    targetRange: "—",
    format: "percent",
    computed: true,
    formula: "LTV ÷ (Ad Spend + Marketing Expenses)",
  },
];

// --- Organic Social top-of-funnel metrics (swaps in for the paid Advertising
// section when the user selects Organic Social / Ads + Organic). IDs 40-50
// keep them clear of the paid metrics (1-9) and downstream funnel (10-26). ---
export const ORGANIC_METRIC_DEFS: FunnelMetricDef[] = [
  {
    id: 40,
    section: "ORGANIC",
    name: "Posts Published",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 41,
    section: "ORGANIC",
    name: "Organic Impressions",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 42,
    section: "ORGANIC",
    name: "Organic Reach",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 43,
    section: "ORGANIC",
    name: "Engagement Rate",
    targetRange: "Min: 3% | Target: 6%+",
    format: "percent",
    computed: false,
  },
  {
    id: 44,
    section: "ORGANIC",
    name: "Profile Visits",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 45,
    section: "ORGANIC",
    name: "Organic Link Clicks",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 46,
    section: "ORGANIC",
    name: "Organic Landing Page Views",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 47,
    section: "ORGANIC",
    name: "Organic LPV %",
    targetRange: "Min: 80% | Max: 90%+",
    format: "percent",
    computed: true,
    formula: "Organic LPV ÷ Organic Link Clicks",
  },
  {
    id: 48,
    section: "ORGANIC",
    name: "Saves",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 49,
    section: "ORGANIC",
    name: "Shares",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
  {
    id: 50,
    section: "ORGANIC",
    name: "Follower Growth",
    targetRange: "Pull Real data",
    format: "number",
    computed: false,
  },
];

export const DEFAULT_METRIC_VALUES: Record<number, string> = {
  1: "500",
  2: "45",
  3: "3.50",
  4: "3.20",
  5: "0.90",
  6: "3.00",
  7: "167",
  8: "160",
  9: "",
  10: "24",
  11: "",
  12: "75",
  13: "50",
  14: "10",
  15: "",
  16: "9",
  17: "",
  18: "56",
  19: "2",
  20: "",
  21: "1",
  22: "",
  23: "20000",
  24: "",
  25: "1000",
  26: "",
};

// Derived metrics are traffic-source aware: the LPV that bridges into the
// downstream Optin Rate is the paid LPV (#8) in ads mode, the organic LPV
// (#46) in organic mode, and their sum in combined mode.
export const computeDerivedMetrics = (
  values: Record<number, string>,
  trafficSource: TrafficSource = "ads",
): Record<number, string> => {
  const num = (id: number) => parseFloat(values[id] || "") || 0;
  const out = { ...values };
  const pct = (v: number) =>
    v > 0 ? (Math.round(v * 100) / 100).toString() : "";
  const round = (v: number) =>
    v > 0 ? (Math.round(v * 100) / 100).toString() : "";

  const adClicks = num(7);
  const adLpv = num(8);
  const orgClicks = num(45);
  const orgLpv = num(46);

  const lpv =
    trafficSource === "organic"
      ? orgLpv
      : trafficSource === "both"
        ? adLpv + orgLpv
        : adLpv;

  // Top-of-funnel conversion % per channel (shown where that channel is visible)
  out[9] = adClicks > 0 ? pct((adLpv / adClicks) * 100) : ""; // Paid LPV %
  out[47] = orgClicks > 0 ? pct((orgLpv / orgClicks) * 100) : ""; // Organic LPV %

  // Downstream funnel — uses the effective LPV for this traffic mix
  out[11] = lpv > 0 ? pct((num(10) / lpv) * 100) : ""; // Optin Rate
  out[15] = num(10) > 0 ? pct((num(14) / num(10)) * 100) : ""; // VSL → Calendar
  out[17] = num(14) > 0 ? pct((num(16) / num(14)) * 100) : ""; // Booking completion
  out[20] = num(16) > 0 ? pct((num(19) / num(16)) * 100) : ""; // Show rate
  out[22] = num(19) > 0 ? pct((num(21) / num(19)) * 100) : ""; // Close rate
  // Profitability (ad spend is 0 in organic-only mode → ROAS stays blank)
  out[24] = num(1) > 0 ? round(num(23) / num(1)) : ""; // ROAS
  out[26] =
    num(1) + num(25) > 0 ? pct((num(23) / (num(1) + num(25))) * 100) : ""; // ROMI
  return out;
};
