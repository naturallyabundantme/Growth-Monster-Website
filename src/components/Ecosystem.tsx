import { Button } from "@/components/ui/button";

export const Ecosystem = () => {
  return (
    <section
      id="ecosystem"
      className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40"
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
              At Growth Monster, we partner with <strong>PlanetWild.com</strong>{" "}
              to turn community growth into real-world environmental action.
              PlanetWild has built an active referral loop that lets you and
              your network scale the planet's canopy together.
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
            You've fought hard to get your business to this mountain peak. Now,
            let's stand side-by-side and map out the new way forward. No
            corporate jargon, no high-pressure manipulation, and no sterile
            strategies.
          </p>
          <p className="text-lg font-medium text-primary mb-8 italic">
            "Just be cool... it's a party. Let's build a business ecosystem that
            runs like a machine, so you can step back into your true superpower
            as the visionary."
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
  );
};
