import React from "react";
import {
  FileSpreadsheet,
  Layers,
  Workflow,
  ListChecks,
  Compass,
  Sparkles,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

export const DELIVERABLES = [
  {
    title: "Goal Setting & KPIs Master Sheet",
    subtitle: "Google Sheets Master Template",
    tag: "Google Sheets",
    icon: FileSpreadsheet,
    desc: "Calculate exact daily inputs, deal volume, and revenue targets required for your 90-day growth sprint.",
    url: "https://docs.google.com/spreadsheets/d/1QhcZqGzhK2ETW34H8quV6iHKZDxUtMufecXF9NZCDRk/edit?usp=drive_link",
  },
  {
    title: "CEO Growth Dashboard",
    subtitle: "Google Sheets Executive Command Center",
    tag: "Google Sheets",
    icon: FileSpreadsheet,
    desc: "High-level metrics, revenue tracking, and weekly team scorecard for executive visibility.",
    url: "https://docs.google.com/spreadsheets/d/1v4-NLgZfSCr6ZdxWRcqIXHyjn1OvHgXKOcJOnEUA-Ho/edit?usp=drive_link",
  },
  {
    title: "Daily Input & Activity Tracker",
    subtitle: "Google Sheets Daily Log",
    tag: "Google Sheets",
    icon: FileSpreadsheet,
    desc: "Track outbound dials, qualified leads, sales calls held, and daily revenue generation.",
    url: "https://docs.google.com/spreadsheets/d/1tlCAmguJmmx8Af1URCryk4mDfaulfTQwbEadzoQGeMQ/edit?usp=drive_link",
  },
  {
    title: "90 Day Growth Roadmap Master File",
    subtitle: "Google Drive Master Asset",
    tag: "Google Drive",
    icon: Layers,
    desc: "The complete visual blueprint and execution roadmap for scaling across Strategy, Systems & Culture.",
    url: "https://drive.google.com/file/d/1Eiz4c_paSR_qoqVN2xEZvk9M3sjJSjsz/view?usp=drive_link",
  },
  {
    title: "CEO Dashboard Implementation Guide",
    subtitle: "Google Docs Step-by-Step SOP",
    tag: "Google Doc",
    icon: Workflow,
    desc: "Detailed setup instructions and operating procedures for wiring your CEO Growth Dashboard.",
    url: "https://docs.google.com/document/d/1yMyOXk6ncwLZSphwGa0MrDkI87Qm5ZoZ72LgaU6SdB0/edit?usp=drive_link",
  },
  {
    title: "Offer Creation Playbook",
    subtitle: "Google Docs Framework",
    tag: "Google Doc",
    icon: ListChecks,
    desc: "How to craft Grand Slam Offers, structure bonuses, and engineer de-risked guarantee offers.",
    url: "https://docs.google.com/document/d/1WXdMSgDjj4fWPhgg-myhQt2vDCvbTxaWBxJPYGTFBSw/edit?usp=drive_link",
  },
  {
    title: "High-Ticket Pricing Strategies Guide",
    subtitle: "Google Docs Strategy Playbook",
    tag: "Google Doc",
    icon: Compass,
    desc: "Pricing models, tier architecture, and value-based pricing tactics for rapid growth.",
    url: "https://docs.google.com/document/d/1-rR9BIt5ZM8A5LjrNRI4KbI2RVb3p7LDYkUOR5dAhfs/edit?usp=drive_link",
  },
  {
    title: "Generating Leads SOP & Playbook",
    subtitle: "Google Docs Lead Gen Playbook",
    tag: "Google Doc",
    icon: Sparkles,
    desc: "Multi-channel lead generation strategies, campaign setups, and outbound outreach protocols.",
    url: "https://docs.google.com/document/d/1w3QdBCGznVic_cJ1_ZFWHADF315evAnDAP0Y7Q5a0yw/edit?usp=drive_link",
  },
];

export const RoadmapDeliverablesSection: React.FC = () => {
  return (
    <section id="deliverables" className="scroll-mt-24">
      <div className="flex items-center gap-2 mb-6">
        <ShieldCheck className="w-5 h-5 text-primary" />
        <h2 className="text-2xl md:text-3xl font-extrabold font-display text-foreground tracking-tight">
          Your Free Deliverables
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {DELIVERABLES.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4 hover:border-primary/40 transition-colors shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold font-display text-foreground">
                    {item.title}
                  </h3>
                  <div className="text-[11px] font-mono text-primary mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-[10px] font-mono font-bold border border-border shrink-0">
                {item.tag}
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.desc}
            </p>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-95 transition-all shadow-md shadow-primary/20 cursor-pointer"
            >
              <span>Open Template / Resource</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
