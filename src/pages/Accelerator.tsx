import { useState } from "react";
import {
  Code2,
  Network,
  TrendingDown,
  Clock,
  CircleCheck,
  Lock,
  Bolt,
  ShieldHalf,
  ArrowRight,
  Check,
  UserCheck,
  Gem,
  Tag,
  Headset,
  Rocket,
  ChevronDown,
} from "lucide-react";

const WAVING_MONSTER =
  "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/67904b84070992864853177f.png";
const PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6ae25be15b49394de8f57a5b";

const AccLanding = () => {
  return (
    <div className="accel-root bg-black text-white">
      {/* Announcement Bar */}
      <div className="accel-banner border-b border-[#162032] py-3 text-center text-[13px] font-semibold tracking-wide text-slate-400">
        <span className="accel-pill mr-2 inline-block rounded-full bg-[#06E27A] px-3 py-[3px] text-[11px] font-extrabold uppercase tracking-[1px] text-black">
          Special Introductory Offer
        </span>
        Get instant access to the Accelerator for just $27/month. No coupon code
        required.
      </div>

      {/* Navigation */}
      <header className="border-b border-white/5 py-6">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between px-6">
          <a href="/" className="flex items-center gap-3.5">
            <img
              src={WAVING_MONSTER}
              alt="Growth Monster"
              className="accel-monster h-12 w-auto"
            />
            <span className="font-display text-xl font-extrabold uppercase tracking-tight text-white">
              GROWTH <span className="text-accel-green">MONSTER</span>
            </span>
          </a>
          <a
            href={PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="accel-btn-cta !px-5 !py-2.5 !text-[13px]"
          >
            Claim Introductory Rate
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="accel-hero relative overflow-hidden py-20 text-center md:py-24">
        <div className="accel-glow accel-glow-1" />
        <div className="accel-glow accel-glow-2" />
        <div className="relative z-10 mx-auto max-w-[860px] px-6">
          <div className="accel-eyebrow mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#06E27A]/25 bg-[#06E27A]/12 px-4 py-1.5 text-xs font-bold uppercase tracking-[1.5px] text-accel-green">
            <Code2 className="h-3.5 w-3.5" /> The Client Enrolment Engine
          </div>
          <h1 className="font-display text-[clamp(34px,5.2vw,62px)] font-extrabold uppercase leading-[1.1] tracking-tight text-white">
            Build Your Automated
            <br />
            <span className="text-accel-green">Client Acquisition Machine</span>
          </h1>
          <p className="accel-lead mx-auto mt-5 max-w-[820px] text-[clamp(17px,2vw,20px)] font-normal leading-relaxed text-slate-400">
            A predictable, scalable growth asset combining custom strategy,
            automated software, team training, and done-with-you support—so you
            focus on delivery while your pipeline runs on autopilot.
          </p>
          <div className="mt-8">
            <a
              href={PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="accel-btn-cta"
            >
              <span>Get Started For $27/mo</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <CircleCheck className="h-4 w-4 text-accel-green" /> 14-Day
                Money Back Guarantee
              </span>
              <span className="hidden text-slate-600 sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-accel-green" /> Grandfathered
                Lifetime Rate
              </span>
              <span className="hidden text-slate-600 sm:inline">•</span>
              <span className="flex items-center gap-1.5">
                <Bolt className="h-4 w-4 text-accel-green" /> Instant
                Infrastructure Setup
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Agitation */}
      <section className="accel-section">
        <div className="accel-container">
          <div className="accel-section-head">
            <h2 className="font-display text-[clamp(26px,3.8vw,40px)] font-extrabold uppercase leading-tight text-white">
              Eliminate Marketing Guesswork
            </h2>
            <p className="mt-3 text-slate-400">
              Most service businesses remain trapped in feast-or-famine cycles
              because they lack an owned, automated system.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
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
              <div key={c.title} className="accel-dark-card">
                <div className="accel-card-icon">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-extrabold uppercase text-white">
                  {c.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-slate-400">
                  {c.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="accel-section accel-section-alt">
        <div className="accel-container">
          <div className="accel-section-head">
            <div className="accel-eyebrow mb-3 inline-flex items-center gap-2 rounded-full border border-[#06E27A]/25 bg-[#06E27A]/12 px-4 py-1.5 text-xs font-bold uppercase tracking-[1.5px] text-accel-green">
              Verified Outcomes
            </div>
            <h2 className="font-display text-[clamp(26px,3.8vw,40px)] font-extrabold uppercase leading-tight text-white">
              What Happens When You Install The System
            </h2>
            <p className="mt-3 text-slate-400">
              Real partners sharing real results backed by the Growth Monster
              infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
              <div key={v.name} className="accel-video-card">
                <div className="accel-video-box">
                  <video
                    controls
                    poster={v.poster}
                    preload="none"
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <source src={v.src} type="video/mp4" />
                  </video>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <blockquote className="mb-4 text-[14px] italic leading-relaxed text-slate-300">
                    "{v.quote}"
                  </blockquote>
                  <div className="accel-author">
                    <div className="accel-author-badge">{v.badge}</div>
                    <div>
                      <strong className="block text-sm text-white">
                        {v.name}
                      </strong>
                      <span className="text-xs text-slate-500">{v.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core 5 Growth Protocol */}
      <section className="accel-section">
        <div className="accel-container">
          <div className="accel-section-head">
            <h2 className="font-display text-[clamp(26px,3.8vw,40px)] font-extrabold uppercase leading-tight text-white">
              The Core 5 Growth Protocol
            </h2>
            <p className="mt-3 text-slate-400">
              A systematic framework moving your practice from intuition to
              automated execution.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {[
              {
                num: "01",
                title: "Strategy",
                tag: "The Compass",
                desc: "Custom 90-day growth roadmap, diagnostic positioning, and KPI reality mapping to kill guesswork and vanity metrics.",
              },
              {
                num: "02",
                title: "Marketing",
                tag: "The Magnet",
                desc: "High-converting inbound funnels and value-first nurture assets that attract ready-to-invest prospects automatically.",
              },
              {
                num: "03",
                title: "Sales",
                tag: "The Connection",
                desc: "Diagnostic clarity scripts, the CLOSER conversion framework, and risk-reversal structures that enrol clients without pressure.",
              },
              {
                num: "04",
                title: "Technology",
                tag: "The Multiplier",
                desc: "Turnkey GrowthMonster.App deployment: calendar booking, unified CRM, and automated SMS/Email workflows.",
              },
              {
                num: "05",
                title: "Culture",
                tag: "The Engine",
                desc: "Complete SOP and training library allowing any assistant or team member to operate client pipelines hands-free.",
              },
            ].map((p) => (
              <div key={p.num} className="accel-protocol-card">
                <div className="accel-p-num">{p.num}</div>
                <div className="accel-p-title">
                  <h4 className="font-display text-lg font-extrabold uppercase text-white">
                    {p.title}
                  </h4>
                  <span className="text-xs font-bold uppercase tracking-[1px] text-slate-500">
                    {p.tag}
                  </span>
                </div>
                <p className="accel-p-desc text-[14.5px] text-slate-400">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Pricing */}
      <section className="accel-section accel-section-alt">
        <div className="accel-container">
          <div className="accel-section-head">
            <h2 className="font-display text-[clamp(26px,3.8vw,40px)] font-extrabold uppercase leading-tight text-white">
              The Accelerator Deliverables Stack
            </h2>
            <p className="mt-3 text-slate-400">
              Everything required to build and sustain your internal acquisition
              machine.
            </p>
          </div>

          <div className="accel-stack-wrap mb-12">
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
                title: "Dedicated Support Portal & On-Demand Success Sessions",
                desc: "Continuous troubleshooting support, community access, and strategic review sessions when you need them.",
                value: "$3,000",
              },
            ].map((s) => (
              <div key={s.title} className="accel-stack-item">
                <div className="accel-stack-info">
                  <h4 className="flex items-center gap-2.5 font-display text-[17px] font-extrabold uppercase text-white">
                    <Check className="h-4 w-4 text-accel-green" /> {s.title}
                  </h4>
                  <p className="mt-1 max-w-[680px] text-[14px] text-slate-400">
                    {s.desc}
                  </p>
                </div>
                <div className="accel-stack-value whitespace-nowrap font-display font-extrabold text-accel-green">
                  Value: {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Box */}
          <div className="accel-pricing-box mx-auto" id="claim">
            <div className="accel-floating-tag">Special Introductory Offer</div>
            <h3 className="font-display text-2xl font-extrabold uppercase text-white">
              Accelerator Membership
            </h3>
            <p className="mb-5 mt-1 text-[15px] text-slate-400">
              Complete Done-With-You System & Software Access
            </p>
            <div className="accel-price-compare">
              <span className="accel-strike-rrp">RRP $997/mo</span>
              <span className="accel-strike-standard">
                Standard Rate: <span>$497/mo</span>
              </span>
            </div>
            <div className="accel-intro-callout">
              Special Introductory Pricing applied automatically —{" "}
              <strong>save $470/month</strong> today.
            </div>
            <div className="accel-rate-headline">
              $27
              <span className="text-2xl font-semibold text-slate-400">/mo</span>
            </div>
            <div className="accel-rate-subtext">
              Direct checkout price. Billed monthly. Cancel anytime with no
              lock-in contracts.
            </div>
            <a
              href={PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="accel-btn-cta mt-8 w-full !max-w-[480px]"
            >
              <span>Get Started At $27/mo</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <div className="mt-6 flex justify-center text-[13px] text-slate-400">
              <span className="flex items-center gap-1.5 text-center">
                <ShieldHalf className="h-4 w-4 text-accel-green" />{" "}
                <strong className="font-semibold text-white">
                  14-Day Money Back Guarantee:
                </strong>{" "}
                Test the roadmap, inspect the SOPs, and run the CRM risk-free.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="accel-section">
        <div className="accel-container">
          <div className="accel-section-head">
            <h2 className="font-display text-[clamp(26px,3.8vw,40px)] font-extrabold uppercase leading-tight text-white">
              Frequently Answered Questions
            </h2>
            <p className="mt-3 text-slate-400">
              Clear, direct answers regarding the Accelerator, membership
              benefits, and hands-on support.
            </p>
          </div>
          <div className="accel-faq-container">
            <FaqItem
              icon={UserCheck}
              q="Who is this for?"
              a={
                <>
                  The Accelerator is engineered specifically for{" "}
                  <strong className="text-white">
                    service-based business owners, consultants, coaches, and
                    trade specialists
                  </strong>{" "}
                  who are gifted at what they do, but are sick of relying on
                  word-of-mouth or manual lead chasing. If you want an internal,
                  automated acquisition engine that fills your calendar with
                  pre-qualified discovery calls while your team or VA handles
                  day-to-day operations, this was built directly for you.
                </>
              }
            />
            <FaqItem
              icon={Gem}
              q="What are the benefits of joining the Accelerator Membership?"
              a={
                <>
                  You receive a complete{" "}
                  <strong className="text-white">
                    done-with-you client acquisition ecosystem
                  </strong>
                  :
                  <ul className="my-3 ml-5 list-disc text-slate-400 [&_li]:mb-1.5 [&_strong]:text-white">
                    <li>
                      <strong>Predictable Revenue:</strong> Escape
                      feast-or-famine cycles with an owned system engineered for
                      steady client flow.
                    </li>
                    <li>
                      <strong>Turnkey Technology:</strong> Full access to
                      GrowthMonster.App with pre-configured pipelines, calendar
                      booking flows, and automated follow-ups.
                    </li>
                    <li>
                      <strong>Time Freedom:</strong> Complete SOP and training
                      libraries that allow you or an assistant to run your
                      marketing in minutes a day.
                    </li>
                    <li>
                      <strong>Strategic Clarity:</strong> A custom 90-day growth
                      roadmap so you never guess where your next client is
                      coming from.
                    </li>
                  </ul>
                </>
              }
            />
            <FaqItem
              icon={Tag}
              q="If this is worth so much ($12,000+ Value), why is the price so low?"
              a={
                <>
                  We are releasing our{" "}
                  <strong className="text-white">
                    Special Introductory Offer
                  </strong>{" "}
                  to get our proven systems and GrowthMonster.App infrastructure
                  into the hands of action-takers without high financial
                  barriers. Our goal is simple: deliver undeniable, measurable
                  ROI upfront so you stay a member for life and partner with us
                  as you scale. By removing upfront margin friction, we engineer
                  a true win-win partnership.
                </>
              }
            />
            <FaqItem
              icon={Headset}
              q="What type of ongoing support do I get?"
              a={
                <>
                  You are never left to figure things out on your own. You get
                  continuous access to our dedicated support portal where you
                  can <strong className="text-white">message us anytime</strong>
                  .
                  <div className="accel-support-box mt-3">
                    <strong className="text-white">
                      Our Live Support Guarantee:
                    </strong>{" "}
                    If we can't solve your challenge or answer your question via
                    chat, our team will jump on a live video session with you to
                    diagnose and fix whatever issues you might be facing on your
                    screen.
                  </div>
                </>
              }
            />
            <FaqItem
              icon={Rocket}
              q="What happens after I complete checkout?"
              a="You receive immediate login credentials to GrowthMonster.App, instant access to the course and SOP vaults, and an onboarding link to set up your account and schedule your strategy kickoff."
            />
            <FaqItem
              icon={Lock}
              q="Is the $27/month rate locked in permanently?"
              a="Yes. When you join today under this special introductory offer, your $27/month rate is grandfathered for life. You will never experience a surprise price hike for as long as your membership stays active."
            />
            <FaqItem
              icon={ShieldHalf}
              q="How does the 14-day guarantee work?"
              a="Explore the software, test the roadmap, and inspect the SOP vault. If you feel it isn't an exceptional fit for your business, simply notify our support team within 14 days for a prompt, unconditional refund."
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="accel-final-cta relative z-[2] border-t border-[#162032] bg-black py-20 text-center">
        <div className="accel-container">
          <h2 className="font-display text-[clamp(26px,3.8vw,34px)] font-extrabold uppercase leading-tight text-white">
            Stop Guessing.{" "}
            <span className="text-accel-green">Engineer Your Growth.</span>
          </h2>
          <p className="mx-auto mb-7 mt-3 max-w-[580px] text-slate-400">
            Lock in your special introductory rate and install your client
            acquisition infrastructure today.
          </p>
          <a
            href={PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="accel-btn-cta"
          >
            <span>Get Started For $27/mo</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#162032] bg-[#020305] py-14 text-[13.5px] text-slate-500">
        <div className="accel-container">
          <div className="accel-footer-row mb-9 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <img
                src={WAVING_MONSTER}
                alt="Growth Monster"
                className="h-9 w-auto"
              />
              <span className="font-display text-base font-extrabold text-white">
                GROWTH <span className="text-accel-green">MONSTER</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-5 text-slate-400">
              <a
                href="https://mygrowthmonster.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="accel-foot-link"
              >
                Terms & Conditions
              </a>
              <a
                href="https://mygrowthmonster.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="accel-foot-link"
              >
                Privacy Policy
              </a>
              <a
                href="https://linkedin.com/company/growthmonsterorg"
                target="_blank"
                rel="noopener noreferrer"
                className="accel-foot-link"
              >
                LinkedIn
              </a>
              <a
                href="https://instagram.com/growthmonsterorg"
                target="_blank"
                rel="noopener noreferrer"
                className="accel-foot-link"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/growthmonsterorg"
                target="_blank"
                rel="noopener noreferrer"
                className="accel-foot-link"
              >
                Facebook
              </a>
            </div>
          </div>
          <div className="accel-footer-ack mx-auto max-w-[760px] border-t border-white/[0.04] pt-6 text-center text-xs leading-relaxed">
            Growth Monster — The Blueprint for Predictable, Profitable Growth.
            Origin: Queensland, Australia.
            <br />
            We acknowledge the Traditional Custodians of the lands we live on.
            We pay our respects to all Elders, past and present.
          </div>
        </div>
      </footer>
    </div>
  );
};

type FaqItemProps = {
  icon: React.ElementType;
  q: string;
  a: React.ReactNode;
};

const FaqItem = ({ icon: Icon, q, a }: FaqItemProps) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`accel-faq-item ${open ? "accel-faq-open" : ""}`}
      onClick={() => setOpen((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((v) => !v);
        }
      }}
    >
      <div className="accel-faq-toggle">
        <span className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-accel-green" /> {q}
        </span>
        <ChevronDown
          className={`accel-chevron h-4 w-4 text-accel-green transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </div>
      {open && <div className="accel-faq-content">{a}</div>}
    </div>
  );
};

export default AccLanding;
