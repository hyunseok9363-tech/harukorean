"use client";

import { ReactNode } from "react";
import { AuthContext, useAuthState } from "@/hooks/use-auth";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: ReactNode }) {
  const authState = useAuthState();

  return (
    <AuthContext.Provider value={authState}>
      {children}
      <Toaster position="top-center" />
    </AuthContext.Provider>
  );
}
