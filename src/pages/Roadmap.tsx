import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Download,
  CheckCircle2,
  Calendar,
  Lock,
  ArrowRight,
  ShieldCheck,
  Zap,
  BookOpen,
  Sparkles,
  ChevronRight,
  Compass,
  Magnet,
  Handshake,
  Cpu,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { postTrackingEvent } from "@/lib/tracking";
import {
  RoadmapTimelineSection,
  PhaseItem,
} from "@/components/RoadmapTimelineSection";

interface OptinFormData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  organization: string;
}

const PHASES: PhaseItem[] = [
  {
    days: "Days 1–14",
    phaseName: "Phase 1",
    pillar: "Pillar 1: Strategy",
    title: "Positioning & Offer Diagnostics",
    objective:
      "Eliminate vanity metrics and map a mathematical 90-day pipeline.",
    deliverables: [
      "Diagnostic Offer Audit & Margin Calibration",
      "Ideal Client Avatar (ICA) Subconscious Trigger Mapping",
      "Unit Economics & CPL Target Formulas",
      "Core 90-Day Architecture Flow Blueprint",
    ],
    kpis: [
      { label: "Target CPL Established", status: "100% Calculated" },
      { label: "Offer Conversion Benchmark", status: "12% - 25%" },
      { label: "Subconscious Copy Hooks", status: "5 Master Angles" },
    ],
  },
  {
    days: "Days 15–30",
    phaseName: "Phase 2",
    pillar: "Pillar 2: Marketing",
    title: "High-Converting Inbound Funnel Build",
    objective:
      "Deploy pattern-interrupting creative assets and value-first nurture.",
    deliverables: [
      "Landing Page & Value-First Lead Magnet Architecture",
      "EPIC Ad Copy Formula Creative Testing Matrix",
      "Google Veo 3 / Hybrid Ad Asset Production Framework",
      "Subconscious Pattern-Interrupt Hook Deck",
    ],
    kpis: [
      { label: "Landing Page Opt-In Rate", status: "> 35% Target" },
      { label: "Ad CTR Benchmark", status: "> 2.5% Primary" },
      { label: "Lead-to-Call Rate", status: "15% - 22%" },
    ],
  },
  {
    days: "Days 31–45",
    phaseName: "Phase 3",
    pillar: "Pillar 3: Sales",
    title: "CLOSER Conversion Framework",
    objective:
      "Install Diagnostic Clarity scripts that convert leads without friction.",
    deliverables: [
      "Diagnostic Discovery Call Script & Objection Handling Vault",
      "The CLOSER Enrolment Framework & Risk Reversal Pitch",
      "Pre-Call Nurture Sequence & Social Proof Vault",
      "No-Show Prevention SMS/Email Automation Loop",
    ],
    kpis: [
      { label: "Show-Up Rate", status: "> 80% Target" },
      { label: "Closing Percentage", status: "25% - 35%" },
      { label: "Sales Cycle Speed", status: "< 7 Days" },
    ],
  },
  {
    days: "Days 46–60",
    phaseName: "Phase 4",
    pillar: "Pillar 4: Technology",
    title: "Turnkey CRM & Automation Deployment",
    objective: "Integrate pipelines, calendars, and automated 24/7 nurture.",
    deliverables: [
      "All-In-One CRM Engine Snapshot Deployment",
      "Automated Speed-to-Lead Follow-Up Workflows (< 2 min)",
      "Multi-Channel Pipeline Stage Sync & Tagging",
      "Unified Inbox & Calendar Booking Engine",
    ],
    kpis: [
      { label: "Speed to Lead Response", status: "< 120 Seconds" },
      { label: "Automated Re-engagement", status: "18% Recovery" },
      { label: "System Uptime & Sync", status: "99.9% Automated" },
    ],
  },
  {
    days: "Days 61–90",
    phaseName: "Phase 5",
    pillar: "Pillar 5: Culture & Scale",
    title: "Team SOP Vault & Predictable Scaling",
    objective:
      "Hand over the operations so your team or VA runs client acquisition.",
    deliverables: [
      "Plug-and-Play SOP Vault for VA / Sales Admin Execution",
      "Weekly Pipeline Review & KPI Scorecard Dashboard",
      "Media Spend Scaling Protocol & Risk Mitigation Blueprint",
      "Full System Handover & Team Training Masterclasses",
    ],
    kpis: [
      { label: "Founder Time Saved", status: "15+ Hrs/Week" },
      { label: "Pipeline ROI Multiplier", status: "3x - 5x Average" },
      { label: "System Autonomy", status: "Fully In-House" },
    ],
  },
];

const RoadmapPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedPhase, setSelectedPhase] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OptinFormData>();

  const onSubmit = async (data: OptinFormData) => {
    try {
      postTrackingEvent({
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "90-day-roadmap-optin",
        formData: {
          first_name: data.first_name,
          last_name: data.last_name,
          email: data.email,
          phone: data.phone,
          organization: data.organization,
        },
        formLabels: {
          first_name: "First Name",
          last_name: "Last Name",
          email: "Business Email",
          phone: "Phone Number",
          organization: "Company Name",
        },
        url: window.location.href,
        title: document.title,
        path: window.location.pathname,
        userAgent: navigator.userAgent,
        trackingId: "tk_c9eb03839611442b9162ed534f9d5684",
        locationId: "uDrkCUWr9CIY1iBpi0Qc",
        projectId: "1778784211345089200",
        sessionId: (() => {
          try {
            const sid = document.cookie.match(
              /(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/,
            )?.[1];
            if (sid) return sid;
          } catch {}
          return crypto.randomUUID();
        })(),
        properties: {
          deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
            ? "mobile"
            : "desktop",
          source: "ai_studio",
          projectId: "1778784211345089200",
          formName: "90 Day Roadmap Lead Magnet Opt-in",
        },
      });
    } catch {
      // fire and forget
    }

    setIsSubmitted(true);
    setTimeout(() => {
      window.location.href =
        "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";
    }, 1800);
  };

  return (
    <div className="w-full bg-background selection:bg-primary/20 text-foreground">
      {/* Top Banner */}
      <div className="w-full border-b border-border/40 bg-secondary/20 py-2.5 px-4 text-center text-xs md:text-sm font-medium">
        <span className="inline-flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider">
            Free Lead Magnet
          </span>
          <span className="text-muted-foreground">
            The exact 90-day blueprint used to build in-house growth engines for
            service businesses.
          </span>
        </span>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 border-b border-border/40 overflow-hidden">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
        <div className="container relative mx-auto px-4 text-center z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center justify-center px-4 py-1.5 text-xs md:text-sm font-semibold rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            90-Day Growth Roadmap & Blueprint
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1] max-w-4xl mx-auto">
            Get The Clarity &amp; Confidence To Take The Actions You Know You
            Need — In Your Next{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              90-Day Growth Sprint
            </span>
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A practical, sprint-based blueprint that turns what you already know
            you should do — into the exact actions, deliverables and KPIs for
            your next 90 days. Stop guessing where your next client is coming
            from and start executing with total strategic clarity.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => setIsOpen(true)}
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-bold cursor-pointer"
            >
              <Download className="w-5 h-5 mr-2" />
              Get The Free 90-Day Roadmap
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto transition-all font-semibold bg-background/50 border-primary/20 hover:bg-primary/10 hover:text-primary cursor-pointer"
            >
              <a href="#roadmap-steps">Explore Roadmap Stages</a>
            </Button>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs md:text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Instant PDF
              Access
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" /> 5-Pillar Core
              Protocol
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Zero Cost /
              Instant Download
            </span>
          </div>
        </div>
      </section>

      {/* What's Inside / Preview Cards */}
      <section className="py-20 border-b border-border/40 bg-secondary/5">
        <div className="container mx-auto px-4 max-w-6xl space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
              What's Inside The 90-Day Growth Roadmap
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              A comprehensive blueprint constructed around the 5 foundational
              pillars of Growth Monster.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Compass,
                title: "1. Strategy & Reality Mapping",
                desc: "Calculate your exact CPL, offer unit economics, and diagnostic positioning to eliminate marketing guesswork.",
              },
              {
                icon: Magnet,
                title: "2. Marketing & Inbound Assets",
                desc: "EPIC Ad Copy frameworks, subconscious pattern-interrupt hooks, and high-converting funnel blueprints.",
              },
              {
                icon: Handshake,
                title: "3. CLOSER Conversion Scripts",
                desc: "Diagnostic discovery call frameworks, objections handling vaults, and low-friction closing structures.",
              },
              {
                icon: Cpu,
                title: "4. Turnkey CRM Workflows",
                desc: "Sub-2-minute speed-to-lead follow-up loops, calendar booking flows, and multi-channel pipeline tracking.",
              },
              {
                icon: Users,
                title: "5. In-House SOP & Team Vault",
                desc: "Plug-and-play procedures for your VA or sales team so the system operates completely hands-free.",
              },
              {
                icon: Zap,
                title: "6. KPI & Accountable Metrics",
                desc: "Mathematical scorecards measuring opt-in rates, CPL, show-up rates, and sales pipeline velocity.",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/40 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <card.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {card.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Timeline Section */}
      <RoadmapTimelineSection
        phases={PHASES}
        selectedPhase={selectedPhase}
        setSelectedPhase={setSelectedPhase}
        onOpenOptin={() => setIsOpen(true)}
      />

      {/* Bottom CTA Section */}
      <section className="py-20 border-b border-border/40 relative overflow-hidden bg-card">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Free Download
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Ready to Install Your 90-Day Growth Engine?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get instant access to the PDF blueprint and map out your next 90
            days with total strategic clarity.
          </p>
          <div>
            <Button
              size="lg"
              onClick={() => setIsOpen(true)}
              className="rounded-full text-base px-10 py-6 font-bold shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all cursor-pointer"
            >
              <Download className="w-5 h-5 mr-2" />
              Download The Free Roadmap
            </Button>
          </div>
        </div>
      </section>

      {/* Modal / Dialog Opt-in */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-lg bg-card border-border p-6 md:p-8 rounded-3xl">
          <DialogHeader className="text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold w-fit border border-primary/20">
              <Zap className="w-3.5 h-3.5" /> Instant PDF Delivery
            </div>
            <DialogTitle className="text-2xl font-extrabold text-foreground">
              Download The 90-Day Growth Roadmap
            </DialogTitle>
            <DialogDescription className="text-xs md:text-sm text-muted-foreground">
              Enter your details below to instantly access the PDF blueprint and
              book your optional diagnostic session.
            </DialogDescription>
          </DialogHeader>

          {isSubmitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto text-primary animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Roadmap Unlocked!
              </h3>
              <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                Redirecting you to schedule your optional 90-day strategy
                session...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="first_name" className="text-xs font-medium">
                    First Name *
                  </Label>
                  <Input
                    id="first_name"
                    placeholder="e.g. John"
                    {...register("first_name", { required: true })}
                    className="rounded-xl bg-background border-border text-xs"
                  />
                  {errors.first_name && (
                    <span className="text-[10px] text-destructive">
                      Required
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="last_name" className="text-xs font-medium">
                    Last Name *
                  </Label>
                  <Input
                    id="last_name"
                    placeholder="e.g. Smith"
                    {...register("last_name", { required: true })}
                    className="rounded-xl bg-background border-border text-xs"
                  />
                  {errors.last_name && (
                    <span className="text-[10px] text-destructive">
                      Required
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-medium">
                  Business Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@company.com"
                  {...register("email", { required: true })}
                  className="rounded-xl bg-background border-border text-xs"
                />
                {errors.email && (
                  <span className="text-[10px] text-destructive">
                    Valid email required
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-xs font-medium">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+61 400 000 000"
                  {...register("phone", { required: true })}
                  className="rounded-xl bg-background border-border text-xs"
                />
                {errors.phone && (
                  <span className="text-[10px] text-destructive">Required</span>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="organization" className="text-xs font-medium">
                  Company / Agency Name
                </Label>
                <Input
                  id="organization"
                  placeholder="Acme Growth Co."
                  {...register("organization")}
                  className="rounded-xl bg-background border-border text-xs"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl py-5 font-bold text-sm shadow-md shadow-primary/20 cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  "Sending Download..."
                ) : (
                  <>
                    Access 90-Day Roadmap{" "}
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </>
                )}
              </Button>

              <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-muted-foreground">
                <Lock className="w-3 h-3 text-primary" />
                <span>Your information is 100% private and protected.</span>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RoadmapPage;
