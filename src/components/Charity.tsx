import { Button } from "@/components/ui/button";
import { Check, CheckCircle2, Heart, ArrowRight } from "lucide-react";

export const Charity = () => {
  return (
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
            technology. That's why we provide our complete Growth Monster CRM &
            Automation platform — completely free — to registered charitable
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
              coordination, event promotion, and stakeholder communication. Our
              all-in-one platform consolidates 14+ separate tools into one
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
            <div className="aspect-square rounded-3xl overflow-hidden bg-white dark:bg-card border border-border/50 relative shadow-xl p-8 flex flex-col items-center justify-between group-hover:border-primary/40 transition-all duration-300">
              <div className="w-full flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  <Heart className="w-3.5 h-3.5" /> Proudly Sponsored
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  Registered Charity
                </span>
              </div>

              <div className="w-full flex-1 flex items-center justify-center p-6">
                <img
                  src="https://vibe.filesafe.space/1778784211345089200/assets/4b865af6-0bbe-49b2-91a7-e5b5200c349d.png"
                  alt="The Mini Farm Project"
                  className="max-h-48 max-w-[260px] w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="w-full pt-4 border-t border-border/40 text-left">
                <p className="font-bold text-foreground text-lg mb-1">
                  Mini Farm Project
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Empowering communities through sustainable farming education
                </p>
                <p className="text-primary text-xs font-semibold mt-3 flex items-center gap-1 group-hover:gap-2 transition-all">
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
  );
};
