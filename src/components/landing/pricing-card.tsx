"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";

export function PricingCard() {
  const t = useTranslations("landing");
  const st = useTranslations("subscription");

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
      <CardHeader className="text-center">
        <Badge variant="secondary" className="w-fit mx-auto mb-2">
          {t("pricingFree")}
        </Badge>
        <CardTitle className="text-3xl">{t("pricingPaid")}</CardTitle>
        <CardDescription>{t("pricingFreeDesc")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {[
            st("feature1"),
            st("feature2"),
            st("feature3"),
            st("feature4"),
          ].map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-primary shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full" size="lg" asChild>
          <Link href="/signup">
            {t("trialCta")}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
