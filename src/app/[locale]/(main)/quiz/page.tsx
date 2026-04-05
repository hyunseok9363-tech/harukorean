"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useAuth } from "@/hooks/use-auth";
import {
  getTodayLesson,
  getUserProgress,
  submitQuiz,
} from "@/lib/firebase/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import type { Quiz, QuizAnswer, Locale } from "@/types";

export default function QuizPage() {
  const t = useTranslations("quiz");
  const ct = useTranslations("common");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { user, profile } = useAuth();

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [loading, setLoading] = useState(true);
  const [alreadyDone, setAlreadyDone] = useState(false);
  const [lessonId, setLessonId] = useState("");

  useEffect(() => {
    async function load() {
      if (!user || !profile) return;
      const lesson = await getTodayLesson(
        profile.currentLevel,
        profile.preferredCategory
      );
      if (lesson) {
        const p = await getUserProgress(user.uid, lesson.id);
        if (p?.status === "completed") {
          setAlreadyDone(true);
        }
        setQuizzes(lesson.quizzes);
        setLessonId(lesson.id);
      }
      setLoading(false);
    }
    load();
  }, [user, profile]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (alreadyDone) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <p className="text-lg text-muted-foreground mb-4">
          {t("alreadyCompleted")}
        </p>
        <Button onClick={() => router.push("/dashboard")}>
          {t("backToDashboard")}
        </Button>
      </div>
    );
  }

  if (quizzes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No quiz available.</p>
      </div>
    );
  }

  const quiz = quizzes[currentIndex];
  const localeKey = locale === "zh-CN" ? "zh-CN" : locale;
  const isLast = currentIndex === quizzes.length - 1;

  const handleSelect = (optionId: string) => {
    if (answered) return;
    setSelected(optionId);
    setAnswered(true);

    const answer: QuizAnswer = {
      quizId: quiz.id,
      selected: optionId,
      correct: optionId === quiz.correctOptionId,
    };
    setAnswers((prev) => [...prev, answer]);
  };

  const handleNext = async () => {
    if (isLast) {
      if (user) {
        const finalAnswers = answers;
        await submitQuiz(user.uid, lessonId, finalAnswers);
      }
      const score = answers.filter((a) => a.correct).length;
      router.push(`/quiz/result?score=${score}&total=${quizzes.length}`);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <Badge variant="secondary">
          {t("question", {
            current: currentIndex + 1,
            total: quizzes.length,
          })}
        </Badge>
      </div>

      <Progress
        value={((currentIndex + (answered ? 1 : 0)) / quizzes.length) * 100}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {quiz.questionText[localeKey]}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {quiz.options.map((option) => {
            const isCorrect = option.id === quiz.correctOptionId;
            const isSelected = option.id === selected;

            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                disabled={answered}
                className={cn(
                  "w-full rounded-lg border p-4 text-left transition-colors",
                  !answered && "hover:bg-accent cursor-pointer",
                  answered && isCorrect && "border-green-500 bg-green-50",
                  answered &&
                    isSelected &&
                    !isCorrect &&
                    "border-red-500 bg-red-50",
                  answered && !isSelected && !isCorrect && "opacity-50"
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-medium mr-2">
                      {option.id.toUpperCase()}.
                    </span>
                    <span>{option.text.ko}</span>
                    <span className="text-muted-foreground ml-2">
                      - {option.text[localeKey]}
                    </span>
                  </div>
                  {answered && isCorrect && (
                    <Check className="h-5 w-5 text-green-500" />
                  )}
                  {answered && isSelected && !isCorrect && (
                    <X className="h-5 w-5 text-red-500" />
                  )}
                </div>
              </button>
            );
          })}

          {answered && quiz.explanation[localeKey] && (
            <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-4">
              <p className="text-sm font-medium text-primary mb-1">
                {t("explanation")}
              </p>
              <p className="text-sm">{quiz.explanation[localeKey]}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {answered && (
        <div className="flex justify-end">
          <Button onClick={handleNext}>
            {isLast ? t("seeResults") : t("nextQuestion")}
          </Button>
        </div>
      )}
    </div>
  );
}
