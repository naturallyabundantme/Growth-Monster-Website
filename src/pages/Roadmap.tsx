import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Download,
  ArrowRight,
  Compass,
  Target,
  Bot,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { RoadmapDeliverablesSection } from "@/components/RoadmapDeliverablesSection";
import { RoadmapReviewStep } from "@/components/RoadmapReviewStep";
import { RoadmapGoalsStep, GoalItem } from "@/components/RoadmapGoalsStep";
import { RoadmapExportSync } from "@/components/RoadmapExportSync";

interface WorkspaceState {
  strategyNotes: string;
  systemsNotes: string;
  teamNotes: string;
  goals: GoalItem[];
  sheetSyncUrl: string;
}

const DEFAULT_GOALS: GoalItem[] = [
  { id: 1, statement: "", owner: "", due: "Day 90", actions: [""], kpis: "" },
  { id: 2, statement: "", owner: "", due: "Day 90", actions: [""], kpis: "" },
  { id: 3, statement: "", owner: "", due: "Day 90", actions: [""], kpis: "" },
];

const STORAGE_KEY = "gm_roadmap_workspace_v2";

const Roadmap = () => {
  const [activePillar, setActivePillar] = useState<
    "strategy" | "systems" | "team"
  >("strategy");
  const [strategyNotes, setStrategyNotes] = useState("");
  const [systemsNotes, setSystemsNotes] = useState("");
  const [teamNotes, setTeamNotes] = useState("");
  const [goals, setGoals] = useState<GoalItem[]>(DEFAULT_GOALS);
  const [sheetSyncUrl, setSheetSyncUrl] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: WorkspaceState = JSON.parse(saved);
        if (parsed.strategyNotes !== undefined)
          setStrategyNotes(parsed.strategyNotes);
        if (parsed.systemsNotes !== undefined)
          setSystemsNotes(parsed.systemsNotes);
        if (parsed.teamNotes !== undefined) setTeamNotes(parsed.teamNotes);
        if (parsed.goals && parsed.goals.length === 3) setGoals(parsed.goals);
        if (parsed.sheetSyncUrl !== undefined)
          setSheetSyncUrl(parsed.sheetSyncUrl);
      }
    } catch {}
  }, []);

  const persistState = (partial?: Partial<WorkspaceState>) => {
    const payload: WorkspaceState = {
      strategyNotes: partial?.strategyNotes ?? strategyNotes,
      systemsNotes: partial?.systemsNotes ?? systemsNotes,
      teamNotes: partial?.teamNotes ?? teamNotes,
      goals: partial?.goals ?? goals,
      sheetSyncUrl: partial?.sheetSyncUrl ?? sheetSyncUrl,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  };

  const handleManualSave = () => {
    persistState();
    toast.success("Workspace locked in! Saved to your browser.");
  };

  const handleReset = () => {
    if (
      confirm(
        "Reset all workshop inputs? This will clear your notes and 3 goals.",
      )
    ) {
      setStrategyNotes("");
      setSystemsNotes("");
      setTeamNotes("");
      setGoals(DEFAULT_GOALS);
      localStorage.removeItem(STORAGE_KEY);
      toast.info("Workspace has been reset.");
    }
  };

  const pillarsReviewedCount = [
    strategyNotes.trim().length > 10,
    systemsNotes.trim().length > 10,
    teamNotes.trim().length > 10,
  ].filter(Boolean).length;

  const goalsDefinedCount = goals.filter(
    (g) => g.statement.trim().length > 5,
  ).length;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Top Banner */}
      <div className="bg-primary/15 border-b border-primary/30 px-4 py-2 text-center text-xs font-medium text-primary flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
        <span>
          <strong>Access Granted</strong> — Your 90-Day Growth Roadmap
          fulfilment area is live
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <img
              src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/67904b84070992864853177f.png"
              alt="Growth Monster"
              className="w-10 h-10 object-contain drop-shadow"
            />
            <div>
              <span className="font-extrabold font-display text-lg tracking-tight text-foreground">
                Growth<span className="text-primary">Monster</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                Roadmap Workspace
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-muted-foreground">
            <a
              href="#deliverables"
              className="hover:text-foreground transition-colors"
            >
              Deliverables
            </a>
            <a
              href="#workshop"
              className="hover:text-foreground transition-colors"
            >
              Goal Builder
            </a>
            <a href="/" className="hover:text-foreground transition-colors">
              Back to Offer
            </a>
          </nav>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 text-center lg:text-left max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Welcome to your 90 Day Growth Roadmap
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-foreground leading-[1.1]">
              Let's build your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-teal-300">
                90-Day Growth Roadmap
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Welcome, <strong className="text-foreground">Founder</strong>.
              Your free assets are unlocked below. Then move into the Goal
              Builder — review your Strategy, Systems &amp; Processes, and Team
              to commit to your 3 main goals, the actions behind them, and the
              KPIs that prove they're working.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href="#workshop"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-95 transition-all shadow-xl shadow-primary/25 flex items-center justify-center gap-2"
              >
                <span>Start the Goal Builder</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#deliverables"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-muted hover:bg-muted/80 border border-border text-foreground font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Grab my deliverables
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 sm:w-72 md:w-80">
              <div className="absolute inset-0 -z-10 bg-primary/20 rounded-full blur-3xl scale-95" />
              <div className="relative inline-block w-full h-auto">
                <img
                  src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/67904b84070992864853177f.png"
                  alt="Growth Monster mascot"
                  className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.35)] animate-float"
                  loading="eager"
                />
              </div>
              <div className="mt-2 text-center text-[11px] font-mono uppercase tracking-wider text-primary/80">
                Growth Monster says hi 👋
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables Grid */}
        <RoadmapDeliverablesSection />

        {/* Goal Builder Workshop */}
        <section id="workshop" className="scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              The 90-Day Goal Builder
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display text-foreground tracking-tight">
              Review → 3 Goals → Actions &amp; KPIs
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-2">
              Work top to bottom. Your inputs save to this browser so you can
              return anytime.
            </p>
          </div>

          <div className="space-y-10">
            <RoadmapReviewStep
              activePillar={activePillar}
              setActivePillar={setActivePillar}
              strategyNotes={strategyNotes}
              setStrategyNotes={setStrategyNotes}
              systemsNotes={systemsNotes}
              setSystemsNotes={setSystemsNotes}
              teamNotes={teamNotes}
              setTeamNotes={setTeamNotes}
              pillarsReviewedCount={pillarsReviewedCount}
              persistState={persistState}
            />

            <RoadmapGoalsStep
              goals={goals}
              setGoals={setGoals}
              goalsDefinedCount={goalsDefinedCount}
              persistState={persistState}
              handleReset={handleReset}
              handleManualSave={handleManualSave}
            />

            <RoadmapExportSync
              strategyNotes={strategyNotes}
              systemsNotes={systemsNotes}
              teamNotes={teamNotes}
              goals={goals}
              sheetSyncUrl={sheetSyncUrl}
              setSheetSyncUrl={setSheetSyncUrl}
              persistState={persistState}
            />

            <div className="rounded-3xl border border-primary/30 bg-primary/5 p-6 md:p-8 text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider">
                <Target className="w-3.5 h-3.5" />
                Your 90-Day Growth Blueprint
              </div>
              <h3 className="text-2xl font-bold font-display text-foreground">
                {3 - goalsDefinedCount === 0
                  ? "All 3 Goals Defined!"
                  : `${3 - goalsDefinedCount} Goals To Go`}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground max-w-xl mx-auto">
                {3 - goalsDefinedCount === 0
                  ? "Your 90-day execution framework is locked in. Export to Markdown, download as CSV, or sync directly into your spreadsheets."
                  : "Finish defining all three goals above, then sync them into your Growth Tracking Spreadsheet and 32-Point Campaign Checklist."}
              </p>
              <div className="flex items-center justify-center gap-4 text-xs font-mono text-primary font-semibold pt-2">
                <span>{pillarsReviewedCount}/3 pillars reviewed</span>
                <span>•</span>
                <span>{goalsDefinedCount}/3 goals defined</span>
              </div>
            </div>
          </div>
        </section>

        {/* AI Gem */}
        <section className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider">
            <Bot className="w-3.5 h-3.5" />
            AI Growth Coach
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold font-display text-foreground tracking-tight">
                Meet Your 90 Day Growth Roadmap AI Gem
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                A custom AI trained on the Growth Monster framework. Paste your
                Strategy, Systems &amp; Team notes and your 3 goals — it
                pressure-tests them, suggests sharper actions, and flags the
                KPIs you're missing. Think of it as a growth strategist on call,
                24/7.
              </p>
              <div className="pt-2">
                <a
                  href="https://gemini.google.com/gem/13cM05V-0Sq0D8AkARF0gLE853ceWYBLM?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-xs hover:opacity-95 transition-all shadow-lg shadow-primary/25 cursor-pointer"
                >
                  <Bot className="w-4 h-4" />
                  <span>Open the AI Gem</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="block mt-2 text-[11px] text-muted-foreground">
                  Opens in a new tab · Free with your Google account
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-muted/40 p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-display text-foreground">
                      Growth Roadmap Gem
                    </h4>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      Trained on Strategy · Systems · Culture
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-xs text-foreground/90 pt-2 border-t border-border">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Stress-test your 3 goals for realism</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Generate missing actions &amp; KPIs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>
                      Spot gaps in your Strategy / Systems / Team review
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upgrade Banner */}
        <section className="rounded-3xl border border-primary/40 bg-gradient-to-b from-card via-card to-background p-8 md:p-12 text-center space-y-5 relative overflow-hidden shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Want us to build this with you, in-house?
          </div>

          <h3 className="text-3xl md:text-4xl font-extrabold font-display text-foreground tracking-tight max-w-2xl mx-auto">
            The Accelerator — We Build Your Business Growth Machine With You
          </h3>

          <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A 6-month done-with-you build where our team works alongside you to
            engineer your client acquisition machine in-house — strategy,
            software, systems, and SOPs fully installed. Then keep it running
            with ongoing software &amp; support at{" "}
            <strong className="text-foreground">$197/mo</strong> after the
            build.
          </p>

          <div className="pt-2">
            <a
              href="/accelerator"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-95 transition-all shadow-xl shadow-primary/25 cursor-pointer"
            >
              <span>Book a Strategy Session</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/70 py-8 bg-background/80 text-xs text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <strong className="text-foreground">Growth Monster</strong>
            <span>•</span>
            <a
              href="https://growthmonster.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              growthmonster.org
            </a>
          </div>
          <div>
            © {new Date().getFullYear()} Growth Monster. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Roadmap;
