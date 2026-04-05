"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { User } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { onAuthChange } from "@/lib/firebase/auth";
import { db } from "@/lib/firebase/config";
import { getUserProfile } from "@/lib/firebase/firestore";
import type { UserProfile } from "@/types";

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  refreshProfile: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

async function ensureProfile(firebaseUser: User): Promise<UserProfile | null> {
  let p = await getUserProfile(firebaseUser.uid);
  if (p) return p;

  // 프로필이 없으면 자동 생성
  if (!db) return null;
  const now = new Date();
  const trialEnd = new Date(now);
  trialEnd.setDate(trialEnd.getDate() + 5);

  const newProfile = {
    email: firebaseUser.email || "",
    displayName:
      firebaseUser.displayName ||
      firebaseUser.email?.split("@")[0] ||
      "Learner",
    preferredLanguage: "en",
    currentLevel: "beginner",
    preferredCategory: "daily",
    streakCount: 0,
    longestStreak: 0,
    lastStudyDate: null,
    totalSentencesLearned: 0,
    totalQuizzesCompleted: 0,
    subscription: {
      status: "trialing",
      trialStart: now.toISOString().split("T")[0],
      trialEnd: trialEnd.toISOString().split("T")[0],
      paypalSubscriptionId: null,
      currentPeriodStart: null,
      currentPeriodEnd: null,
      amount: 20.0,
      currency: "MYR",
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(db, "users", firebaseUser.uid), newProfile);
  p = await getUserProfile(firebaseUser.uid);
  return p;
}

export function useAuthState() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    if (user) {
      const p = await getUserProfile(user.uid);
      setProfile(p);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const p = await ensureProfile(firebaseUser);
        setProfile(p);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return { user, profile, loading, refreshProfile };
}
