"use client";

import { useTranslations } from "next-intl";
import { BookOpen, PenLine, BarChart3 } from "lucide-react";

export function HowItWorks() {
  const t = useTranslations("landing");

  const steps = [
    {
      step: "01",
      icon: BookOpen,
      title: t("step1Title"),
      description: t("step1Desc"),
      color: "text-blue-500",
      bg: "bg-blue-50 border-blue-200",
    },
    {
      step: "02",
      icon: PenLine,
      title: t("step2Title"),
      description: t("step2Desc"),
      color: "text-purple-500",
      bg: "bg-purple-50 border-purple-200",
    },
    {
      step: "03",
      icon: BarChart3,
      title: t("step3Title"),
      description: t("step3Desc"),
      color: "text-green-500",
      bg: "bg-green-50 border-green-200",
    },
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12">
          {t("howItWorksTitle")}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div
                className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border ${step.bg}`}
              >
                <step.icon className={`h-7 w-7 ${step.color}`} />
              </div>
              <div className="text-xs font-bold text-muted-foreground mb-1">
                {step.step}
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
