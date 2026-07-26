"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useSession, signOut as authSignOut } from "@/lib/auth-client";
import { api, clearTokenCache } from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { data: session, isPending: sessionLoading } = useSession();
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState(null);

  const refreshProfile = useCallback(async () => {
    if (!session?.user) {
      setProfile(null);
      setProfileLoading(false);
      return;
    }
    setProfileLoading(true);
    setProfileError(null);
    try {
      const data = await api.get("/users/me/profile");
      setProfile(data);
    } catch (err) {
      // 404 here means: signed in with Better Auth, but hasn't finished
      // choosing a role yet — normal right after Google sign-in.
      setProfile(null);
      setProfileError(err);
    } finally {
      setProfileLoading(false);
    }
  }, [session?.user]);

  useEffect(() => {
    if (sessionLoading) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: refetch app profile when auth session changes
    refreshProfile();
  }, [sessionLoading, refreshProfile]);

  const logout = useCallback(async () => {
    await authSignOut();
    clearTokenCache();
    setProfile(null);
  }, []);

  const value = {
    user: session?.user || null,
    profile,
    role: profile?.role || null,
    credits: profile?.credits ?? 0,
    isAuthenticated: !!session?.user,
    needsOnboarding: !!session?.user && !profileLoading && !profile,
    loading: sessionLoading || profileLoading,
    refreshProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
