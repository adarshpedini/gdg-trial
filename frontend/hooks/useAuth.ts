"use client";

import { useState } from "react";
import type { AuthUser } from "@/types";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);

  function login(name: string) {
    const trimmedName = name.trim();
    if (!trimmedName) {
      throw new Error("A name is required to sign in.");
    }

    setUser({ name: trimmedName });
  }

  function logout() {
    setUser(null);
  }

  return {
    isAuthenticated: user !== null,
    login,
    logout,
    user,
  };
}
