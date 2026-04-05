"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useAuth } from "@/hooks/use-auth";
import { getProgressHistory } from "@/lib/firebase/firestore";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Calendar, Trophy, Target, BookOpen } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { UserProgress } from "@/types";

export default function ProgressPage() {
  const t = useTranslations("progress");
  const ct = useTranslations("common");
  const { user, profile } = useAuth();
  const [history, setHistory] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user) return;
      const h = await getProgressHistory(user.uid, 30);
      setHistory(h);
      setLoading(false);
    }
    load();
  }, [user]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-64" />
        <Skeleton className="h-48" />
      </div>
    );
  }

  const completedDays = history.filter((h) => h.status === "completed").length;
  const quizzesWithScore = history.filter((h) => h.quizScore !== null);
  const avgScore =
    quizzesWithScore.length > 0
      ? (
          quizzesWithScore.reduce((sum, h) => sum + (h.quizScore || 0), 0) /
          quizzesWithScore.length
        ).toFixed(1)
      : "0";

  // Build chart data from last 7 days
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split("T")[0];
    const dayNames = [
      ct("sun"),
      ct("mon"),
      ct("tue"),
      ct("wed"),
      ct("thu"),
      ct("fri"),
      ct("sat"),
    ];
    const entry = history.find((h) => h.studyDate === dateStr);
    return {
      day: dayNames[date.getDay()],
      score: entry?.quizScore ?? 0,
      date: dateStr,
    };
  });

  // Build 30-day calendar data
  const calendarDays = Array.from({ length: 30 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const dateStr = date.toISOString().split("T")[0];
    const entry = history.find((h) => h.studyDate === dateStr);
    return {
      date,
      dateStr,
      studied: !!entry,
      score: entry?.quizScore ?? null,
      completed: entry?.status === "completed",
    };
  });

  // Calculate first day offset for calendar alignment
  const firstDayOfWeek = calendarDays[0].date.getDay();
  const weekDays = [
    ct("sun"),
    ct("mon"),
    ct("tue"),
    ct("wed"),
    ct("thu"),
    ct("fri"),
    ct("sat"),
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      {/* Stats cards */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 pt-5 pb-4">
            <div className="rounded-lg bg-blue-100 p-2.5">
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-xl font-bold">{completedDays}</p>
              <p className="text-xs text-muted-foreground">
                {t("totalDaysStudied")}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 pt-5 pb-4">
            <div className="rounded-lg bg-orange-100 p-2.5">
              <Flame className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <p className="text-xl font-bold">
                {profile?.streakCount || 0}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("currentStreak")}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 pt-5 pb-4">
            <div className="rounded-lg bg-purple-100 p-2.5">
              <Trophy className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-xl font-bold">
                {profile?.longestStreak || 0}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("longestStreak")}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 pt-5 pb-4">
            <div className="rounded-lg bg-green-100 p-2.5">
              <Target className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-xl font-bold">{avgScore}/3</p>
              <p className="text-xs text-muted-foreground">
                {t("averageScore")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Total sentences */}
      <Card>
        <CardContent className="flex items-center gap-4 pt-6">
          <div className="rounded-lg bg-indigo-100 p-3">
            <BookOpen className="h-6 w-6 text-indigo-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {profile?.totalSentencesLearned || 0}
            </p>
            <p className="text-sm text-muted-foreground">
              {t("totalSentences")}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Weekly quiz scores chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("weeklyScores")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" fontSize={12} tickLine={false} />
                <YAxis
                  domain={[0, 3]}
                  ticks={[0, 1, 2, 3]}
                  fontSize={12}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [
                    `${value}/3`,
                    t("score"),
                  ]}
                />
                <Bar
                  dataKey="score"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Study calendar */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("studyCalendar")}</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              {t("noData")}
            </p>
          ) : (
            <div>
              {/* Weekday headers */}
              <div className="grid grid-cols-7 gap-1.5 mb-1.5">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs text-muted-foreground font-medium py-1"
                  >
                    {day}
                  </div>
                ))}
              </div>
              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1.5">
                {/* Empty cells for alignment */}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {calendarDays.map((day, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-md flex items-center justify-center text-xs font-medium transition-colors ${
                      day.completed && day.score === 3
                        ? "bg-green-500 text-white"
                        : day.completed
                          ? "bg-green-300 text-white"
                          : day.studied
                            ? "bg-primary/30 text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                    }`}
                    title={`${day.dateStr}${day.score !== null ? ` - ${day.score}/3` : ""}`}
                  >
                    {day.date.getDate()}
                  </div>
                ))}
              </div>
              {/* Legend */}
              <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-muted" />
                  <span>-</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-green-300" />
                  <span>1-2/3</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-green-500" />
                  <span>3/3</span>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
