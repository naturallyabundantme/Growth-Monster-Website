import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Faq = () => {
  return (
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
              growth engines. We move away from marketing guesswork and focus on
              a structured process: deep market research, strategic asset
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
              model for businesses who are generating $100k+ per month. Instead
              of standard retainers, we charge a % commission per sale generated
              through our strategies and systems. It aligns our success directly
              with your revenue growth. We manage the marketing and you manage
              the sales process with our support and guidance.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border-border/50">
            <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
              Do I need to sign a long-term contract?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed text-base">
              Our standard Growth Packages are month-to-month because we believe
              in earning your business every 30 days. However, we typically
              recommend a minimum 3-month commitment to allow sufficient time
              for data collection, testing, and optimisation.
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
              directly to your actual sales, completely aligning our incentives.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-7" className="border-border/50">
            <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
              What happens to the assets if we stop working together?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed text-base">
              You own everything. The ad accounts, the CRM data, the funnels,
              and the creatives are entirely yours. We build the growth machine
              inside your business ecosystem, not ours, ensuring you retain all
              the equity we build together.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-8" className="border-border/50">
            <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
              What if I don't see results right away?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed text-base">
              We focus on building a sustainable ecosystem, not just quick
              flashes in the pan. While we often see initial traction within the
              first 30 days, we recommend a 90-day mindset to properly test,
              optimize, and scale campaigns based on statistically significant
              data.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-9" className="border-border/50">
            <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
              Do I need a large ad budget to get started?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed text-base">
              Not necessarily. While higher budgets allow for faster data
              collection and scaling, we can start with as little as $30-$50/day
              on Meta to rigorously test creatives and audiences before scaling
              what is proven to work.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-10" className="border-border/50">
            <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">
              Who handles the creative and ad copy?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed text-base">
              Depending on your plan or add-ons selected we handle the creatives
              and copy. Otherwise you will need to provide all the copy and
              creatives required to build out the campaign. Don't worry though
              as we are here to help guide you through what and when each
              creative asset is required.{" "}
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
  );
};
