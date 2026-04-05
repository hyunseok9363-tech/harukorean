"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useAuth } from "@/hooks/use-auth";
import {
  getTodayLesson,
  getSentencesByIds,
  getUserProgress,
  startLesson,
  completeSentence,
} from "@/lib/firebase/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Check, HelpCircle } from "lucide-react";
import type { DailyLesson, Sentence, UserProgress, Locale } from "@/types";

export default function LessonPage() {
  const t = useTranslations("lesson");
  const ct = useTranslations("common");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { user, profile } = useAuth();

  const [lesson, setLesson] = useState<DailyLesson | null>(null);
  const [sentences, setSentences] = useState<Sentence[]>([]);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user || !profile) return;
      const l = await getTodayLesson(
        profile.currentLevel,
        profile.preferredCategory
      );
      if (l) {
        const s = await getSentencesByIds(l.sentenceIds);
        const p = await getUserProgress(user.uid, l.id);
        setLesson(l);
        setSentences(s);
        setProgress(p);
        if (!p) {
          await startLesson(user.uid, l.id);
        }
      }
      setLoading(false);
    }
    load();
  }, [user, profile]);

  if (loading) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!lesson || sentences.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No lesson available today.</p>
      </div>
    );
  }

  const sentence = sentences[currentIndex];
  const completed = progress?.sentencesCompleted || [];
  const isCurrentCompleted = completed.includes(sentence?.id);
  const allCompleted = completed.length >= sentences.length;

  const handleComplete = async () => {
    if (!user || !lesson || !sentence || isCurrentCompleted) return;
    await completeSentence(user.uid, lesson.id, sentence.id);
    setProgress((prev) =>
      prev
        ? {
            ...prev,
            sentencesCompleted: [...prev.sentencesCompleted, sentence.id],
          }
        : prev
    );
  };

  const localeKey = locale === "zh-CN" ? "zh-CN" : locale;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <Badge variant="secondary">
          {t("sentence", {
            current: currentIndex + 1,
            total: sentences.length,
          })}
        </Badge>
      </div>

      <Progress value={(completed.length / sentences.length) * 100} />

      {sentence && (
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="text-center space-y-2">
              <p className="text-3xl md:text-4xl font-bold">
                {sentence.korean}
              </p>
              <p className="text-lg text-muted-foreground">
                {sentence.romanization}
              </p>
            </div>

            <div className="rounded-lg bg-muted p-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">
                {t("meaning")}
              </p>
              <p className="text-lg font-medium">
                {sentence.translations[localeKey]}
              </p>
            </div>

            {expanded && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                <div className="rounded-lg border p-4">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    {t("context")}
                  </p>
                  <p className="text-sm">{sentence.contexts[localeKey]}</p>
                </div>
                {sentence.grammarTips[localeKey] && (
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <p className="text-sm font-medium text-primary mb-1">
                      {t("grammarTip")}
                    </p>
                    <p className="text-sm">
                      {sentence.grammarTips[localeKey]}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Less" : "More details"}
              </Button>

              {!isCurrentCompleted && (
                <Button onClick={handleComplete}>
                  <Check className="mr-2 h-4 w-4" />
                  {t("markComplete")}
                </Button>
              )}
              {isCurrentCompleted && (
                <Badge variant="default" className="bg-green-500">
                  <Check className="mr-1 h-3 w-3" /> Completed
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => {
            setCurrentIndex((i) => Math.max(0, i - 1));
            setExpanded(false);
          }}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          {ct("previous")}
        </Button>

        {currentIndex === sentences.length - 1 && allCompleted ? (
          <Button onClick={() => router.push("/quiz")}>
            <HelpCircle className="mr-2 h-4 w-4" />
            {t("goToQuiz")}
          </Button>
        ) : (
          <Button
            variant="outline"
            onClick={() => {
              setCurrentIndex((i) => Math.min(sentences.length - 1, i + 1));
              setExpanded(false);
            }}
            disabled={currentIndex === sentences.length - 1}
          >
            {ct("next")}
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
