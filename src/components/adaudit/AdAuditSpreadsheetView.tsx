import React from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export const AdAuditSpreadsheetView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl border border-border bg-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-lg font-bold font-display text-foreground">
              Original Traffic Light Indicator Spreadsheet System
            </h3>
            <p className="text-xs text-muted-foreground">
              Master multi-account ad performance spreadsheet color-coded with
              green (KEEP), yellow (MONITOR), and red (KILL).
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            asChild
            className="gap-1.5 text-xs font-bold"
          >
            <a
              href="https://vibe.filesafe.space/1778784211345089200/attachments/cc56e5f7-6857-473c-943a-827f926cb290.jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
              View Full Size
            </a>
          </Button>
        </div>

        <div className="rounded-2xl border border-border overflow-hidden bg-background">
          <img
            src="https://vibe.filesafe.space/1778784211345089200/attachments/cc56e5f7-6857-473c-943a-827f926cb290.jpg"
            alt="Ad Traffic Light Indicators Spreadsheet Master View"
            className="w-full h-auto object-contain max-h-[600px] mx-auto"
          />
        </div>
      </div>

      {/* SOP Reference Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
          <div className="text-xs font-bold text-primary">
            SOP Document - Page 1
          </div>
          <div className="rounded-xl border border-border overflow-hidden bg-background">
            <img
              src="https://vibe.filesafe.space/1778784211345089200/attachments/45fc47dc-de4c-456d-93d8-cad44c41750d.jpg"
              alt="SOP Document Page 1"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
          <div className="text-xs font-bold text-primary">
            SOP Document - Page 2
          </div>
          <div className="rounded-xl border border-border overflow-hidden bg-background">
            <img
              src="https://vibe.filesafe.space/1778784211345089200/attachments/300401ea-8e61-497a-a4b8-6a5c186aeec6.jpg"
              alt="SOP Document Page 2"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
          <div className="text-xs font-bold text-primary">
            SOP Document - Page 3
          </div>
          <div className="rounded-xl border border-border overflow-hidden bg-background">
            <img
              src="https://vibe.filesafe.space/1778784211345089200/attachments/1baf0087-76a5-4c34-aa21-4043937d5297.jpg"
              alt="SOP Document Page 3"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
