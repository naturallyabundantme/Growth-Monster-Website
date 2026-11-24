import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Linkedin, Menu, ChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LEAD_GEN_OFFER_URL,
  AUTOMATION_OFFER_URL,
  buildUtmUrl,
} from "@/lib/utm";

const PORTAL_URL = buildUtmUrl(
  "https://portal.mygrowthmonster.com/communities/groups/naturally-abundant-me/home?invite=6ae2c2d02d2fc13b87ac3dba",
  { campaign: "resources-portal", content: "nav-portal" },
);
const CHALLENGE_URL = buildUtmUrl("https://go.mygrowth.monster/challenge", {
  campaign: "resources-challenge",
  content: "footer-challenge",
});
const PLANETWILD_URL = buildUtmUrl("https://planetwild.com", {
  campaign: "footer-charity",
  content: "planetwild-logo",
});
const FACEBOOK_URL = buildUtmUrl("https://www.facebook.com/growthmonsterorg", {
  campaign: "footer-social",
  content: "facebook",
});
const INSTAGRAM_URL = buildUtmUrl(
  "https://www.instagram.com/growthmonsterorg",
  { campaign: "footer-social", content: "instagram" },
);
const LINKEDIN_URL = buildUtmUrl(
  "https://www.linkedin.com/company/growthmonsterorg",
  { campaign: "footer-social", content: "linkedin" },
);
export const LEADERSHIP_URL = buildUtmUrl("https://naturallyabundant.me", {
  campaign: "services-leadership",
  content: "services-dropdown-leadership",
  medium: "referral",
});

export const Layout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-90 transition-opacity"
          >
            <img
              src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/67904b84070992864853177f.png"
              alt="Growth Monster"
              className="w-10 h-10 object-contain"
            />
            GROWTH<span className="text-primary">MONSTER</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a
              href="#about"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              About Us
            </a>
            <a
              href="#process"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Our Process
            </a>
            <a
              href="/accelerator-optin"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Accelerator
            </a>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary text-muted-foreground outline-none">
                Services <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <a
                    href={LEAD_GEN_OFFER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Lead Gen
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={AUTOMATION_OFFER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Automations
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={LEADERSHIP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Leadership Training
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="#packages-integrated" className="cursor-pointer">
                    Integrated Packages
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="#addons-creative" className="cursor-pointer">
                    Add-On: AI Creatives
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="#addons-social" className="cursor-pointer">
                    Add-On: Social Media
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <a
              href="#saas"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Growth App
            </a>
            <a
              href="#testimonials"
              className="transition-colors hover:text-primary text-muted-foreground"
            >
              Testimonials
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary text-muted-foreground outline-none">
                Resources <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <a href="/diagnostic" className="cursor-pointer">
                    Growth Diagnostic
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/growth-audit" className="cursor-pointer">
                    Growth Audit
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/roadmap-optin" className="cursor-pointer">
                    Growth Roadmap
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/ad-audit-optin" className="cursor-pointer">
                    Ad Performance Audit
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/challenge-optin" className="cursor-pointer">
                    Client Growth Challenge
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href={PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    Personal Growth Portal
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="#faq" className="cursor-pointer">
                    FAQ
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              className="rounded-full shadow-lg shadow-primary/20"
              asChild
            >
              <a href="/growth-audit">Growth Audit</a>
            </Button>
          </nav>

          {/* Mobile / Tablet Nav */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] sm:w-[400px] overflow-y-auto"
            >
              <nav className="flex flex-col gap-4 mt-8 pb-8">
                <SheetClose asChild>
                  <a
                    href="#about"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    About Us
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href="#process"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Our Process
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href="/accelerator-optin"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Accelerator
                  </a>
                </SheetClose>

                <div className="flex flex-col gap-2">
                  <span className="text-lg font-medium text-foreground">
                    Services
                  </span>
                  <SheetClose asChild>
                    <a
                      href={LEAD_GEN_OFFER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Lead Gen
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={AUTOMATION_OFFER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Automations
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={LEADERSHIP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Leadership Training
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="#packages-integrated"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Integrated Packages
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="#addons-creative"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Add-On: AI Creatives
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="#addons-social"
                      className="pl-4 text-base font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Add-On: Social Media
                    </a>
                  </SheetClose>
                </div>

                <SheetClose asChild>
                  <a
                    href="#saas"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Growth App
                  </a>
                </SheetClose>

                <SheetClose asChild>
                  <a
                    href="#testimonials"
                    className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                  >
                    Testimonials
                  </a>
                </SheetClose>
                <div className="flex flex-col gap-2 mt-2 border-t border-border/50 pt-4">
                  <span className="text-sm font-bold text-foreground uppercase tracking-wider">
                    Resources
                  </span>
                  <SheetClose asChild>
                    <a
                      href="/diagnostic"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth Diagnostic
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/growth-audit"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth Audit
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/roadmap-optin"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Growth Roadmap
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/ad-audit-optin"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Ad Performance Audit
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="/challenge-optin"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Client Growth Challenge
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href={PORTAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      Personal Growth Portal
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="#faq"
                      className="text-lg font-medium transition-colors hover:text-primary text-muted-foreground"
                    >
                      FAQ
                    </a>
                  </SheetClose>
                </div>
                <SheetClose asChild>
                  <Button className="mt-4 w-full rounded-full" asChild>
                    <a href="/growth-audit">Growth Audit</a>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-secondary text-secondary-foreground pt-16 pb-24 md:py-16 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <Link
                to="/"
                className="flex items-center gap-2 font-bold text-xl tracking-tight text-white"
              >
                <img
                  src="https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/67904b84070992864853177f.png"
                  alt="Growth Monster"
                  className="w-10 h-10 object-contain"
                />
                GROWTH<span className="text-primary">MONSTER</span>
              </Link>
              <p className="text-secondary-foreground/70 text-sm leading-relaxed">
                Your dedicated partner for profitable, scalable, data-driven
                growth using ethical automation and proven strategies.
              </p>
              <div className="pt-4 border-t border-border/20">
                <h4 className="text-sm font-semibold text-white mb-3">
                  A Proud Supporter of PlanetWild.com
                </h4>
                <p className="text-xs text-secondary-foreground/70 mb-3">
                  Join today and use code{" "}
                  <strong className="text-primary font-mono bg-background/50 px-1 py-0.5 rounded">
                    MZ3JXK
                  </strong>{" "}
                  to plant additional trees.
                </p>
                <a
                  href={PLANETWILD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mb-3 bg-white p-2 rounded-lg hover:bg-white/90 transition-colors"
                >
                  <img
                    src="https://vibe.filesafe.space/1778784211345089200/attachments/44edf68a-7f0a-47c3-81d1-476f54485b84.png"
                    alt="PlanetWild"
                    className="h-10 object-contain"
                  />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm text-secondary-foreground/70">
                <li>
                  <a
                    href="#about"
                    className="hover:text-primary transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="hover:text-primary transition-colors"
                  >
                    Our Process
                  </a>
                </li>
                <li>
                  <a
                    href="/accelerator-optin"
                    className="hover:text-primary transition-colors"
                  >
                    Accelerator
                  </a>
                </li>
                <li>
                  <a
                    href="#packages-integrated"
                    className="hover:text-primary transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#saas"
                    className="hover:text-primary transition-colors"
                  >
                    Growth App
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">
                Resources
              </h3>
              <ul className="space-y-3 text-sm text-secondary-foreground/70">
                <li>
                  <a
                    href="/diagnostic"
                    className="hover:text-primary transition-colors"
                  >
                    Growth Diagnostic
                  </a>
                </li>
                <li>
                  <a
                    href="/growth-audit"
                    className="hover:text-primary transition-colors"
                  >
                    Growth Audit
                  </a>
                </li>
                <li>
                  <a
                    href="/roadmap-optin"
                    className="hover:text-primary transition-colors"
                  >
                    Growth Roadmap
                  </a>
                </li>
                <li>
                  <a
                    href="/ad-audit-optin"
                    className="hover:text-primary transition-colors"
                  >
                    Ad Performance Audit
                  </a>
                </li>
                <li>
                  <a
                    href={CHALLENGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    5 Day Challenge
                  </a>
                </li>
                <li>
                  <a
                    href={PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Personal Growth Portal
                  </a>
                </li>
                <li>
                  <a
                    href="#roi-calculator"
                    className="hover:text-primary transition-colors"
                  >
                    ROI Calculator
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className="hover:text-primary transition-colors"
                  >
                    Testimonials
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-primary transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">
                Contact Us
              </h3>
              <div className="space-y-4 text-sm text-secondary-foreground/70">
                <div className="flex gap-4 pt-1">
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-xs text-secondary-foreground/50 space-y-6">
            <p className="max-w-4xl mx-auto leading-relaxed text-center">
              All third-party trademarks (including logos and icons) referenced
              by Growth Monster remain the property of their respective owners.
              Unless specifically identified as such, Growth Monster's use of
              third-party trademarks does not indicate any relationship,
              sponsorship, or endorsement between Growth Monster and the owners
              of these trademarks. Any references by Growth Monster to
              third-party trademarks is to identify the corresponding
              third-party goods and/or services and shall be considered
              nominative fair use under the trademark law.{" "}
              <strong className="block mt-2 font-normal">
                *Growth Monster may receive affiliate commissions for products
                or services recommended on this page.*
              </strong>
            </p>
            <p className="max-w-4xl mx-auto leading-relaxed text-center italic">
              We acknowledge the Traditional Custodians of the lands we live on.
              We pay our respects to all Elders, past and present, of all
              Aboriginal and Torres Strait Islander nations.
            </p>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
                Made with <span className="text-red-500 text-lg">❤️</span>
                <span className="inline-flex gap-1.5 ml-1 text-lg">
                  <span title="Australia">🇦🇺</span>
                  <span title="Philippines">🇵🇭</span>
                  <span title="India">🇮🇳</span>
                </span>
              </p>
              <p className="text-center md:text-right">
                © {new Date().getFullYear()} Growth Monster. All Rights
                Reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
