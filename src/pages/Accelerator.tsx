import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Code2,
  Network,
  TrendingDown,
  Clock,
  CircleCheck,
  Lock,
  Bolt,
  ShieldCheck,
  ArrowRight,
  Check,
  Compass,
  Magnet,
  Handshake,
  Cpu,
  Users,
  UserCheck,
  Gem,
  Tag,
  Headset,
  Rocket,
  Sparkles,
} from "lucide-react";

const WAVING_MONSTER =
  "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/67904b84070992864853177f.png";
const PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6ae25be15b49394de8f57a5b";

const AccLanding = () => {
  return (
    <div className="w-full bg-background selection:bg-primary/20">
      {/* Announcement Bar */}
      <div className="w-full border-b border-border/40 bg-secondary/5 text-center py-2.5 px-4">
        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center rounded-full bg-primary px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            Special Introductory Offer
          </span>
          Get instant access to the Accelerator for just $27/month. No coupon
          code required.
        </span>
      </div>

      {/* Hero */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
        <div className="container relative mx-auto px-4 text-center z-10 max-w-4xl">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Code2 className="w-4 h-4 mr-2" />
            The Client Enrolment Engine
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold max-w-4xl mx-auto leading-tight mb-8 tracking-tight text-foreground">
            Build Your Automated{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              Client Acquisition Machine
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            A predictable, scalable growth asset combining custom strategy,
            automated software, team training, and done-with-you support—so you
            focus on delivery while your pipeline runs on autopilot.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="rounded-full text-base px-8 py-6 w-full sm:w-auto shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
            >
              <a href={PAYMENT_LINK} target="_blank" rel="noopener noreferrer">
                Get Started For $27/mo
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5">
              <CircleCheck className="h-4 w-4 text-primary" /> 14-Day Money Back
              Guarantee
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-primary" /> Grandfathered Lifetime
              Rate
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            <span className="flex items-center gap-1.5">
              <Bolt className="h-4 w-4 text-primary" /> Instant Infrastructure
              Setup
            </span>
          </div>
        </div>
      </section>

      {/* Problem / Agitation */}
      <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Eliminate Marketing Guesswork
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Most service businesses remain trapped in feast-or-famine cycles
              because they lack an owned, automated system.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Network,
                title: "Fragmented Tech Stacks",
                copy: "Juggling calendars, unintegrated spreadsheets, detached form tools, and manual inboxes that burn billable hours and leak qualified leads.",
              },
              {
                icon: TrendingDown,
                title: "Erratic Referral Reliance",
                copy: "Relying on unpredictable word-of-mouth creates anxiety, uneven revenue, and forces you to scramble whenever client contracts finish.",
              },
              {
                icon: Clock,
                title: "Manual Lead Chasing",
                copy: "Spending half your working week writing cold DMs or posting endless content instead of serving paying clients at the highest level.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="p-8 rounded-3xl bg-secondary/5 border border-border/50 hover:border-primary/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <c.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 md:py-24 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
              Verified Outcomes
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              What Happens When You Install The System
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real partners sharing real results backed by the Growth Monster
              infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                poster:
                  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66fc9cd946783e3a55966c89.png",
                src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4",
                quote:
                  "The single best investment into our client acquisition. Delivers the exact infrastructure needed to stop relying on sporadic word-of-mouth.",
                name: "Anna Woodley",
                role: "Entice Digital Marketing",
                badge: "AW",
              },
              {
                poster:
                  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b12fabdfb6842.png",
                src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f954816af8d2d.mp4",
                quote:
                  "Grounding through simple strategies and ways of thinking has assisted me in getting to where I am. A new respect for running with clarity rather than reactiveness.",
                name: "Reisha Terene",
                role: "Private Practice Partner",
                badge: "RT",
              },
              {
                poster:
                  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/668784478f5b122d3bfb6841.png",
                src: "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447a3b05e73b2a129ef.mp4",
                quote:
                  "Clean systems engineering and automated growth engines that replaced agency fluff with clear, mathematical acquisition tracking.",
                name: "Santosh",
                role: "Growth Partner Client",
                badge: "SK",
              },
            ].map((v) => (
              <Card
                key={v.name}
                className="bg-card border-border/50 overflow-hidden hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="relative w-full bg-black"
                  style={{ aspectRatio: "16/9" }}
                >
                  <video
                    controls
                    poster={v.poster}
                    preload="none"
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <source src={v.src} type="video/mp4" />
                  </video>
                </div>
                <CardContent className="p-6">
                  <blockquote className="mb-4 text-sm italic leading-relaxed text-muted-foreground">
                    "{v.quote}"
                  </blockquote>
                  <div className="flex items-center gap-3 border-t border-border/40 pt-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                      {v.badge}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {v.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{v.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core 5 Growth Protocol */}
      <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              The Core 5 Growth Protocol
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A systematic framework moving your practice from intuition to
              automated execution.
            </p>
          </div>
          <div className="space-y-5">
            {[
              {
                num: "01",
                title: "Strategy",
                tag: "The Compass",
                desc: "Custom 90-day growth roadmap, diagnostic positioning, and KPI reality mapping to kill guesswork and vanity metrics.",
                icon: Compass,
              },
              {
                num: "02",
                title: "Marketing",
                tag: "The Magnet",
                desc: "High-converting inbound funnels and value-first nurture assets that attract ready-to-invest prospects automatically.",
                icon: Magnet,
              },
              {
                num: "03",
                title: "Sales",
                tag: "The Connection",
                desc: "Diagnostic clarity scripts, the CLOSER conversion framework, and risk-reversal structures that enrol clients without pressure.",
                icon: Handshake,
              },
              {
                num: "04",
                title: "Technology",
                tag: "The Multiplier",
                desc: "Turnkey GrowthMonster.App deployment: calendar booking, unified CRM, and automated SMS/Email workflows.",
                icon: Cpu,
              },
              {
                num: "05",
                title: "Culture",
                tag: "The Engine",
                desc: "Complete SOP and training library allowing any assistant or team member to operate client pipelines hands-free.",
                icon: Users,
              },
            ].map((p) => (
              <div
                key={p.num}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 p-6 md:p-7 rounded-2xl bg-card border border-border/50 hover:border-primary/40 hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex items-center gap-4 md:gap-5 md:w-72 shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <p.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground">
                      {p.title}
                    </h4>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {p.tag}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:border-l md:border-border/40 md:pl-6">
                  <span className="font-display text-2xl font-extrabold text-primary/30 shrink-0">
                    {p.num}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Pricing */}
      <section className="py-16 md:py-24 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              The Accelerator Deliverables Stack
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything required to build and sustain your internal acquisition
              machine.
            </p>
          </div>

          <Card className="bg-card border-border/50 shadow-lg mb-12">
            <CardContent className="p-2 md:p-4">
              {[
                {
                  title: "Custom Acquisition Architecture & 90-Day Roadmap",
                  desc: "Done-with-you positioning and acquisition mapping to engineer steady, qualified discovery calls.",
                  value: "$3,000",
                },
                {
                  title: "GrowthMonster.App All-In-One CRM Engine",
                  desc: "Complete deployment of lead pipelines, calendar flows, automated follow-up, and diagnostic forms.",
                  value: "$3,000",
                },
                {
                  title:
                    "Complete Training & Standard Operating Procedure Library",
                  desc: "Step-by-step masterclasses and plug-and-play SOPs so your team or VA runs client acquisition on autopilot.",
                  value: "$3,000",
                },
                {
                  title:
                    "Dedicated Support Portal & On-Demand Success Sessions",
                  desc: "Continuous troubleshooting support, community access, and strategic review sessions when you need them.",
                  value: "$3,000",
                },
              ].map((s, i, arr) => (
                <div
                  key={s.title}
                  className={`flex flex-col md:flex-row md:items-center justify-between gap-3 p-6 ${
                    i !== arr.length - 1 ? "border-b border-border/40" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {s.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-primary whitespace-nowrap shrink-0">
                    Value: {s.value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Pricing Box */}
          <div
            id="claim"
            className="relative text-center rounded-3xl border-2 border-primary bg-card p-10 md:p-14 shadow-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,hsl(var(--primary)/0.1),transparent)]"></div>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-5 py-1 rounded-full whitespace-nowrap">
              Special Introductory Offer
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
                Accelerator Membership
              </h3>
              <p className="text-muted-foreground mb-6">
                Complete Done-With-You System & Software Access
              </p>
              <div className="flex items-center justify-center gap-4 mb-4 flex-wrap">
                <span className="text-muted-foreground/60 line-through font-bold text-lg">
                  RRP $997/mo
                </span>
                <span className="text-muted-foreground font-bold text-xl">
                  Standard Rate:{" "}
                  <span className="line-through text-foreground">$497/mo</span>
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 mb-6 text-sm text-foreground">
                Special Introductory Pricing applied automatically —{" "}
                <strong>save $470/month</strong> today.
              </div>
              <div className="flex items-start justify-center mb-3">
                <span className="text-6xl md:text-7xl font-extrabold text-primary leading-none">
                  $27
                </span>
                <span className="text-2xl font-semibold text-muted-foreground mt-2">
                  /mo
                </span>
              </div>
              <p className="text-muted-foreground mb-8">
                Direct checkout price. Billed monthly. Cancel anytime with no
                lock-in contracts.
              </p>
              <Button
                size="lg"
                asChild
                className="w-full md:w-auto rounded-full text-base px-10 py-6 font-bold shadow-lg shadow-primary/20"
              >
                <a
                  href={PAYMENT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Started At $27/mo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground text-center max-w-md mx-auto">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                <span>
                  <strong className="text-foreground font-semibold">
                    14-Day Money Back Guarantee:
                  </strong>{" "}
                  Test the roadmap, inspect the SOPs, and run the CRM risk-free.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-secondary/5 border-b border-border/40">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-foreground">
              Frequently Answered Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Clear, direct answers regarding the Accelerator, membership
              benefits, and hands-on support.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              {
                icon: UserCheck,
                q: "Who is this for?",
                a: (
                  <>
                    The Accelerator is engineered specifically for{" "}
                    <strong className="text-foreground">
                      service-based business owners, consultants, coaches, and
                      trade specialists
                    </strong>{" "}
                    who are gifted at what they do, but are sick of relying on
                    word-of-mouth or manual lead chasing. If you want an
                    internal, automated acquisition engine that fills your
                    calendar with pre-qualified discovery calls while your team
                    or VA handles day-to-day operations, this was built directly
                    for you.
                  </>
                ),
              },
              {
                icon: Gem,
                q: "What are the benefits of joining the Accelerator Membership?",
                a: (
                  <>
                    You receive a complete{" "}
                    <strong className="text-foreground">
                      done-with-you client acquisition ecosystem
                    </strong>
                    :
                    <ul className="my-3 ml-5 list-disc space-y-1.5 text-muted-foreground">
                      <li>
                        <strong className="text-foreground">
                          Predictable Revenue:
                        </strong>{" "}
                        Escape feast-or-famine cycles with an owned system
                        engineered for steady client flow.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Turnkey Technology:
                        </strong>{" "}
                        Full access to GrowthMonster.App with pre-configured
                        pipelines, calendar booking flows, and automated
                        follow-ups.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Time Freedom:
                        </strong>{" "}
                        Complete SOP and training libraries that allow you or an
                        assistant to run your marketing in minutes a day.
                      </li>
                      <li>
                        <strong className="text-foreground">
                          Strategic Clarity:
                        </strong>{" "}
                        A custom 90-day growth roadmap so you never guess where
                        your next client is coming from.
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                icon: Tag,
                q: "If this is worth so much ($12,000+ Value), why is the price so low?",
                a: (
                  <>
                    We are releasing our{" "}
                    <strong className="text-foreground">
                      Special Introductory Offer
                    </strong>{" "}
                    to get our proven systems and GrowthMonster.App
                    infrastructure into the hands of action-takers without high
                    financial barriers. Our goal is simple: deliver undeniable,
                    measurable ROI upfront so you stay a member for life and
                    partner with us as you scale. By removing upfront margin
                    friction, we engineer a true win-win partnership.
                  </>
                ),
              },
              {
                icon: Headset,
                q: "What type of ongoing support do I get?",
                a: (
                  <>
                    You are never left to figure things out on your own. You get
                    continuous access to our dedicated support portal where you
                    can{" "}
                    <strong className="text-foreground">
                      message us anytime
                    </strong>
                    .
                    <div className="mt-3 p-4 rounded-lg bg-primary/10 border-l-2 border-primary text-foreground text-sm">
                      <strong>Our Live Support Guarantee:</strong> If we can't
                      solve your challenge or answer your question via chat, our
                      team will jump on a live video session with you to
                      diagnose and fix whatever issues you might be facing on
                      your screen.
                    </div>
                  </>
                ),
              },
              {
                icon: Rocket,
                q: "What happens after I complete checkout?",
                a: "You receive immediate login credentials to GrowthMonster.App, instant access to the course and SOP vaults, and an onboarding link to set up your account and schedule your strategy kickoff.",
              },
              {
                icon: Lock,
                q: "Is the $27/month rate locked in permanently?",
                a: "Yes. When you join today under this special introductory offer, your $27/month rate is grandfathered for life. You will never experience a surprise price hike for as long as your membership stays active.",
              },
              {
                icon: ShieldCheck,
                q: "How does the 14-day guarantee work?",
                a: "Explore the software, test the roadmap, and inspect the SOP vault. If you feel it isn't an exceptional fit for your business, simply notify our support team within 14 days for a prompt, unconditional refund.",
              },
            ].map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card border border-border/50 rounded-2xl px-2 overflow-hidden"
              >
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary px-4 py-5">
                  <span className="flex items-center gap-3">
                    <f.icon className="h-5 w-5 text-primary shrink-0" />
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base px-4 pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-24 relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]"></div>
        <div className="container relative mx-auto px-4 text-center z-10 max-w-3xl">
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            Stop Guessing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
            Engineer Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              Growth
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Lock in your special introductory rate and install your client
            acquisition infrastructure today.
          </p>
          <Button
            size="lg"
            asChild
            className="rounded-full text-base px-8 py-6 shadow-[0_0_30px_-5px_hsl(var(--primary))] hover:shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-all font-semibold"
          >
            <a href={PAYMENT_LINK} target="_blank" rel="noopener noreferrer">
              Get Started For $27/mo
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default AccLanding;
