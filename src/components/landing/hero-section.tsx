"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const t = useTranslations("landing");
  const ct = useTranslations("common");
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden py-20 md:py-32 px-4">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-primary/2 to-transparent" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background px-4 py-1.5 text-sm text-muted-foreground shadow-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>10 sentences, 3 quizzes, every day</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight whitespace-pre-line mb-6">
          {t("heroTitle")}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          {t("heroSubtitle")}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {user ? (
            <Button size="lg" asChild>
              <Link href="/dashboard">
                {ct("continueLearning")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          ) : (
            <>
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link href="/signup">
                  {t("trialCta")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link href="/login">{ct("login")}</Link>
              </Button>
            </>
          )}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 md:gap-8 max-w-md mx-auto text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary">10</div>
            <div className="text-xs md:text-sm text-muted-foreground mt-1">Daily Sentences</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary">3</div>
            <div className="text-xs md:text-sm text-muted-foreground mt-1">Daily Quizzes</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-primary">3</div>
            <div className="text-xs md:text-sm text-muted-foreground mt-1">Languages</div>
          </div>
        </div>
      </div>
    </section>
  );
}
