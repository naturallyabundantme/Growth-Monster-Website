import React from "react";
import { TrafficCone, Layers, Calendar } from "lucide-react";

export const AdAuditSopDoc: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="p-8 rounded-3xl border border-border bg-card shadow-lg space-y-6">
        <div>
          <span className="text-xs font-bold font-mono text-primary uppercase tracking-wider">
            Standard Operating Procedure
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-foreground mt-1">
            Ad Traffic Light Indicators: Training Document and SOP
          </h2>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            The Ad Traffic Light Indicators system is a powerful framework for
            making data-driven decisions about your advertising campaigns. It
            provides a centralized view of key performance metrics, allowing you
            to quickly identify what's working, what's not, and where to
            allocate budget effectively.
          </p>
        </div>

        {/* 1. The Core Framework */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <TrafficCone className="w-4 h-4 text-primary" />
            1. The "Traffic Light" System: Create, Keep, or Kill
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            This system is designed to help media buyers and founders make
            quick, consistent decisions without second-guessing.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {/* KEEP */}
            <div className="p-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/5 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-extrabold text-xs">
                🟢 KEEP
              </div>
              <div className="text-xs font-bold text-foreground">Criteria:</div>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-4">
                <li>Cost per Call and Cost per Lead are within target KPIs.</li>
                <li>ROAS is strong and profitable.</li>
                <li>Generating consistent lead and call volume.</li>
              </ul>
              <div className="text-xs font-bold text-foreground pt-1">
                Action:
              </div>
              <p className="text-xs text-muted-foreground">
                Maintain current budget. Consider scaling by 15-20% if
                performance is exceptionally strong.
              </p>
            </div>

            {/* MONITOR */}
            <div className="p-4 rounded-2xl border border-amber-500/40 bg-amber-500/5 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-extrabold text-xs">
                🟡 MONITOR
              </div>
              <div className="text-xs font-bold text-foreground">Criteria:</div>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-4">
                <li>
                  One metric is good while another is poor (e.g. low CPL but
                  high CPC).
                </li>
                <li>Performance has recently dipped.</li>
                <li>Recent budget or creative change needs observation.</li>
              </ul>
              <div className="text-xs font-bold text-foreground pt-1">
                Action:
              </div>
              <p className="text-xs text-muted-foreground">
                Check daily. Be prepared to KEEP or KILL within 24-48 hours.
                Detail watch criteria in Notes.
              </p>
            </div>

            {/* KILL */}
            <div className="p-4 rounded-2xl border border-rose-500/40 bg-rose-500/5 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-extrabold text-xs">
                🔴 KILL
              </div>
              <div className="text-xs font-bold text-foreground">Criteria:</div>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-4">
                <li>CPC and CPL are consistently well above KPI targets.</li>
                <li>
                  Spending budget without booked calls or sales over 3 days.
                </li>
                <li>ROAS is negative or very low.</li>
              </ul>
              <div className="text-xs font-bold text-foreground pt-1">
                Action:
              </div>
              <p className="text-xs text-muted-foreground">
                Turn off the ad set immediately to prevent further wasted spend.
                Document reason in Notes and analyze if it was creative or copy.
              </p>
            </div>
          </div>

          {/* CREATE & UPDATE */}
          <div className="p-4 rounded-2xl border border-border bg-secondary/30 mt-3 space-y-2">
            <div className="text-xs font-bold text-foreground">
              Action Items: CREATE and UPDATE
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
              <div>
                <strong className="text-cyan-400">CREATE:</strong> Used when you
                have an idea for a new ad set based on the success of a KEEP ad
                set (e.g. "Duplicate winning production hook into CBO").
              </div>
              <div>
                <strong className="text-purple-400">UPDATE:</strong> For
                modifying an existing ad set, such as updating creative, copy,
                or targeting when audience fatigue sets in.
              </div>
            </div>
          </div>
        </div>

        {/* 2. Spreadsheet Structure */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" />
            2. Structure of the Spreadsheet
          </h3>
          <ul className="text-xs sm:text-sm text-muted-foreground space-y-2 list-disc pl-5 leading-relaxed">
            <li>
              <strong className="text-foreground">
                Account &amp; Campaign Hierarchy:
              </strong>{" "}
              At the top, find Account, Campaign, and Ad Set names.
            </li>
            <li>
              <strong className="text-foreground">Summary Metrics:</strong>{" "}
              Snapshot across Yesterday, 3-day, 7-day, and 30-day windows for
              Call Cost, Lead Cost, and ROAS.
            </li>
            <li>
              <strong className="text-foreground">
                Tracking &amp; Platform Data:
              </strong>{" "}
              Compares tracking software (Hyros - source of truth) vs. Facebook
              Ads Manager.
            </li>
            <li>
              <strong className="text-foreground">Budget &amp; Spend:</strong>{" "}
              Daily ad spend, current budget, and recent changes.
            </li>
            <li>
              <strong className="text-foreground">
                Key Performance Indicators (KPIs):
              </strong>{" "}
              Target cost per call and cost per lead benchmarks.
            </li>
            <li>
              <strong className="text-foreground">
                Decision &amp; Action Section:
              </strong>{" "}
              Create, Keep, or Kill decisions plus detailed context notes.
            </li>
          </ul>
        </div>

        {/* 3. Daily / Weekly Workflow */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            3. Daily / Weekly Workflow (SOP)
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            <strong>Frequency:</strong> Completed daily for MONITOR ad sets and
            at least every 2-3 days for KEEP ad sets.
          </p>

          <div className="space-y-3 pt-2 text-xs sm:text-sm text-muted-foreground">
            <div className="p-3.5 rounded-xl border border-border bg-background">
              <div className="font-bold text-foreground mb-1">
                Step 1: Data Entry (The What)
              </div>
              <div>
                Update spreadsheet with latest data for Yesterday, 3-day, and
                7-day performance from Ads Manager and Hyros.
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-background">
              <div className="font-bold text-foreground mb-1">
                Step 2: Analysis (The Why)
              </div>
              <div>
                Review each active ad set. Compare CPC and CPL against target
                KPIs. Check ROAS. Review notes to see previous observations.
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-background">
              <div className="font-bold text-foreground mb-1">
                Step 3: Decision &amp; Action (The How)
              </div>
              <div>
                Assign status: KILL, KEEP (scale), or UPDATE. Take immediate
                action in the ad platform and document in Notes.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
