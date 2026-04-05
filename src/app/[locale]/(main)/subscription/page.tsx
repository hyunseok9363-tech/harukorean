"use client";

import { useTranslations } from "next-intl";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard } from "lucide-react";

export default function SubscriptionPage() {
  const t = useTranslations("subscription");
  const { profile } = useAuth();
  const sub = profile?.subscription;

  const statusLabel = {
    trialing: t("trial"),
    active: t("active"),
    cancelled: t("cancelled"),
    expired: t("expired"),
  };

  const statusColor = {
    trialing: "bg-blue-500",
    active: "bg-green-500",
    cancelled: "bg-yellow-500",
    expired: "bg-red-500",
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            {t("currentPlan")}
          </CardTitle>
          {sub && (
            <CardDescription>
              <Badge className={statusColor[sub.status]}>
                {statusLabel[sub.status]}
              </Badge>
              {sub.status === "trialing" && (
                <span className="ml-2 text-sm">
                  {t("trialEnds", { date: sub.trialEnd })}
                </span>
              )}
              {sub.status === "active" && sub.currentPeriodEnd && (
                <span className="ml-2 text-sm">
                  {t("renewsOn", { date: sub.currentPeriodEnd })}
                </span>
              )}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {(sub?.status === "trialing" || sub?.status === "expired") && (
            <div className="space-y-4">
              {sub.status === "expired" && (
                <p className="text-sm text-destructive">
                  {t("trialExpired")}
                </p>
              )}

              <div className="rounded-lg border p-4">
                <h3 className="font-medium mb-3">{t("features")}</h3>
                <ul className="space-y-2">
                  {[
                    t("feature1"),
                    t("feature2"),
                    t("feature3"),
                    t("feature4"),
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Button className="w-full" size="lg">
                {t("subscribeCta")}
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                {t("paypalNote")}
              </p>
            </div>
          )}

          {sub?.status === "active" && (
            <div className="space-y-4">
              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm">
                  RM {sub.amount}/{sub.currency === "MYR" ? "month" : "month"}
                </p>
              </div>
              <Button variant="outline" className="w-full">
                {t("cancelSubscription")}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
