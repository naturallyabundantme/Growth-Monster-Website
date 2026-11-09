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
  targetOptInRate: number; // visit -> lead
  targetBookingRate: number; // lead -> booked
  targetShowRate: number; // booked -> showed
  targetCloseRate: number; // showed -> closed
}

export const DEFAULT_BENCHMARKS: FunnelBenchmarks = {
  targetOptInRate: 25,
  targetBookingRate: 30,
  targetShowRate: 75,
  targetCloseRate: 30,
};

const STAGE_KEYS = [
  "Traffic / Visitors",
  "Leads / Opt-ins",
  "Booked Calls",
  "Showed Calls",
  "Closed Deals",
] as const;

export const NEXT_STEP_LIBRARY: Record<
  string,
  Record<FunnelStageStatus, string>
> = {
  "Traffic / Visitors": {
    HEALTHY: "Maintain volume. Test 1 new ad angle per month to expand reach.",
    WATCH: "Monitor CTR. Refresh 1 underperforming creative this week.",
    BOTTLENECK:
      "Scale traffic: add 2 new ad angles, increase daily budget 20%, expand audiences.",
    CRITICAL:
      "Stop the bleed: pause losing ads, rebuild targeting, relaunch with fresh creatives.",
  },
  "Leads / Opt-ins": {
    HEALTHY: "Maintain opt-in page. A/B test a new headline quarterly.",
    WATCH: "Test a new lead magnet or bonus to lift opt-in rate.",
    BOTTLENECK:
      "Rewrite landing page headline + CTA, add social proof, reduce form fields.",
    CRITICAL:
      "Rebuild opt-in page: new hook, stronger offer, single CTA, mobile-first.",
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
  const volumes = [4000, 920, 260, 188, 52];
  const targets = [
    100,
    benchmarks.targetOptInRate,
    benchmarks.targetBookingRate,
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
