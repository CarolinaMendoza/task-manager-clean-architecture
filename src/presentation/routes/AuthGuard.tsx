"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { tokenStorage } from "@/infrastructure/auth/tokenStorage";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const token = tokenStorage.get();

  useEffect(() => {
    if (!token) router.replace("/login");
  }, [token, router]);

  // Si no hay token, no renderizamos nada (evita parpadeo)
  if (!token) return null;

  return <>{children}</>;
}
