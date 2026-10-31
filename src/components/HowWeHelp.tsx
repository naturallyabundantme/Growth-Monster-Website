import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export const HowWeHelp = () => {
  return (
    <section className="py-16 md:py-24 relative bg-secondary/5 border-b border-border/40">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            How We Help You Grow
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We meet you where you are. Choose the level of support that fits
            your current business stage and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    href="/roadmap-optin"
                    className="hover:text-primary transition-colors"
                  >
                    90 Day Roadmap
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
                    Personal Growth Portal
                  </a>
                </li>
              </ul>
              <Button className="w-full rounded-full" variant="outline" asChild>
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
                    href="/accelerator"
                    className="hover:text-primary transition-colors"
                  >
                    Accelerator
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />{" "}
                  <a
                    href="#saas"
                    className="hover:text-primary transition-colors"
                  >
                    Growth Monster App
                  </a>
                </li>
              </ul>
              <Button className="w-full rounded-full" variant="outline" asChild>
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
              <Button className="w-full rounded-full" variant="outline" asChild>
                <a href="#partnership">Partner With Us</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
