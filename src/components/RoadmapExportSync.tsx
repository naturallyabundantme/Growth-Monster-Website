import React, { useState } from "react";
import {
  Copy,
  FileText,
  FileSpreadsheet,
  Check,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import { GoalItem } from "./RoadmapGoalsStep";

interface ExportSyncProps {
  strategyNotes: string;
  systemsNotes: string;
  teamNotes: string;
  goals: GoalItem[];
  sheetSyncUrl: string;
  setSheetSyncUrl: (url: string) => void;
  persistState: (partial?: any) => void;
}

export const RoadmapExportSync: React.FC<ExportSyncProps> = ({
  strategyNotes,
  systemsNotes,
  teamNotes,
  goals,
  sheetSyncUrl,
  setSheetSyncUrl,
  persistState,
}) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showHowToSync, setShowHowToSync] = useState(false);

  const generateMarkdown = () => {
    return `# 90-Day Growth Roadmap Workspace

## Step 01: Diagnostic Review

### Pillar 01: Strategy
${strategyNotes.trim() || "_No notes provided._"}

### Pillar 02: Systems & Processes
${systemsNotes.trim() || "_No notes provided._"}

### Pillar 03: Team & Culture
${teamNotes.trim() || "_No notes provided._"}

---

## Step 02: The 3 Main 90-Day Goals

${goals
  .map(
    (g, idx) => `### Goal ${idx + 1}: ${g.statement || "Untitled Goal"}
- **Owner:** ${g.owner || "Unassigned"}
- **Due Date:** ${g.due || "Day 90"}

**Key Actions (The Inputs):**
${
  g.actions
    .filter((a) => a.trim())
    .map((a) => `- ${a}`)
    .join("\n") || "- None defined"
}

**KPIs To Track (Proof It's Working):**
${g.kpis.trim() || "None specified"}
`,
  )
  .join("\n---\n\n")}

---
*Generated via Growth Monster 90-Day Growth Roadmap (growthmonster.org)*
`;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateMarkdown());
    setCopied(true);
    toast.success("Markdown copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const element = document.createElement("a");
    const file = new Blob([generateMarkdown()], { type: "text/markdown" });
    element.href = URL.createObjectURL(file);
    element.download = "growth-monster-90-day-roadmap.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Downloaded roadmap.md");
  };

  const handleDownloadCsv = () => {
    const rows = [
      ["Section", "Pillar / Goal", "Field", "Content"],
      [
        "Diagnostic Review",
        "Strategy",
        "Notes",
        `"${strategyNotes.replace(/"/g, '""')}"`,
      ],
      [
        "Diagnostic Review",
        "Systems & Processes",
        "Notes",
        `"${systemsNotes.replace(/"/g, '""')}"`,
      ],
      [
        "Diagnostic Review",
        "Team & Culture",
        "Notes",
        `"${teamNotes.replace(/"/g, '""')}"`,
      ],
    ];

    goals.forEach((g, idx) => {
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Goal Statement",
        `"${(g.statement || "").replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Owner",
        `"${(g.owner || "").replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Due",
        `"${(g.due || "").replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "Actions",
        `"${g.actions
          .filter((a) => a.trim())
          .join("; ")
          .replace(/"/g, '""')}"`,
      ]);
      rows.push([
        "Goals",
        `Goal ${idx + 1}`,
        "KPIs",
        `"${(g.kpis || "").replace(/"/g, '""')}"`,
      ]);
    });

    const csvContent =
      "data:text/csv;charset=utf-8," + rows.map((e) => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "growth-monster-90-day-roadmap.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Downloaded roadmap.csv");
  };

  const handleSyncToSheets = async () => {
    if (!sheetSyncUrl.trim()) {
      toast.error("Please enter a valid Google Apps Script Web App URL first.");
      return;
    }
    setIsSyncing(true);
    try {
      const payload = {
        timestamp: new Date().toISOString(),
        strategyNotes,
        systemsNotes,
        teamNotes,
        goals,
      };
      await fetch(sheetSyncUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      toast.success("Sync payload dispatched to Google Sheets!");
    } catch {
      toast.error("Failed to connect to Apps Script webhook.");
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between">
        <div>
          <h4 className="text-base font-bold font-display text-foreground mb-1">
            Export your workspace
          </h4>
          <p className="text-xs text-muted-foreground mb-4">
            Save as Markdown for Google Docs, or CSV for Google Sheets.
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <button
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary border border-border text-xs font-semibold hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-primary" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              Copy Markdown
            </button>
            <button
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary border border-border text-xs font-semibold hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              .md File
            </button>
            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 border border-primary/30 text-primary text-xs font-bold hover:bg-primary/20 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              .csv for Sheets
            </button>
          </div>
        </div>

        <div className="space-y-1.5 text-[11px] text-muted-foreground pt-3 border-t border-border">
          <p>
            <strong className="text-foreground">Google Docs:</strong> download
            the .md file (or copy Markdown), open a new Google Doc →{" "}
            <em>File → Import → Upload</em>, or simply paste.
          </p>
          <p>
            <strong className="text-foreground">Google Sheets:</strong> download
            the .csv, open a new sheet → <em>File → Import → Upload</em> to land
            your review, goals, actions &amp; KPIs in rows.
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-base font-bold font-display text-foreground">
              Sync to Google Sheets
            </h4>
            <button
              onClick={handleSyncToSheets}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer disabled:opacity-50"
            >
              {isSyncing ? "Syncing..." : "Sync Now"}
            </button>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            One-click push of your full workspace into a live Google Sheet.
          </p>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold text-muted-foreground">
              Google Sheets Sync URL{" "}
              <span className="font-mono text-[10px]">
                (Apps Script Web App)
              </span>
            </label>
            <input
              type="url"
              placeholder="https://script.google.com/macros/s/.../exec"
              value={sheetSyncUrl}
              onChange={(e) => {
                setSheetSyncUrl(e.target.value);
                persistState({ sheetSyncUrl: e.target.value });
              }}
              className="w-full px-3 py-2 rounded-xl bg-secondary border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary font-mono"
            />
            <p className="text-[11px] text-muted-foreground">
              Add your sync URL to enable one-click sync — or use the .csv
              export above.
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-border mt-3">
          <button
            onClick={() => setShowHowToSync(!showHowToSync)}
            className="inline-flex items-center justify-between w-full text-xs font-semibold text-primary hover:underline cursor-pointer"
          >
            <span>How to connect your Google Sheet</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showHowToSync ? "rotate-180" : ""}`}
            />
          </button>
          {showHowToSync && (
            <div className="mt-2 text-[11px] text-muted-foreground space-y-1 bg-secondary/50 p-3 rounded-xl border border-border">
              <p>1. Open your master tracking Google Sheet</p>
              <p>
                2. Go to <em>Extensions → Apps Script</em>
              </p>
              <p>
                3. Create a <code>doPost(e)</code> handler that appends rows to
                your sheet
              </p>
              <p>
                4. Deploy as <em>Web App</em> with access set to "Anyone"
              </p>
              <p>
                5. Paste the deployment web app URL above and click Sync Now
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
