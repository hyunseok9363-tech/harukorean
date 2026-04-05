"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Volume2, MessageCircle } from "lucide-react";

export function SampleSentence() {
  const t = useTranslations("landing");

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-3xl font-bold text-center mb-4">
          {t("sampleTitle")}
        </h2>
        <p className="text-muted-foreground text-center mb-8 text-sm">
          Here&apos;s what a typical lesson card looks like
        </p>
        <Card className="overflow-hidden shadow-lg border-0">
          <div className="h-1.5 bg-gradient-to-r from-primary to-primary/60" />
          <CardContent className="pt-8 pb-6 space-y-6">
            {/* Korean text */}
            <div className="text-center space-y-2">
              <p className="text-4xl md:text-5xl font-bold tracking-wide">
                {t("sampleKorean")}
              </p>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Volume2 className="h-4 w-4" />
                <p className="text-lg">{t("sampleRomanization")}</p>
              </div>
            </div>

            {/* Translation */}
            <div className="rounded-lg bg-primary/5 border border-primary/10 p-4 text-center">
              <p className="text-lg font-medium">{t("sampleMeaning")}</p>
            </div>

            {/* Context */}
            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                  When to use
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("sampleContext")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
