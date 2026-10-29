import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { AddOns } from "@/components/AddOns";
import { Process } from "@/components/Process";
import {
  CheckCircle2,
  Search,
  PenTool,
  Rocket,
  LineChart,
  Share2,
  Palette,
  ClipboardList,
  FileText,
  Users,
  CheckSquare,
  Target,
  UserSearch,
  Megaphone,
  Video,
  Mails,
  Settings,
  PlayCircle,
  ShieldCheck,
  Bell,
  BarChart,
  Activity,
  RefreshCw,
  TrendingUp,
  Check,
  ArrowRight,
  ArrowDown,
  Percent,
  MessageSquare,
  Mail,
  Bot,
  Receipt,
  Sparkles,
  Calculator,
  DollarSign,
  Heart,
  Brain,
  Cpu,
  Globe,
  TrendingUp as TrendingUpIcon,
} from "lucide-react";
const Index = () => {
  const [visitors, setVisitors] = useState(5000);
  const [conversionRate, setConversionRate] = useState(2);
  const [closeRate, setCloseRate] = useState(20);
  const [customerValue, setCustomerValue] = useState(1500);
  const [activeTab, setActiveTab] = useState("integrated");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (!hash) return;

      if (hash.startsWith("#packages-")) {
        const tab = hash.replace("#packages-", "");
        if (["meta", "crm", "integrated"].includes(tab)) {
          setActiveTab(tab);
          setTimeout(() => {
            const element = document.getElementById("packages");
            if (element) {
              const y =
                element.getBoundingClientRect().top + window.scrollY - 80;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }, 100);
        }
      } else if (hash.startsWith("#addons-")) {
        const addon = hash.replace("#addons-", "");
        setTimeout(() => {
          const element = document.getElementById(`addons-${addon}`);
          if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: "smooth" });
          }
        }, 100);
      } else {
        setTimeout(() => {
          const element = document.getElementById(hash.substring(1));
          if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: "smooth" });
          }
        }, 100);
      }
    };

    window.addEventListener("hashchange", handleHash);
    handleHash(); // Check on mount

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      const href = anchor?.getAttribute("href");
      if (href && href.startsWith("#")) {
        if (window.location.hash === href) {
          e.preventDefault();
          handleHash();
        } else {
          // Let the browser update the hash, which will trigger hashchange
          // But we can also close the mobile menu if needed by clicking
        }
      }
    };
    document.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("hashchange", handleHash);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  const currentLeads = Math.round(visitors * (conversionRate / 100));
  const currentCustomers = Math.round(currentLeads * (closeRate / 100));
  const currentRevenue = currentCustomers * customerValue;

  // Growth Monster Projected Improvements
  const projectedVisitors = Math.round(visitors * 1.3); // +30% traffic
  const projectedConversionRate = conversionRate * 1.5; // +50% conversion
  const projectedCloseRate = closeRate * 1.2; // +20% close rate

  const projectedLeads = Math.round(
    projectedVisitors * (projectedConversionRate / 100),
  );
  const projectedCustomers = Math.round(
    projectedLeads * (projectedCloseRate / 100),
  );
  const projectedRevenue = projectedCustomers * customerValue;

  const additionalRevenue = projectedRevenue - currentRevenue;

  return (
    <div className="w-full bg-background selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
        <div className="container relative mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-8 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Rocket className="w-4 h-4 mr-2" />
            The Growth Monster Methodology
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold max-w-5xl mx-auto leading-tight mb-8 tracking-tight text-foreground">
            The Blueprint for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              Predictable, Profitable Growth
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Tired of scattered marketing efforts and inconsistent results?
            Discover Growth Monster's structured, data-driven process designed
            to build scalable growth engines using proven systems and
            automations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
            >
              <a
                href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Marketing Audit
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto transition-all font-semibold bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-primary/10 hover:text-primary cursor-pointer"
            >
              <a href="#process">Explore the Process</a>
            </Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Clarity
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Structure
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Results
            </span>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        className="py-16 md:py-24 relative overflow-hidden bg-background"
      >
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              Who We Are
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight text-foreground">
              Engineering <span className="text-primary">End-to-End</span>{" "}
              Growth Ecosystems
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Empowering service-based businesses, agencies, and consultants to
              achieve sustainable success through data-driven strategies and
              intelligent automation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold text-foreground/80">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Data-Driven
                Strategy
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> META & Google
                Lead Gen
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Smart
                Automations
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Sales
                Performance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" /> Culture of
                Leadership
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            <div className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Leads</h3>
              <p className="text-sm text-muted-foreground">
                Escape the feast or famine cycle with a predictable flow of
                qualified prospects.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Sales</h3>
              <p className="text-sm text-muted-foreground">
                Convert more prospects into high-paying clients with proven
                sales systems.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Automation</h3>
              <p className="text-sm text-muted-foreground">
                Reclaim your time while intelligent systems handle the heavy
                lifting 24/7.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Leadership</h3>
              <p className="text-sm text-muted-foreground">
                Build an empowered, high-performing team that drives sustainable
                success.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="space-y-8">
              <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                The Saturated Wilds: <br />
                <span className="text-primary">Every Hero Needs a Map</span>
              </h3>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  You didn't build your business to spend your days screaming
                  into a digital void. You built it because you have a vision,
                  an offer that works, and a driving desire to create a lasting
                  impact.
                </p>
                <p>
                  But let's be honest: the digital landscape has changed. It's a
                  radically saturated, chaotic jungle. Every day, you face
                  prohibitive lead costs, shifting algorithms, and the
                  exhausting reality that customers scroll past in a fleeting
                  1.3-second window.
                </p>
                <p>
                  Trying to force growth through the "Old Way"—brute-force
                  messaging and fragmented tech—burns out your team and drains
                  your capital.
                </p>
                <p className="font-bold text-foreground">
                  You are the hero of this growth story. But even the most
                  resilient heroes shouldn't have to fight the ecosystem just to
                  survive it.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-muted relative shadow-2xl">
                <img
                  src="https://vibe.filesafe.space/1778784211345089200/assets/b2f3aba1-6e40-4660-8e9c-5738fbc869ac.jpg"
                  alt="Visionary Leader"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10 md:right-10">
                  <p className="text-white text-xl font-medium italic pr-24 md:pr-0">
                    "Stop the grind. Start the growth."
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-20 h-20 md:w-32 md:h-32 bg-primary rounded-2xl flex items-center justify-center shadow-xl rotate-12">
                <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-primary-foreground" />
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Your Partner in Behavioural and Business Ecology
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
              We don't believe in screaming louder. We believe in building
              better environments. We guide visionaries away from unpredictable
              traps into a sustainable, thriving business habitat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
            {[
              {
                title: "Behavioural Psychology",
                desc: "Mastering the 'System 1' processor. We engineer copy and visuals for the 1.3-second subconscious decision window.",
                icon: Brain,
              },
              {
                title: "Efficient Systems",
                desc: "Nature thrives through interconnected systems. We structure funnels as a holistic ecology where every piece feeds the next.",
                icon: Settings,
              },
              {
                title: "Integrated Tech",
                desc: "Scaling human emotion with AI. Algorithmic alignment combines platform mechanics with advanced creative flywheels.",
                icon: Cpu,
              },
              {
                title: "Profitable Management",
                desc: "EPIC Ad Formula (Engage, Present, Illustrate, Convert) built to neutralise resistance and optimise media spend.",
                icon: Receipt,
              },
              {
                title: "Biological Harmony",
                desc: "Biological harmony in team performance. Our global team operates across cultural borders for peak performance.",
                icon: Globe,
              },
              {
                title: "Growth Mindset",
                desc: "Always learning and accepting feedback to excel and be the best possible version.",
                icon: Sparkles,
              },
            ].map((pillar, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:bg-secondary/10 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <pillar.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">{pillar.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* How We Help Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              How We Help You Grow
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We meet you where you are. Choose the level of support that fits
              your current business stage and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
            <Card className="bg-card/50 border-border/50 flex flex-col h-full hover:border-primary/20 transition-all">
              <CardHeader>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                  FREE
                </div>
                <CardTitle className="text-2xl">Value First</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Start your growth journey with zero risk.
                </p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />{" "}
                    <a
                      href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Free Marketing Audit
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />{" "}
                    <a
                      href="https://go.mygrowth.monster/challenge"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      5-Day Client Challenge
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />{" "}
                    <a
                      href="https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?invite=6ae2c2d02d2fc13b87ac3dba"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Free Personal Growth Portal
                    </a>
                  </li>
                </ul>
                <Button
                  className="w-full rounded-full"
                  variant="outline"
                  asChild
                >
                  <a
                    href="https://go.mygrowth.monster/challenge"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Started
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 flex flex-col h-full hover:border-primary/20 transition-all">
              <CardHeader>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                  DIY
                </div>
                <CardTitle className="text-2xl">Do It Yourself</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Powerful tools for the hands-on entrepreneur.
                </p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />{" "}
                    <a
                      href="#saas"
                      className="hover:text-primary transition-colors"
                    >
                      Growth Monster App
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />{" "}
                    <a
                      href="https://mygrowth.monster/accelerator-alpha"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Accelerator
                    </a>
                  </li>
                </ul>
                <Button
                  className="w-full rounded-full"
                  variant="outline"
                  asChild
                >
                  <a
                    href="https://go.mygrowth.monster/app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Platform
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground flex flex-col h-full shadow-xl shadow-primary/20">
              <CardHeader>
                <div className="text-xs font-bold text-primary-foreground/80 uppercase tracking-widest mb-2">
                  DWY (RECOMMENDED)
                </div>
                <CardTitle className="text-2xl">Done With You</CardTitle>
                <p className="text-sm text-primary-foreground/80">
                  Expert guidance while you build your machine.
                </p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-primary-foreground/90 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4" />{" "}
                    <a
                      href="#consulting"
                      className="hover:text-white transition-colors"
                    >
                      Acquisition Systems
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4" />{" "}
                    <a
                      href="#consulting"
                      className="hover:text-white transition-colors"
                    >
                      Hire a Consultant
                    </a>
                  </li>
                </ul>
                <Button
                  className="w-full rounded-full bg-white text-primary hover:bg-white/90"
                  asChild
                >
                  <a href="#consulting">Consult Now</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 flex flex-col h-full hover:border-primary/20 transition-all">
              <CardHeader>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                  DFY
                </div>
                <CardTitle className="text-2xl">Done For You</CardTitle>
                <p className="text-sm text-muted-foreground">
                  We build and run the entire machine.
                </p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />{" "}
                    <a
                      href="#packages"
                      className="hover:text-primary transition-colors"
                    >
                      Agency Services
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />{" "}
                    <a
                      href="#partnership"
                      className="hover:text-primary transition-colors"
                    >
                      Partnership Program
                    </a>
                  </li>
                </ul>
                <Button
                  className="w-full rounded-full"
                  variant="outline"
                  asChild
                >
                  <a href="#partnership">Partner With Us</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Environmental Impact Section */}
      <section
        id="ecosystem"
        className="py-16 md:py-24 relative bg-secondary/5 border-t border-border/40"
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              Growth Beyond Business
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Cultivating the Wider Ecosystem
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We believe that true growth cannot happen in isolation. Just as a
              business must give back to its environment to sustain its
              marketplace, we believe in supporting the world that sustains us.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Tangible Impact
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To ensure our impact extends far beyond dashboards and balance
                sheets,{" "}
                <strong>
                  a dedicated percentage of Growth Monster's profits is deployed
                  directly into global initiatives
                </strong>{" "}
                that support holistic human and environmental development. From
                funding sustainable ecological systems to backing human mental
                wellness and educational development, every campaign we scale
                together helps cultivate a healthier, more balanced world.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At Growth Monster, we partner with{" "}
                <strong>PlanetWild.com</strong> to turn community growth into
                real-world environmental action. PlanetWild has built an active
                referral loop that lets you and your network scale the planet's
                canopy together.
              </p>
              <div className="bg-primary/10 border border-primary/20 p-6 rounded-2xl">
                <h4 className="font-bold text-lg mb-2 text-foreground">
                  The PlanetWild Initiative
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  The moment you join the party using the referral code,{" "}
                  <strong className="text-primary">
                    PlanetWild plants six trees for you, and six trees for them.
                  </strong>{" "}
                  That's 12 new oxygen-producing powerhouses added to the global
                  ecosystem.
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Community Code:
                  </span>
                  <div className="bg-background px-4 py-2 rounded-lg border border-border font-mono font-bold text-primary tracking-widest shadow-inner">
                    MZ3JXK
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-muted relative">
                <img
                  src="https://vibe.filesafe.space/1778784211345089200/assets/81083231-abd4-46ae-8130-f9eea1daac6c.jpg"
                  alt="Environmental Initiative"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <p className="text-white font-medium text-lg">
                    Partnering with PlanetWild.com to restore our ecosystems.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-12 border-t border-border">
            <h3 className="text-3xl font-bold mb-6">
              Let's Stop Grinding. Let's Start Growing.
            </h3>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              You've fought hard to get your business to this mountain peak.
              Now, let's stand side-by-side and map out the new way forward. No
              corporate jargon, no high-pressure manipulation, and no sterile
              strategies.
            </p>
            <p className="text-lg font-medium text-primary mb-8 italic">
              "Just be cool... it's a party. Let's build a business ecosystem
              that runs like a machine, so you can step back into your true
              superpower as the visionary."
            </p>
            <Button
              size="lg"
              className="rounded-full text-lg px-10 py-7 shadow-xl shadow-primary/20 font-bold"
              asChild
            >
              <a
                href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Your Marketing Audit
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-16 md:py-24 bg-muted/30 border-y border-border/40"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Client Logos Slider */}
          <div className="text-center mb-8">
            <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase mb-6">
              Present & Past Clients
            </p>
          </div>
          <div className="w-full overflow-hidden opacity-60 grayscale hover:grayscale-0 transition-all duration-500 mb-20 [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
            <div className="flex gap-12 md:gap-20 items-center w-max animate-marquee hover:[animation-play-state:paused]">
              {[1, 2, 3, 4].map((set) => (
                <div key={set} className="flex gap-12 md:gap-20 items-center">
                  <img
                    src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69ba0c67dac584656fb41454.png"
                    alt="First National"
                    className="h-8 md:h-10 object-contain dark:invert"
                  />
                  <img
                    src="https://vibe.filesafe.space/1778784211345089200/attachments/134f705e-1497-49a0-94d6-638d3e3bbf9a.png"
                    alt="BuyIt4U"
                    className="h-8 md:h-10 object-contain dark:invert"
                  />
                  <img
                    src="https://vibe.filesafe.space/1778784211345089200/attachments/d4d5ca77-92d9-4ece-b67b-b37e84f72fb3.png"
                    alt="Kraft People"
                    className="h-8 md:h-10 object-contain dark:invert"
                  />
                  <img
                    src="https://vibe.filesafe.space/1778784211345089200/attachments/1dba6563-c1b3-4ca2-8c01-6c792c697e3c.png"
                    alt="The Off-Grid Shop"
                    className="h-8 md:h-10 object-contain dark:invert"
                  />
                  <img
                    src="https://vibe.filesafe.space/1778784211345089200/attachments/ecdced79-6dfa-4cb0-b196-cd041f032ede.png"
                    alt="Mi Co"
                    className="h-8 md:h-10 object-contain dark:invert"
                  />
                  <img
                    src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69ba0c679ab5e26e086ddef0.png"
                    alt="Ray White"
                    className="h-8 md:h-10 object-contain dark:invert"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              Client Success Stories
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Hear from the businesses we've
              helped scale.
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {/* Anna Woodley */}
            <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
              <div className="aspect-video w-full bg-black">
                <video
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4"
                  controls
                  preload="none"
                  poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66fc9cd946783e3a55966c89.png"
                  className="w-full h-full object-cover"
                ></video>
              </div>
              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold tracking-tight text-xl">
                  Anna Woodley
                </h3>
                <p className="text-sm text-muted-foreground">
                  Entice Digital Marketing
                </p>
              </div>
            </Card>

            {/* Marnie Ndour */}
            <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
              <div className="aspect-video w-full bg-black">
                <video
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447789b902a06ab2882.mp4"
                  controls
                  preload="none"
                  poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05eb6baa129ee.png"
                  className="w-full h-full object-cover"
                ></video>
              </div>
              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold tracking-tight text-xl">
                  Marnie Ndour
                </h3>
                <p className="text-sm text-muted-foreground">SpaDigitals</p>
              </div>
            </Card>

            {/* Reisha Terene (Text) */}
            <Card className="border-border/50 bg-card overflow-hidden flex flex-col break-inside-avoid">
              <div className="flex flex-col space-y-1.5 p-6 flex-1">
                <h3 className="font-semibold tracking-tight text-xl">
                  Reisha Terene
                </h3>
                <div className="mt-4 text-sm text-muted-foreground italic leading-relaxed">
                  "Hi Josh, When we first started these sessions I was still
                  very much caught up in the reactiveness... I accept that I am
                  100% in control of how I allow events, comments, external
                  factors &amp; internal fear-based thinking create my
                  reality/experience... Thanks to you Josh &amp; your
                  willingness to listen without judgement &amp; grounding
                  through simple strategies &amp; ways of thinking that have
                  assisted me in getting to the place that I am."
                </div>
              </div>
            </Card>

            {/* Santosh */}
            <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
              <div className="aspect-video w-full bg-black">
                <video
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05e73b2a129ef.mp4"
                  controls
                  preload="none"
                  poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b122d3bfb6841.png"
                  className="w-full h-full object-cover"
                ></video>
              </div>
              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold tracking-tight text-xl">
                  Santosh
                </h3>
              </div>
            </Card>

            {/* Milo */}
            <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
              <div className="aspect-video w-full bg-black">
                <video
                  src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69f2a590d6968461205293ca.mp4"
                  controls
                  preload="none"
                  poster="https://vibe.filesafe.space/1777526272359360677/attachments/0069cd14-b43c-4407-bd7f-1d07a5e7d5f0.png"
                  className="w-full h-full object-cover"
                ></video>
              </div>
              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold tracking-tight text-xl">Milo</h3>
                <p className="text-sm text-muted-foreground">
                  Mi Co. Design &amp; Drafting
                </p>
              </div>
            </Card>

            {/* Reisha Terene (Video) */}
            <Card className="border-border/50 bg-card overflow-hidden break-inside-avoid">
              <div className="aspect-video w-full bg-black">
                <video
                  src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f954816af8d2d.mp4"
                  controls
                  preload="none"
                  poster="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b12fabdfb6842.png"
                  className="w-full h-full object-cover"
                ></video>
              </div>
              <div className="flex flex-col space-y-1.5 p-6">
                <h3 className="font-semibold tracking-tight text-xl">
                  Reisha Terene
                </h3>
              </div>
            </Card>

            {/* Lainie (Text) */}
            <Card className="border-border/50 bg-card overflow-hidden flex flex-col break-inside-avoid">
              <div className="flex flex-col space-y-1.5 p-6 flex-1">
                <h3 className="font-semibold tracking-tight text-xl">Lainie</h3>
                <div className="mt-4 text-sm text-muted-foreground italic leading-relaxed">
                  “...Very informative and knowledgeable…” - Lainie
                </div>
              </div>
            </Card>

            {/* Ann-Maree (Text) */}
            <Card className="border-border/50 bg-card overflow-hidden flex flex-col break-inside-avoid">
              <div className="flex flex-col space-y-1.5 p-6 flex-1">
                <h3 className="font-semibold tracking-tight text-xl">
                  Ann-Maree
                </h3>
                <p className="text-sm text-muted-foreground">
                  SelectWise Property Group
                </p>
                <div className="mt-4 text-sm text-muted-foreground italic leading-relaxed">
                  "Prachi and the Growth Monster team were exceptional to work
                  with. They immediately stepped in to create a key marketing
                  document I required within an extremely tight timeframe.
                  Despite the 24-hour turnaround request, the final proposal was
                  delivered to a very high professional standard, aligned
                  perfectly with my current branding and marketing direction,
                  and met the brief exactly as requested. I truly appreciated
                  the responsiveness, attention to detail, and efficiency of the
                  entire GM team. Thank you for delivering such a polished
                  result so quickly."
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <Process />

      {/* Why Process Works Section */}
      <section className="py-16 md:py-24 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
              Why Our Structured Process Delivers
            </h2>
            <p className="text-xl text-muted-foreground">
              It's not magic, it's methodology. Here's how our system benefits
              you:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <CardContent className="pt-8 pb-8 px-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <ClipboardList className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  Clarity & Transparency
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Know exactly what steps are being taken, why, and what to
                  expect at each stage. No black boxes.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <CardContent className="pt-8 pb-8 px-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <Activity className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  Data-Driven Decisions
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Every strategic choice, from targeting to scaling, is based on
                  research, testing, and performance data, not just gut
                  feelings.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <CardContent className="pt-8 pb-8 px-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  Reduced Risk
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our systematic approach minimises wasted ad spend and leads to
                  more consistent, predictable lead flow and results over time.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/30 backdrop-blur-sm border-border/50 shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <CardContent className="pt-8 pb-8 px-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <Settings className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  System Building
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We don't just run ads; we build integrated advertising, CRM,
                  and automation systems designed for long-term growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section
        id="roi-calculator"
        className="py-16 md:py-24 relative bg-background border-y border-border/40"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground tracking-tight">
              Calculate Your Growth Potential
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See how small improvements in your funnel can lead to massive
              revenue growth with our structured methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <div className="lg:col-span-7 space-y-8 bg-card/30 backdrop-blur-sm border border-border/50 p-8 rounded-3xl shadow-sm">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" /> Monthly Website
                    Visitors
                  </label>
                  <span className="font-bold text-primary">
                    {visitors.toLocaleString()}
                  </span>
                </div>
                <Slider
                  value={[visitors]}
                  onValueChange={(val) => setVisitors(val[0])}
                  max={50000}
                  step={500}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" /> Lead Conversion
                    Rate (%)
                  </label>
                  <span className="font-bold text-primary">
                    {conversionRate}%
                  </span>
                </div>
                <Slider
                  value={[conversionRate]}
                  onValueChange={(val) => setConversionRate(val[0])}
                  max={15}
                  step={0.5}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-primary" /> Lead to
                    Close Rate (%)
                  </label>
                  <span className="font-bold text-primary">{closeRate}%</span>
                </div>
                <Slider
                  value={[closeRate]}
                  onValueChange={(val) => setCloseRate(val[0])}
                  max={50}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" /> Average
                    Customer Value ($)
                  </label>
                  <span className="font-bold text-primary">
                    ${customerValue.toLocaleString()}
                  </span>
                </div>
                <Slider
                  value={[customerValue]}
                  onValueChange={(val) => setCustomerValue(val[0])}
                  max={10000}
                  step={100}
                  className="w-full"
                />
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="bg-secondary text-secondary-foreground border-none shadow-xl">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <TrendingUpIcon className="w-5 h-5 text-primary" />{" "}
                    Projected Monthly Revenue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl md:text-5xl font-extrabold text-primary mb-2">
                    ${projectedRevenue.toLocaleString()}
                  </div>
                  <p className="text-secondary-foreground/80 text-sm">
                    vs. current ${currentRevenue.toLocaleString()}
                  </p>

                  <div className="mt-6 pt-6 border-t border-secondary-foreground/10 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-secondary-foreground/80">
                        Additional Monthly Revenue
                      </span>
                      <span className="font-bold text-emerald-400">
                        +${additionalRevenue.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-secondary-foreground/80">
                        Projected Monthly Leads
                      </span>
                      <span className="font-bold">
                        {projectedLeads}{" "}
                        <span className="text-xs font-normal opacity-70">
                          (was {currentLeads})
                        </span>
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-secondary-foreground/80">
                        Projected New Customers
                      </span>
                      <span className="font-bold">
                        {projectedCustomers}{" "}
                        <span className="text-xs font-normal opacity-70">
                          (was {currentCustomers})
                        </span>
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center text-sm text-muted-foreground px-4">
                *Projections are estimates based on average industry
                improvements seen with our structured methodology.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section
        id="tech-stack"
        className="py-16 border-y border-border/40 bg-secondary/10 relative overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <h3 className="text-center text-sm font-semibold tracking-widest text-primary uppercase mb-10">
            Enabled by Leading Technology
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <a
              href="https://go.mygrowth.monster/ghl"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
            >
              <img
                src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/6a065311cf7891b0fac1ce7a.png"
                alt="HighLevel CRM"
                className="h-8 object-contain mix-blend-screen dark:mix-blend-normal dark:invert"
              />
            </a>
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/6818322d9e2a6e1d4532a0cd.png"
              alt="Meta Platforms"
              className="h-8 object-contain"
            />
            <a
              href="https://go.mygrowth.monster/taskade"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
            >
              <img
                src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182f54f7085587dd344789.png"
                alt="Taskade"
                className="h-8 object-contain dark:invert"
              />
            </a>
            <a
              href="https://go.mygrowth.monster/googleworkspace"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-110"
            >
              <img
                src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/6818322df70855b857344a5e.webp"
                alt="Google"
                className="h-8 object-contain"
              />
            </a>
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182f34572c824e6604d1f4.png"
              alt="OpenAI"
              className="h-8 object-contain dark:invert"
            />
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182e93efb1e5617ba9a235.png"
              alt="Twilio"
              className="h-8 object-contain"
            />
            <img
              src="https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/68182e93f7085515ed3446c8.png"
              alt="Mailgun"
              className="h-8 object-contain"
            />
          </div>
        </div>
      </section>

      {/* CRM App Section */}
      <section
        id="saas"
        className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40"
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              All-In-One CRM App
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
              Cancel 14+ subscriptions and scale faster with our integrated
              Sales & Marketing CRM.
            </p>
            <Button
              variant="link"
              className="p-0 h-auto text-primary font-bold hover:no-underline group"
              asChild
            >
              <a
                href="https://growthmonster.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn more{" "}
                <ArrowRight className="w-4 h-4 ml-1 inline-block group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Professional Plan */}
            <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-6">
                <h3 className="text-2xl font-bold mb-2">Professional</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Perfect for agents getting started. Full feature access.
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-extrabold text-foreground">
                    $167
                  </span>
                  <span className="text-muted-foreground font-medium">
                    / month
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <ul className="space-y-3">
                  {[
                    "10,000 Contacts & 10 Users",
                    "Online Bookings & Pipelines",
                    "Social Media Calendar",
                    "Website Builder",
                    "Nurture & Close Leads",
                    "Unlimited Websites & Automations",
                    "Account Setup Call (Value $997)",
                    "Learning Hub ($5,000 Value)",
                    "Support Portal ($997 Value)",
                    "Resource Library ($997 Value)",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <Button
                  className="w-full rounded-full font-bold group"
                  variant="outline"
                  asChild
                >
                  <a
                    href="https://link.growthmonster.app/payment-link/6a026303c58f48c13d666a40"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sign Up - 30 Day Free Trial{" "}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </Card>

            {/* Expert Plan */}
            <Card className="relative bg-card border-primary shadow-2xl flex flex-col h-full transform md:-translate-y-4 hover:shadow-primary/20 transition-all duration-300">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground font-bold px-6 py-1.5 rounded-full text-sm tracking-wide shadow-md uppercase flex items-center gap-1.5 whitespace-nowrap">
                <Sparkles className="w-4 h-4" /> Most Popular
              </div>
              <CardHeader className="pb-6 pt-8">
                <h3 className="text-2xl font-bold mb-2">Expert</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  For established teams and high-volume growth.
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-extrabold text-foreground">
                    $197
                  </span>
                  <span className="text-muted-foreground font-medium">
                    / month
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <ul className="space-y-3">
                  {[
                    "Everything in Professional +",
                    "Unlimited Contacts & Users",
                    "Priority Support",
                    "Lowest Pay-Per-Use Rates",
                    "Success Consultant Access",
                    "Marketing & Sales SOPs",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-foreground/90 font-medium"
                    >
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <Button
                  className="w-full rounded-full font-bold shadow-lg shadow-primary/20 group text-base py-6"
                  asChild
                >
                  <a
                    href="https://link.growthmonster.app/payment-link/684a5a324ad9c93891a6a89d"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sign Up - 30 Day Free Trial{" "}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </Card>
          </div>

          <div className="mt-16 text-center max-w-2xl mx-auto bg-card/50 border border-border/50 rounded-2xl p-8 backdrop-blur-sm shadow-sm">
            <h4 className="text-xl font-bold mb-3 text-foreground">
              Just Starting Out?
            </h4>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our Intro Plans are perfect for newbies & beginners. They are
              cheap—too cheap to come with support—but perfect for testing our
              all-in-one CRM automation software.
            </p>
            <Button
              variant="outline"
              className="rounded-full font-semibold border-primary/20 hover:bg-primary/10 hover:text-primary"
              asChild
            >
              <a
                href="https://crm.mygrowth.monster/intro-pricing-optin"
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Out Intro Plans
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Charity Programme Section */}
      <section
        id="charity"
        className="py-16 md:py-24 relative bg-primary/5 border-b border-border/40"
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              <Heart className="w-4 h-4 mr-2" /> Growth For Good
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Free All-In-One Software for Registered Charities
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We believe every charity deserves access to professional-grade
              technology. That's why we provide our complete Growth Monster CRM
              & Automation platform — completely free — to registered charitable
              organisations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Technology Built for Impact
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Charities operate on tight budgets but face the same operational
                challenges as any business: donor management, volunteer
                coordination, event promotion, and stakeholder communication.
                Our all-in-one platform consolidates 14+ separate tools into one
                powerful system.
              </p>
              <ul className="space-y-3">
                {[
                  "Donor Management & Pipeline Tracking",
                  "Volunteer Booking & Scheduling",
                  "Email & SMS Campaign Automation",
                  "Event Registration & Ticketing",
                  "Website Builder & Landing Pages",
                  "Full CRM with Unlimited Contacts",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="https://mfp.org.au"
              target="_blank"
              rel="noopener noreferrer"
              className="relative block group"
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-muted relative shadow-xl">
                <img
                  src="https://vibe.filesafe.space/1778784211345089200/attachments/bfda9416-254c-46a0-9c0f-2e958976eee9.webp"
                  alt="Mini Farm Project - Charity Partner"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    <Heart className="w-3.5 h-3.5" /> Proudly Sponsored
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-bold text-lg mb-1">
                    Mini Farm Project
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Empowering communities through sustainable farming education
                  </p>
                  <p className="text-primary-foreground/90 text-xs font-semibold mt-3 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Visit mfp.org.au <ArrowRight className="w-3 h-3" />
                  </p>
                </div>
              </div>
            </a>
          </div>

          <div className="bg-card/60 backdrop-blur-sm border border-border/50 p-8 md:p-12 rounded-3xl text-center">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Is Your Charity Eligible?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              If you're a registered charitable organisation (ACNC registered or
              equivalent), you qualify for our complimentary platform setup
              including full onboarding, training, and ongoing support — at
              absolutely no cost.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="rounded-full font-bold shadow-lg shadow-primary/20 group"
                asChild
              >
                <a
                  href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply for Charity Access{" "}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform inline-block" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full font-semibold border-primary/20 hover:bg-primary/10 hover:text-primary"
                asChild
              >
                <a href="#saas">Learn About the Platform</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section
        id="packages"
        className="py-16 md:py-24 relative bg-background border-b border-border/40 scroll-mt-16"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Growth Packages
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose standalone services or combine them for maximum impact and
              savings with our Integrated Packages.
            </p>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={(val) => {
              setActiveTab(val);
              window.history.pushState(null, "", `#packages-${val}`);
            }}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-16 h-auto p-1.5 bg-muted/50 rounded-2xl md:rounded-full border border-border/50 gap-2 md:gap-0">
              <TabsTrigger
                value="crm"
                className="py-3.5 text-base md:rounded-full rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm"
              >
                CRM Automation
              </TabsTrigger>
              <TabsTrigger
                value="meta"
                className="py-3.5 text-base md:rounded-full rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm"
              >
                Meta Advertising
              </TabsTrigger>
              <TabsTrigger
                value="integrated"
                className="py-3.5 text-base md:rounded-full rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Integrated (Best Value)
              </TabsTrigger>
            </TabsList>

            <TabsContent
              value="integrated"
              className="mt-0 focus-visible:outline-none focus-visible:ring-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Starter */}
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">
                      Starter Integrated
                    </h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-primary">
                        $647
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      + $27/mo Gm App Subscription <br /> &amp; 10% of Ad Spend
                      Performance Alignment
                    </p>
                    <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
                      Save $67/month! (vs. separate)
                    </div>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Businesses new to ads &amp; automation, needing a
                      foundational lead capture &amp; follow-up system.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" /> Meta Ads:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "1 Core Lead Generation Campaign",
                          "Ad Spend Management (Up to $1,500/mo)",
                          "Local Audience Targeting Setup",
                          "Ad Copy & Basic Creative (1 Set)",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-primary" /> CRM
                        Automation:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "CRM Basic Setup (up to 1,500 contacts)",
                          "1 Core Workflow (e.g., Lead Intake & Follow-up)",
                          "Appointment Booking Automations",
                          "10-Week Nurturing Automation",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/payment-link/6a0671441d5a394a682e4b34"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Starter Integrated{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>
                {/* Professional (Most Popular) */}
                <Card className="relative bg-card border-primary shadow-2xl flex flex-col h-full transform lg:-translate-y-4 hover:shadow-primary/20 transition-all duration-300">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground font-bold px-6 py-1.5 rounded-full text-sm tracking-wide shadow-md uppercase flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="w-4 h-4" /> Most Popular
                  </div>
                  <CardHeader className="pb-6 pt-8">
                    <h3 className="text-2xl font-bold mb-2">
                      Professional Integrated
                    </h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-primary">
                        $1697
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      + $167/mo Gm App Subscription <br /> &amp; 12% of Ad Spend
                      Performance Alignment
                    </p>
                    <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
                      Save $153/month! (vs. separate)
                    </div>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Growing businesses ready to scale leads, implement
                      retargeting, and automate nurturing.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" /> Meta Ads:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Up to 3 Campaigns (Leads, Traffic, Retargeting)",
                          "Ad Spend Management (Up to $5,000/mo)",
                          "A/B Testing (Copy & Creative)",
                          "Retargeting & Lookalike Audiences",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-foreground/90 font-medium"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-primary" /> CRM
                        Automation:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Full CRM Setup & Management (up to 5,000 contacts)",
                          "Sales Pipeline Optimisation",
                          "Automated Nurture Sequences (Email & SMS)",
                          "Appointment Booking System Integration",
                          "Client Onboarding Automation Setup",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-foreground/90 font-medium"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold shadow-lg shadow-primary/20 group text-base py-6"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/payment-link/6a0671441d5a394a682e4b34"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Professional Integrated{" "}
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>

                {/* Expert */}
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">
                      Expert Integrated
                    </h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-primary">
                        $3797
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      + $197/mo Gm App Subscription <br /> &amp; 15% of Ad Spend
                      Performance Alignment
                    </p>
                    <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
                      Save $353/month! (vs. separate)
                    </div>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Established businesses seeking maximum ROI through
                      advanced, full-funnel advertising and automation.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" /> Meta Ads:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Multiple Campaigns & Full Funnel Strategy",
                          "Ad Spend Management ($5,000+/mo)",
                          "Advanced Split & Multivariate Testing",
                          "Custom Audience Layering & DCO",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-primary" /> CRM
                        Automation:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Advanced Management (up to 10,000 contacts)",
                          "Advanced Workflow Automation",
                          "Lead Scoring & Qualification Systems",
                          "Custom Reporting Dashboards",
                          "Quote/Proposal Automation",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/payment-link/6a0671441d5a394a682e4b34"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Expert Integrated{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent
              value="crm"
              className="mt-0 focus-visible:outline-none focus-visible:ring-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">Starter CRM</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-foreground">
                        $297
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      + $27/mo Gm App Subscription
                    </p>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Foundational lead capture & follow-up system for your
                      business.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-primary" /> CRM
                        Automation:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "CRM Basic Setup (up to 1,500 contacts)",
                          "1 Core Workflow (e.g., Lead Intake & Follow-up)",
                          "Appointment Booking Automations",
                          "10-Week Nurturing Automation",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Starter CRM{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>

                {/* CRM Professional */}
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">
                      Professional CRM
                    </h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-foreground">
                        $497
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      + $167/mo Gm App Subscription
                    </p>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Advanced pipeline optimization and automated nurturing
                      sequences.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-primary" /> CRM
                        Automation:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Full CRM Setup & Management (up to 5,000 contacts)",
                          "Sales Pipeline Optimisation",
                          "Automated Nurture Sequences (Email & SMS)",
                          "Appointment Booking System Integration",
                          "Client Onboarding Automation Setup",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Professional CRM{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>

                {/* CRM Expert */}
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">Expert CRM</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-foreground">
                        $997
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      + $197/mo Gm App Subscription
                    </p>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Advanced automation, lead scoring, and custom reporting
                      dashboards.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-primary" /> CRM
                        Automation:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Advanced Management (up to 10,000 contacts)",
                          "Advanced Workflow Automation",
                          "Lead Scoring & Qualification Systems",
                          "Custom Reporting Dashboards",
                          "Quote/Proposal Automation",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Expert CRM{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent
              value="meta"
              className="mt-0 focus-visible:outline-none focus-visible:ring-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Meta Starter */}
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">
                      Starter Meta Ads
                    </h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-foreground">
                        $417
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      &amp; 10% of Ad Spend Performance Alignment
                    </p>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Core lead generation campaigns for businesses new to paid
                      ads.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" /> Meta Ads:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "1 Core Lead Generation Campaign",
                          "Ad Spend Management (Up to $1,500/mo)",
                          "Local Audience Targeting Setup",
                          "Ad Copy & Basic Creative (1 Set)",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Starter Meta Ads{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>

                {/* Meta Professional */}
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">
                      Professional Meta Ads
                    </h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-foreground">
                        $1353
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      &amp; 12% of Ad Spend Performance Alignment
                    </p>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Scale your leads with retargeting and comprehensive A/B
                      testing.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" /> Meta Ads:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Up to 3 Campaigns (Leads, Traffic, Retargeting)",
                          "Ad Spend Management (Up to $5,000/mo)",
                          "A/B Testing (Copy & Creative)",
                          "Retargeting & Lookalike Audiences",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Professional Meta Ads{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>

                {/* Meta Expert */}
                <Card className="relative bg-card border-border/50 shadow-lg flex flex-col h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <h3 className="text-2xl font-bold mb-2">Expert Meta Ads</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-extrabold text-foreground">
                        $3153
                      </span>
                      <span className="text-muted-foreground font-medium">
                        AUD / month
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary/80 mb-3 leading-tight">
                      &amp; 15% of Ad Spend Performance Alignment
                    </p>
                    <p className="text-sm text-muted-foreground border-b border-border/50 pb-6">
                      Full funnel strategy, custom audience layering, and max
                      ROI.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-6">
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" /> Meta Ads:
                      </h4>
                      <ul className="space-y-2.5">
                        {[
                          "Multiple Campaigns & Full Funnel Strategy",
                          "Ad Spend Management ($5,000+/mo)",
                          "Advanced Split & Multivariate Testing",
                          "Custom Audience Layering & DCO",
                        ].map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full rounded-full font-bold group"
                      variant="outline"
                      asChild
                    >
                      <a
                        href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Expert Meta Ads{" "}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Additional Info Section */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Receipt className="w-3.5 h-3.5" /> Additional Costs &
                Consumables
              </div>
              <h3 className="text-2xl font-bold">Transparent Usage Billing</h3>
              <p className="text-muted-foreground leading-relaxed">
                Packages do not include Ad Spend or Consumables. Consumables
                include usage-based billing for business phone numbers, SMS,
                emails, AI usage, premium workflows, and other related services.
              </p>
              <Button
                variant="link"
                className="p-0 h-auto text-primary font-bold hover:no-underline group"
                asChild
              >
                <a
                  href="https://go.mygrowth.monster/payperuse"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View our Pay Per Use current rates{" "}
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5" /> Setup Investment & Timeline
              </div>
              <h3 className="text-2xl font-bold">
                Built for Long-Term Success
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                No additional charge for a setup, just pay your first month and
                we will use the first 1-2 months to setup your campaign and CRM
                account. Setup generally takes between 4-8 weeks.
              </p>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Full CRM & Ad Account Integration Included</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add-Ons Section */}
      <AddOns />

      {/* Partnership Section */}
      <section
        id="partnership"
        className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40"
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Our Performance Partnership Offer
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Designed for ambitious businesses ready for serious,
              results-driven growth. We only win when you win.
            </p>
          </div>

          <Card className="bg-card/60 backdrop-blur-xl border-primary/20 shadow-2xl overflow-hidden">
            <div className="bg-secondary text-secondary-foreground p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Results-Based Growth Partnership
              </h3>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-5xl font-extrabold text-primary">%</span>
                <span className="text-lg font-medium text-secondary-foreground/80 text-left leading-tight">
                  per sale
                  <br />
                  generated
                </span>
              </div>
              <p className="text-secondary-foreground/70 max-w-xl mx-auto">
                Achieve significant revenue growth together (e.g., +$100k/month
                target)
              </p>
            </div>
            <CardContent className="p-8 md:p-12">
              <div className="mb-12 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <Percent className="w-5 h-5 text-primary" /> Why Pay-Per-Sale?
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  Simple:{" "}
                  <strong className="text-foreground">
                    Our success is directly tied to yours.
                  </strong>{" "}
                  This performance model ensures we are 100% focused on
                  delivering high-quality leads that convert into actual revenue
                  for your business. It aligns our goals and fosters a true,
                  long-term partnership built on tangible results.
                </p>
              </div>

              <h4 className="text-xl font-bold mb-8">
                What's Included in the Partnership:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">
                      High-Converting META Ad Campaigns
                    </h5>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Full strategy, setup, management, creative, targeting,
                      pixel implementation, and ongoing optimisation to drive
                      qualified leads.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">Automated SMS Follow-Up</h5>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Instant engagement &amp; nurturing sequences, monthly
                      re-activation campaigns, optimisation, and reporting to
                      maximize lead conversion.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">
                      Strategic Email Nurturing
                    </h5>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Compelling follow-up sequences, campaign creation, list
                      management, optimisation, and performance reporting to
                      build relationships and drive sales.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">
                      Automation &amp; System Management
                    </h5>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Implementation and management of CRM workflows, AI tools,
                      and integrations for efficient lead handling and time
                      savings.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 md:col-span-2 bg-muted/50 p-6 rounded-xl border border-border/50">
                  <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center shrink-0 border border-border">
                    <Receipt className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-2">
                      Transparency on Additional Costs
                    </h5>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      You directly cover your ad spend (paid to META) and usage
                      costs for essential marketing tools (CRM, SMS/Email, AI,
                      etc). We help optimise these for maximum efficiency – no
                      hidden markups.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-primary/10 border border-primary/20 text-center flex flex-col items-center justify-center gap-2">
                <div className="inline-flex items-center justify-center px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-primary/20 text-primary">
                  Only for Qualified Businesses
                </div>
                <p className="text-sm font-medium text-foreground">
                  Generating $100k+ a month with a proven offer and sales
                  process.
                </p>
              </div>

              <div className="mt-12 text-center">
                <Button
                  size="lg"
                  className="rounded-full text-base px-10 py-7 shadow-xl shadow-primary/20 hover:shadow-primary/30 font-bold group h-auto whitespace-normal"
                  asChild
                >
                  <a
                    href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start Your Performance Partnership{" "}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform inline-block" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Consulting Section */}
      <section
        id="consulting"
        className="py-16 md:py-24 relative bg-background border-b border-border/40"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              Built For You - Consulting Services
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Choose Your Engineering Level
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A 112-Day Protocol to install Data-Driven Systems, Qualified Lead
              Gen, and Predictable Sales. We build the Core 5 ecosystem with
              you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 lg:gap-2 items-stretch">
            {/* Stage 1: Strategy Session */}
            <Card className="relative flex flex-col bg-card border border-border overflow-hidden">
              <div className="w-full py-2 bg-blue-600/10 text-blue-500 text-center text-xs font-bold uppercase tracking-widest border-b border-blue-600/20">
                Stage 1 — Strategy Session
              </div>
              <CardHeader className="pb-6">
                <h3 className="text-2xl font-bold mb-2">Strategy Session</h3>
                <p className="text-muted-foreground">
                  Strategy session & Core 5 90-day roadmap.
                </p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    From $1,997
                  </span>
                  <span className="text-sm text-muted-foreground">
                    / session (One Time)
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <Button
                  className="w-full h-auto py-4 bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold whitespace-normal"
                  asChild
                >
                  <a
                    href="https://link.growthmonster.app/widget/survey/dz2n4vyUJqudJy4sFiGT"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Inquire For Session
                  </a>
                </Button>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>120-Minute Intensive:</strong> 1-on-1 Meet
                      Strategy Session (value $1,997).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>System Audit:</strong> Identify bottlenecks (value
                      $27,500).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>Roadmap Creation:</strong> Map out Core 5 90 Day
                      Growth Plan. 10 Day Turn Around (value $240,000).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>90 Days Ongoing Implementation Support</strong>{" "}
                      ($5,500 value).
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Connector 1→2 */}
            <div className="flex items-center justify-center py-2 lg:py-0">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/5 border border-primary/20">
                <ArrowRight className="hidden lg:block w-5 h-5 text-primary/50" />
                <ArrowDown className="lg:hidden w-5 h-5 text-primary/50" />
              </div>
            </div>

            {/* Stage 2: The Protocol (Recommended) */}
            <Card className="relative flex flex-col bg-secondary border-2 border-primary overflow-hidden lg:scale-105 z-10 shadow-2xl">
              <div className="w-full py-2 bg-primary text-primary-foreground text-center text-xs font-bold uppercase tracking-widest">
                Stage 2 — The Protocol
              </div>
              <CardHeader className="pb-6">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Growth Consultancy
                </h3>
                <p className="text-secondary-foreground/80">
                  Work with us closely to implement the roadmap.
                </p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-secondary-foreground">
                    From $9,997
                  </span>
                  <span className="text-sm text-secondary-foreground/60">
                    / cycle (All Inclusive)
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <Button
                  className="w-full h-auto py-4 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-[0_0_20px_hsla(var(--primary),0.3)] whitespace-normal"
                  asChild
                >
                  <a
                    href="https://link.growthmonster.app/widget/survey/Mm9moVYQYNsTlBSpGbtK"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Apply To See Investment
                  </a>
                </Button>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                    <span className="w-5 text-center font-bold text-primary text-lg leading-none">
                      +
                    </span>
                    <span>
                      <strong>Includes 12 Mo Software:</strong> All-in-one
                      growth CRM ($1,970 value).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                    <span className="w-5 text-center font-bold text-primary text-lg leading-none">
                      +
                    </span>
                    <span>
                      <strong>90-Min Weekly Coaching:</strong> Done-With-You
                      Build ($26,400 value).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>Core 5 Implementation:</strong> Strategy,
                      Marketing, Sales, Technology, Culture (Priceless).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-secondary-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>Growth Guarantee:</strong> Risk is on us.
                    </span>
                  </li>
                </ul>
                <p className="text-[10px] text-primary uppercase font-bold tracking-tighter mt-6 text-center">
                  Application & Growth Strategy Roadmap Session Required.
                </p>
              </CardContent>
            </Card>

            {/* Connector 2→3 */}
            <div className="flex items-center justify-center py-2 lg:py-0">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/5 border border-primary/20">
                <ArrowRight className="hidden lg:block w-5 h-5 text-primary/50" />
                <ArrowDown className="lg:hidden w-5 h-5 text-primary/50" />
              </div>
            </div>

            {/* Stage 3: Software & Support Portal */}
            <Card className="relative flex flex-col bg-card border border-border overflow-hidden">
              <div className="w-full py-2 bg-muted text-muted-foreground text-center text-xs font-bold uppercase tracking-widest border-b border-border">
                Stage 3 — Software & Support Portal
              </div>
              <CardHeader className="pb-6">
                <h3 className="text-2xl font-bold mb-2">Software & Portal</h3>
                <p className="text-muted-foreground">
                  Get full ongoing support.
                </p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    Less than $6
                  </span>
                  <span className="text-sm text-muted-foreground">
                    / day (Billed Annually)
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                <Button
                  className="w-full h-12 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground font-bold"
                  variant="outline"
                  asChild
                >
                  <a
                    href="https://link.growthmonster.app/widget/survey/WPLmCyAFgKmwDnkQRqje"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get The Foundation
                  </a>
                </Button>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>Growth Monster Software:</strong> All-in-one CRM &
                      Funnels (value $1,970).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>Learning Hub:</strong> Full strategy library
                      (value $1,970).
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span>
                      <strong>Support Portal:</strong> Get help, ask any
                      questions ($5,500) value.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-sm opacity-50">
                    <span className="w-5 text-center font-bold">✕</span>
                    <span>No Live Consulting</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-primary border-t border-border/40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000001a_1px,transparent_1px),linear-gradient(to_bottom,#0000001a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]"></div>
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-primary-foreground tracking-tight">
            Ready for Structured, Data-Driven Growth?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 leading-relaxed max-w-2xl mx-auto">
            Stop the marketing chaos and implement a process built for results.
            Book a free marketing audit to learn how Growth Monster's
            methodology can transform your business.
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="rounded-full text-lg px-10 py-7 shadow-2xl text-primary hover:bg-white/90 font-bold mb-6 hover:scale-105 transition-transform duration-300 h-auto whitespace-normal"
          >
            <a
              href="https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Your Marketing Audit Now
            </a>
          </Button>
          <p className="text-sm text-primary-foreground/80 flex items-center justify-center gap-2 font-medium">
            <CheckSquare className="h-4 w-4" /> Let's discuss your specific
            needs
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="py-16 md:py-24 bg-background border-t border-border/40"
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Got questions? We've got answers about our process, pricing, and
              partnerships.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                What is the Growth Monster Methodology?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                It's our proven, step-by-step blueprint for building scalable
                growth engines. We move away from marketing guesswork and focus
                on a structured process: deep market research, strategic asset
                creation, rigorous QA, and data-driven scaling.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                Are ad spend and usage costs included in the packages?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                No, our package fees cover our management and strategy.{" "}
                <a
                  href="#addons-creative"
                  className="text-primary hover:underline font-medium"
                >
                  Creative services
                </a>{" "}
                are not included in the base packages but are available as an
                additional add-on. Ad spend is paid directly to the advertising
                platforms (like Meta). Additionally, there are usage-based
                consumable costs for SMS, emails, and AI usage within the CRM.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                How does the Performance Partnership work?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Our Performance Partnership is an exclusive, application-only
                model for businesses who are generating $100k+ per month.
                Instead of standard retainers, we charge a % commission per sale
                generated through our strategies and systems. It aligns our
                success directly with your revenue growth. We manage the
                marketing and you manage the sales process with our support and
                guidance.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                Do I need to sign a long-term contract?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Our standard Growth Packages are month-to-month because we
                believe in earning your business every 30 days. However, we
                typically recommend a minimum 3-month commitment to allow
                sufficient time for data collection, testing, and optimisation.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                How long does the initial setup take?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                We don't charge a separate setup fee. Your first month's payment
                covers the initial build, which generally takes between 4 to 8
                weeks depending on the complexity of your funnel, CRM
                integrations, and asset creation needs.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                I've been burned by agencies before. How are you different?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                We operate as a performance partner, not just an outsourced
                vendor. With transparent dashboards, daily reporting, and our
                systematic Core 5 approach, you see exactly where every dollar
                goes. Plus, our Performance Partnership model ties our revenue
                directly to your actual sales, completely aligning our
                incentives.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                What happens to the assets if we stop working together?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                You own everything. The ad accounts, the CRM data, the funnels,
                and the creatives are entirely yours. We build the growth
                machine inside your business ecosystem, not ours, ensuring you
                retain all the equity we build together.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-8" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                What if I don't see results right away?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                We focus on building a sustainable ecosystem, not just quick
                flashes in the pan. While we often see initial traction within
                the first 30 days, we recommend a 90-day mindset to properly
                test, optimize, and scale campaigns based on statistically
                significant data.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-9" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                Do I need a large ad budget to get started?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Not necessarily. While higher budgets allow for faster data
                collection and scaling, we can start with as little as
                $30-$50/day on Meta to rigorously test creatives and audiences
                before scaling what is proven to work.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-10" className="border-border/50">
              <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
                Who handles the creative and ad copy?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Depending on your plan or add-ons selected we handle the
                creatives and copy. Otherwise you will need to provide all the
                copy and creatives required to build out the campaign. Don't
                worry though as we are here to help guide you through what and
                when each creative asset is required.{" "}
                <a
                  href="#packages"
                  className="text-primary hover:underline font-medium"
                >
                  View our agency plans
                </a>{" "}
                or{" "}
                <a
                  href="#addons"
                  className="text-primary hover:underline font-medium"
                >
                  explore our creative add-ons
                </a>
                .
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </div>
  );
};

export default Index;
