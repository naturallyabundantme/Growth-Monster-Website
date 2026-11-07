import React, { useState, useEffect } from "react";
import {
  CalendarClock,
  Users,
  Target,
  ClipboardList,
  LineChart,
  CheckCircle2,
  Compass,
  Download,
  Bot,
} from "lucide-react";
import { SESSION_STEPS } from "./RoadmapSessionGuide";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

const STEP_ICONS = [
  CalendarClock,
  Users,
  Target,
  ClipboardList,
  LineChart,
  CheckCircle2,
];

const NAV_ITEMS: NavItem[] = [
  ...SESSION_STEPS.map((s, i) => ({
    id: `session-guide`,
    label: s.label,
    icon: STEP_ICONS[i] ?? Compass,
  })),
  {
    id: "workshop",
    label: "Goal Builder",
    icon: Compass,
  },
  {
    id: "agent",
    label: "Growth Roadmap Agent",
    icon: Bot,
  },
  {
    id: "deliverables",
    label: "Growth Roadmap Assets",
    icon: Download,
  },
];

export const RoadmapSideNav: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle step navigation"
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-2xl shadow-primary/40 flex items-center justify-center cursor-pointer"
      >
        <Compass className="w-6 h-6" />
      </button>

      {/* Mobile drawer */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-72 max-w-[80vw] bg-card border-l border-border p-5 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[11px] font-mono font-bold text-primary uppercase tracking-wider mb-3">
              Your Process Steps
            </div>
            <SideNavList
              activeId={activeId}
              items={NAV_ITEMS}
              onJump={scrollTo}
            />
          </div>
        </div>
      )}

      {/* Desktop floating side menu */}
      <aside className="hidden lg:flex fixed top-1/2 -translate-y-1/2 right-5 z-30 flex-col gap-1.5 max-h-[78vh] overflow-y-auto p-1">
        <div className="rounded-2xl border border-border bg-card/90 backdrop-blur-md shadow-xl p-2.5">
          <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider mb-2 px-1.5">
            Go to step
          </div>
          <SideNavList
            activeId={activeId}
            items={NAV_ITEMS}
            onJump={scrollTo}
          />
        </div>
      </aside>
    </>
  );
};

const SideNavList: React.FC<{
  activeId: string;
  items: NavItem[];
  onJump: (id: string) => void;
}> = ({ activeId, items, onJump }) => (
  <nav className="flex flex-col gap-1">
    {items.map((item, i) => {
      const Icon = item.icon;
      const isActive = activeId === item.id;
      return (
        <button
          key={i}
          type="button"
          onClick={() => onJump(item.id)}
          className={`group inline-flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
            isActive
              ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
          aria-current={isActive ? "true" : undefined}
        >
          <span
            className={`flex items-center justify-center w-6 h-6 rounded-lg text-[10px] font-bold font-mono shrink-0 ${
              isActive
                ? "bg-primary-foreground/20 text-primary-foreground"
                : "bg-muted text-muted-foreground group-hover:text-foreground"
            }`}
          >
            {i < 6 ? i + 1 : <Icon className="w-3.5 h-3.5" />}
          </span>
          <span className="leading-tight text-left">{item.label}</span>
          <Icon
            className={`w-3.5 h-3.5 ml-auto shrink-0 ${
              isActive ? "opacity-90" : "opacity-0 group-hover:opacity-60"
            }`}
          />
        </button>
      );
    })}
  </nav>
);

export default RoadmapSideNav;
