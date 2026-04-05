"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAuth } from "@/hooks/use-auth";
import { getTodayLesson, getUserProgress } from "@/lib/firebase/firestore";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  Flame,
  Trophy,
  Target,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import type { DailyLesson, UserProgress as UserProgressType } from "@/types";

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const ct = useTranslations("common");
  const { user, profile } = useAuth();
  const [lesson, setLesson] = useState<DailyLesson | null>(null);
  const [progress, setProgress] = useState<UserProgressType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user || !profile) return;
      const l = await getTodayLesson(
        profile.currentLevel,
        profile.preferredCategory
      );
      if (l) {
        const p = await getUserProgress(user.uid, l.id);
        setProgress(p);
      }
      setLesson(l);
      setLoading(false);
    }
    load();
  }, [user, profile]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-48" />
      </div>
    );
  }

  const sentencesCompleted = progress?.sentencesCompleted.length || 0;
  const isCompleted = progress?.status === "completed";
  const trialDaysLeft = profile?.subscription
    ? Math.max(
        0,
        Math.ceil(
          (new Date(profile.subscription.trialEnd).getTime() -
            Date.now()) /
            86400000
        )
      )
    : 0;
  const isTrial = profile?.subscription?.status === "trialing";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        {t("greeting", { name: profile?.displayName || "" })}
      </h1>

      {isTrial && trialDaysLeft > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 p-4">
          <AlertCircle className="h-5 w-5 text-primary shrink-0" />
          <span className="text-sm">
            {t("trialRemaining", { days: trialDaysLeft })}
          </span>
          <Button size="sm" variant="outline" className="ml-auto" asChild>
            <Link href="/subscription">{t("subscribeNow")}</Link>
          </Button>
        </div>
      )}

      <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 pt-5 pb-4">
            <div className="rounded-lg bg-orange-100 p-2.5">
              <Flame className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <p className="text-xl font-bold">{profile?.streakCount || 0}</p>
              <p className="text-xs text-muted-foreground">{t("streak")}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-5 pb-4">
            <div className="rounded-lg bg-blue-100 p-2.5">
              <BookOpen className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-xl font-bold">
                {profile?.totalSentencesLearned || 0}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("totalSentences")}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-2 md:col-span-1">
          <CardContent className="flex items-center gap-3 pt-5 pb-4">
            <div className="rounded-lg bg-green-100 p-2.5">
              <Target className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-xl font-bold">
                {profile?.totalQuizzesCompleted || 0}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("quizAverage")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            {t("todayLesson")}
          </CardTitle>
          <CardDescription>
            {isCompleted
              ? t("completed")
              : sentencesCompleted > 0
                ? t("inProgress", { count: sentencesCompleted })
                : t("notStarted")}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={(sentencesCompleted / 10) * 100} />
          {lesson ? (
            <Button asChild>
              <Link href="/lesson">
                {isCompleted
                  ? ct("continueLearning")
                  : sentencesCompleted > 0
                    ? ct("continueLearning")
                    : ct("startLearning")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          ) : (
            <p className="text-sm text-muted-foreground">
              No lesson available for today yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
