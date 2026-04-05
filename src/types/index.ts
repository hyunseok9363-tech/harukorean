import { Timestamp } from "firebase/firestore";

// ===== 공통 타입 =====

export type Locale = "en" | "ms" | "zh-CN";
export type UserLevel = "beginner" | "intermediate";
export type Category = "travel" | "daily" | "business";
export type SubscriptionStatus =
  | "trialing"
  | "active"
  | "cancelled"
  | "expired";
export type ProgressStatus = "started" | "completed";
export type QuizType =
  | "korean_to_translation"
  | "translation_to_korean"
  | "fill_in_blank";

// ===== 다국어 텍스트 =====

export interface LocalizedText {
  en: string;
  ms: string;
  "zh-CN": string;
}

// ===== Sentence (문장) =====

export interface Sentence {
  id: string;
  korean: string;
  romanization: string;
  translations: LocalizedText;
  contexts: LocalizedText;
  grammarTips: LocalizedText;
  category: Category;
  level: UserLevel;
  difficultyOrder: number;
  isActive: boolean;
  createdAt: Timestamp;
}

// ===== Quiz (퀴즈) =====

export interface QuizOption {
  id: string; // "a" | "b" | "c" | "d"
  text: LocalizedText & { ko: string };
}

export interface Quiz {
  id: string;
  type: QuizType;
  questionSentenceId: string;
  questionText: LocalizedText;
  options: QuizOption[];
  correctOptionId: string;
  explanation: LocalizedText;
}

// ===== Daily Lesson (일일 레슨) =====

export interface DailyLesson {
  id: string; // "2026-02-21_beginner_daily"
  date: string;
  level: UserLevel;
  category: Category;
  sentenceIds: string[];
  quizzes: Quiz[];
  createdAt: Timestamp;
}

// ===== User (유저) =====

export interface UserSubscription {
  status: SubscriptionStatus;
  trialStart: string;
  trialEnd: string;
  paypalSubscriptionId: string | null;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  amount: number;
  currency: string;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  preferredLanguage: Locale;
  currentLevel: UserLevel;
  preferredCategory: Category;
  streakCount: number;
  longestStreak: number;
  lastStudyDate: string | null;
  totalSentencesLearned: number;
  totalQuizzesCompleted: number;
  subscription: UserSubscription;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ===== User Progress (학습 기록) =====

export interface QuizAnswer {
  quizId: string;
  selected: string;
  correct: boolean;
}

export interface UserProgress {
  id: string;
  lessonId: string;
  studyDate: string;
  status: ProgressStatus;
  sentencesCompleted: string[];
  quizStartedAt: Timestamp | null;
  quizCompletedAt: Timestamp | null;
  quizAnswers: QuizAnswer[];
  quizScore: number | null;
  createdAt: Timestamp;
}
