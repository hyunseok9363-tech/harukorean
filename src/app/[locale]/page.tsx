import { useTranslations } from "next-intl";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { SampleSentence } from "@/components/landing/sample-sentence";
import { PricingCard } from "@/components/landing/pricing-card";
import { CtaSection } from "@/components/landing/cta-section";
import { Link } from "@/i18n/navigation";

export default function LandingPage() {
  const t = useTranslations("landing");
  const ct = useTranslations("common");

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <SampleSentence />
        <section className="py-20 px-4 bg-muted/50">
          <div className="container mx-auto max-w-lg">
            <h2 className="text-3xl font-bold text-center mb-10">
              {t("pricingTitle")}
            </h2>
            <PricingCard />
          </div>
        </section>
        <CtaSection />
      </main>
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Brand */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-2">
                {ct("appName")}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("footerAbout")}
              </p>
            </div>
            {/* Product links */}
            <div>
              <h4 className="font-medium mb-3 text-sm">{t("footerProduct")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/signup" className="hover:text-foreground transition-colors">
                    {t("trialCta")}
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-foreground transition-colors">
                    {ct("login")}
                  </Link>
                </li>
              </ul>
            </div>
            {/* Support links */}
            <div>
              <h4 className="font-medium mb-3 text-sm">{t("footerSupport")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    {t("footerContact")}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    {t("footerTerms")}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    {t("footerPrivacy")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Haru Korean. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
