import {
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  arrayUnion,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";
import type {
  UserProfile,
  Sentence,
  DailyLesson,
  UserProgress,
  QuizAnswer,
} from "@/types";

// ===== User =====

export async function getUserProfile(
  userId: string
): Promise<UserProfile | null> {
  if (!db) return null;
  const snap = await getDoc(doc(db, "users", userId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as UserProfile;
}

export async function updateUserProfile(
  userId: string,
  data: Partial<UserProfile>
) {
  if (!db) return;
  await updateDoc(doc(db, "users", userId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

// ===== Sentences =====

export async function getSentencesByIds(
  sentenceIds: string[]
): Promise<Sentence[]> {
  if (!db) return [];
  const sentences: Sentence[] = [];
  for (const id of sentenceIds) {
    const snap = await getDoc(doc(db, "sentences", id));
    if (snap.exists()) {
      sentences.push({ id: snap.id, ...snap.data() } as Sentence);
    }
  }
  return sentences;
}

// ===== Daily Lessons =====

export async function getTodayLesson(
  level: string,
  category: string
): Promise<DailyLesson | null> {
  if (!db) return null;
  const today = new Date().toISOString().split("T")[0];
  const lessonId = `${today}_${level}_${category}`;
  const snap = await getDoc(doc(db, "dailyLessons", lessonId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as DailyLesson;
}

export async function getRecentLessons(
  level: string,
  category: string,
  count: number = 7
): Promise<DailyLesson[]> {
  if (!db) return [];
  const q = query(
    collection(db, "dailyLessons"),
    where("level", "==", level),
    where("category", "==", category),
    orderBy("date", "desc"),
    limit(count)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as DailyLesson);
}

// ===== User Progress =====

export async function getUserProgress(
  userId: string,
  lessonId: string
): Promise<UserProgress | null> {
  if (!db) return null;
  const snap = await getDoc(
    doc(db, "users", userId, "progress", lessonId)
  );
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as UserProgress;
}

export async function startLesson(userId: string, lessonId: string) {
  if (!db) return;
  const today = new Date().toISOString().split("T")[0];
  await setDoc(doc(db, "users", userId, "progress", lessonId), {
    lessonId,
    studyDate: today,
    status: "started",
    sentencesCompleted: [],
    quizStartedAt: null,
    quizCompletedAt: null,
    quizAnswers: [],
    quizScore: null,
    createdAt: serverTimestamp(),
  });
}

export async function completeSentence(
  userId: string,
  lessonId: string,
  sentenceId: string
) {
  if (!db) return;
  await updateDoc(doc(db, "users", userId, "progress", lessonId), {
    sentencesCompleted: arrayUnion(sentenceId),
  });
}

export async function submitQuiz(
  userId: string,
  lessonId: string,
  answers: QuizAnswer[]
) {
  if (!db) return;
  const score = answers.filter((a) => a.correct).length;

  await updateDoc(doc(db, "users", userId, "progress", lessonId), {
    status: "completed",
    quizCompletedAt: serverTimestamp(),
    quizAnswers: answers,
    quizScore: score,
  });

  // streak 업데이트
  const userProfile = await getUserProfile(userId);
  if (!userProfile) return;

  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000)
    .toISOString()
    .split("T")[0];

  let newStreak = 1;
  if (userProfile.lastStudyDate === yesterday) {
    newStreak = userProfile.streakCount + 1;
  } else if (userProfile.lastStudyDate === today) {
    newStreak = userProfile.streakCount;
  }

  await updateUserProfile(userId, {
    lastStudyDate: today,
    streakCount: newStreak,
    longestStreak: Math.max(newStreak, userProfile.longestStreak),
    totalQuizzesCompleted: userProfile.totalQuizzesCompleted + 1,
    totalSentencesLearned: userProfile.totalSentencesLearned + 10,
  });
}

export async function getProgressHistory(
  userId: string,
  days: number = 30
): Promise<UserProgress[]> {
  if (!db) return [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  const startStr = startDate.toISOString().split("T")[0];

  const q = query(
    collection(db, "users", userId, "progress"),
    where("studyDate", ">=", startStr),
    orderBy("studyDate", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as UserProgress);
}
