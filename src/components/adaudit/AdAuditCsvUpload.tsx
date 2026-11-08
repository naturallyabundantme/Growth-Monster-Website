import React, { useRef, useState } from "react";
import {
  UploadCloud,
  Download,
  FileSpreadsheet,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { parseCampaignCsv, downloadCsvTemplate } from "./csvImport";
import type { AdSetAuditItem, KpiBenchmarks } from "./types";

interface AdAuditCsvUploadProps {
  onImport: (items: AdSetAuditItem[]) => void;
  kpis: KpiBenchmarks;
}

export const AdAuditCsvUpload: React.FC<AdAuditCsvUploadProps> = ({
  onImport,
  kpis,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [lastFile, setLastFile] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    const isCsv =
      file.name.toLowerCase().endsWith(".csv") || file.type === "text/csv";
    if (!isCsv) {
      toast.error("Please upload a .csv file from your Ads Manager export.");
      return;
    }
    try {
      const text = await file.text();
      const items = parseCampaignCsv(text, kpis);
      if (items.length === 0) {
        toast.error(
          "No ad rows found. Check that your column headers match the template.",
        );
        return;
      }
      setLastFile(file.name);
      onImport(items);
    } catch {
      toast.error(
        "Couldn't read that CSV. Try the downloadable template format.",
      );
    }
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  return (
    <div className="rounded-2xl border border-dashed border-primary/30 bg-card/60 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <UploadCloud className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-foreground font-display">
              Upload your campaign performance CSV
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 max-w-md leading-relaxed">
              Drop your Meta / call tracking export and we'll auto-classify
              every ad set into{" "}
              <span className="text-emerald-400 font-bold">KEEP</span>,{" "}
              <span className="text-amber-400 font-bold">MONITOR</span>, or{" "}
              <span className="text-rose-400 font-bold">KILL</span> using your
              target KPIs above. You can still edit any decision after.
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={downloadCsvTemplate}
          className="gap-1.5 text-xs font-bold shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          CSV Template
        </Button>
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`mt-4 rounded-xl border-2 border-dashed transition-colors cursor-pointer text-center py-6 px-4 ${
          dragOver
            ? "border-primary bg-primary/10"
            : "border-border hover:border-primary/50 hover:bg-muted/20"
        }`}
      >
        {lastFile ? (
          <div className="flex flex-col items-center gap-1.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-bold text-foreground">
              {lastFile}
            </span>
            <span className="text-[11px] text-muted-foreground">
              Click to upload another
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1.5">
            <FileSpreadsheet className="w-5 h-5 text-muted-foreground/60" />
            <span className="text-xs font-semibold text-foreground">
              Drag &amp; drop your CSV here, or click to browse
            </span>
            <span className="text-[11px] text-muted-foreground">
              Looks for: Ad Set, Campaign, Spend, CPC, CPL, ROAS, Calls, Leads
            </span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
};
