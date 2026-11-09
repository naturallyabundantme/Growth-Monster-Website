import {
  FunnelStage,
  FunnelBenchmarks,
  FunnelStageStatus,
  recommendStageStatus,
  computeConversionRate,
  computePriorities,
  getStageNextStep,
} from "./types";

// --- CSV parsing helpers ---

const detectDelimiter = (text: string): string => {
  const firstLine = text.split(/\r?\n/, 1)[0] || "";
  const semis = (firstLine.match(/;/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  return semis > commas ? ";" : ",";
};

const parseCsvRows = (text: string, delim: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
};

const normalizeHeader = (h: string): string =>
  h
    .replace(/^\uFEFF/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const parseNum = (raw: string | undefined): number => {
  if (!raw) return 0;
  const cleaned = raw.replace(/[^0-9.\-]/g, "");
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
};

// Map common header variants to our stage keys
const STAGE_MATCHERS: { key: string; regex: RegExp }[] = [
  {
    key: "Traffic / Visitors",
    regex: /visitor|traffic|session|click|impression|reach|landing page view/,
  },
  {
    key: "Leads / Opt-ins",
    regex: /lead|opt.?in|signup|form submit|conversion/,
  },
  {
    key: "Booked Calls",
    regex: /booked|booking|appointment|schedule|calendar/,
  },
  {
    key: "Showed Calls",
    regex: /showed|show|attended|completed call|connected/,
  },
  { key: "Closed Deals", regex: /closed|close|deal|sale|won|customer|client/ },
];

const matchStageKey = (h: string): string | null => {
  for (const m of STAGE_MATCHERS) {
    if (m.regex.test(h)) return m.key;
  }
  return null;
};

// --- main import: parse a funnel export CSV into classified stages ---

export const parseFunnelCsv = (
  csvText: string,
  benchmarks: FunnelBenchmarks,
): FunnelStage[] => {
  const delim = detectDelimiter(csvText);
  const rows = parseCsvRows(csvText, delim);
  if (rows.length < 2) return [];

  const headerCells = rows[0].map(normalizeHeader);
  const dataRows = rows
    .slice(1)
    .filter((r) => Array.isArray(r) && r.some((c) => (c || "").trim() !== ""));
  if (dataRows.length === 0) return [];

  // Detect a "stage" column and a "volume" column
  let stageCol = -1;
  let volumeCol = -1;
  headerCells.forEach((h, i) => {
    if (stageCol === -1 && /stage|step|funnel|phase|metric/.test(h))
      stageCol = i;
    if (
      volumeCol === -1 &&
      /volume|count|number|total|value|users|events/.test(h)
    )
      volumeCol = i;
  });

  const targets: Record<string, number> = {
    "Traffic / Visitors": 100,
    "Leads / Opt-ins": benchmarks.targetOptInRate,
    "Booked Calls": benchmarks.targetBookingRate,
    "Showed Calls": benchmarks.targetShowRate,
    "Closed Deals": benchmarks.targetCloseRate,
  };

  const stamp = Date.now();
  const collected: { key: string; volume: number }[] = [];

  if (stageCol >= 0 && volumeCol >= 0) {
    // Row-based: each row is a stage with a volume
    for (const row of dataRows) {
      const stageLabel = (row[stageCol] || "").trim();
      const matched = matchStageKey(normalizeHeader(stageLabel)) || stageLabel;
      const vol = parseNum(row[volumeCol]);
      if (vol > 0) collected.push({ key: matched, volume: vol });
    }
  } else {
    // Column-based: each column header is a stage, single data row has volumes
    headerCells.forEach((h, i) => {
      const matched = matchStageKey(h);
      if (matched) {
        const vol = parseNum(dataRows[0]?.[i]);
        collected.push({ key: matched, volume: vol });
      }
    });
  }

  if (collected.length === 0) return [];

  // Deduplicate by key, keeping the standard order
  const order = [
    "Traffic / Visitors",
    "Leads / Opt-ins",
    "Booked Calls",
    "Showed Calls",
    "Closed Deals",
  ];
  const byKey = new Map<string, number>();
  for (const c of collected) {
    byKey.set(c.key, (byKey.get(c.key) || 0) + c.volume);
  }

  const stages: FunnelStage[] = order
    .filter((k) => byKey.has(k))
    .map((key, i) => {
      const volume = byKey.get(key)!;
      const prevVolume = i === 0 ? volume : byKey.get(order[i - 1]) || volume;
      const conv = computeConversionRate(volume, prevVolume);
      const target = targets[key] || 0;
      const status = recommendStageStatus(conv, target);
      return {
        id: `csv-${stamp}-${i}`,
        stageName: key,
        volume,
        conversionRate: Math.round(conv * 10) / 10,
        targetRate: target,
        status,
        priority: 0,
        nextStep: getStageNextStep(key, status),
        notes: "Imported from CSV — auto-classified by your target benchmarks.",
      } as FunnelStage;
    });

  return computePriorities(stages);
};

// Recompute conversion rates + status + priorities after an edit
export const recomputeStages = (stages: FunnelStage[]): FunnelStage[] => {
  const updated = stages.map((s, i) => {
    const prevVolume = i === 0 ? s.volume : stages[i - 1].volume;
    const conv = computeConversionRate(s.volume, prevVolume);
    const status = recommendStageStatus(conv, s.targetRate);
    return {
      ...s,
      conversionRate: Math.round(conv * 10) / 10,
      status,
      nextStep: getStageNextStep(s.stageName, status),
    } as FunnelStage;
  });
  return computePriorities(updated);
};

// --- shared CSV structure: template + export ---

const csvCell = (v: string | number): string => {
  const s = String(v);
  if (s !== "" && /^[0-9.\-]+$/.test(s)) return s;
  return `"${s.replace(/"/g, '""')}"`;
};

export const FUNNEL_CSV_HEADERS: string[] = [
  "Funnel Stage",
  "Volume",
  "Conversion Rate (%)",
  "Target Rate (%)",
  "Status",
  "Priority",
  "Next Step",
  "Notes",
];

export const stageToCsvRow = (s: FunnelStage): (string | number)[] => [
  s.stageName,
  s.volume,
  s.conversionRate,
  s.targetRate,
  s.status,
  s.priority,
  s.nextStep,
  s.notes,
];

export const buildFunnelCsv = (stages: FunnelStage[]): string =>
  [FUNNEL_CSV_HEADERS, ...stages.map(stageToCsvRow)]
    .map((r) => r.map(csvCell).join(","))
    .join("\n");

// --- downloadable funnel export template ---

const FUNNEL_TEMPLATE_ROWS: (string | number)[][] = [
  [
    "Traffic / Visitors",
    4000,
    100,
    100,
    "HEALTHY",
    5,
    "Maintain volume. Test 1 new ad angle per month to expand reach.",
    "",
  ],
  [
    "Leads / Opt-ins",
    920,
    23,
    25,
    "WATCH",
    4,
    "Test a new lead magnet or bonus to lift opt-in rate.",
    "",
  ],
  [
    "Booked Calls",
    260,
    28.3,
    30,
    "WATCH",
    3,
    "Test an earlier booking prompt (mid-page CTA).",
    "",
  ],
  [
    "Showed Calls",
    188,
    72.3,
    75,
    "WATCH",
    2,
    "Add a 2-hour SMS reminder if missing one.",
    "",
  ],
  [
    "Closed Deals",
    52,
    27.7,
    30,
    "WATCH",
    1,
    "Sharpen 1 objection handler. Role-play weekly.",
    "",
  ],
];

export const downloadFunnelTemplate = () => {
  const csv = [
    FUNNEL_CSV_HEADERS.map(csvCell).join(","),
    ...FUNNEL_TEMPLATE_ROWS.map((r) => r.map(csvCell).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "funnel-performance-export-template.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
