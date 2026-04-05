"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, HelpCircle, Globe } from "lucide-react";

export function FeaturesSection() {
  const t = useTranslations("landing");

  const features = [
    {
      icon: BookOpen,
      title: t("feature1Title"),
      description: t("feature1Desc"),
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: HelpCircle,
      title: t("feature2Title"),
      description: t("feature2Desc"),
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Globe,
      title: t("feature3Title"),
      description: t("feature3Desc"),
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <Card key={i} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className={`mb-4 inline-flex rounded-lg p-3 ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
