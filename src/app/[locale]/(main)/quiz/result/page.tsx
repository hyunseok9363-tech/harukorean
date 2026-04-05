"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, ArrowRight } from "lucide-react";

export default function QuizResultPage() {
  const t = useTranslations("quiz");
  const searchParams = useSearchParams();
  const score = parseInt(searchParams.get("score") || "0");
  const total = parseInt(searchParams.get("total") || "3");

  const getMessage = () => {
    if (score === total) return t("perfect");
    if (score >= total * 0.66) return t("great");
    return t("good");
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto mb-4 rounded-full bg-primary/10 p-4">
            <Trophy className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-2xl">{t("resultTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <p className="text-4xl font-bold text-primary">
              {score}/{total}
            </p>
            <p className="text-muted-foreground mt-2">{getMessage()}</p>
          </div>

          <div className="flex flex-col gap-3">
            <Button asChild>
              <Link href="/dashboard">
                {t("backToDashboard")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
