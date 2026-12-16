"use client";
import { createContext, useContext } from "react";
import { authClient } from "@/lib/auth-client";
import { api, clearToken } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";

const AuthContext = createContext(null);

/**
 * Identity comes from the Better Auth session. Role + Premium come from the server
 * (/users/me), because that is what the API enforces. `loading` stays true until BOTH are
 * known, so reloading a private page never bounces a logged-in user to the login page.
 */
export function AuthProvider({ children }) {
  const { data: session, isPending } = authClient.useSession();
  const email = session?.user?.email ?? null;

  const profileState = useAsync(() => (email ? api("/users/me", { auth: true }) : Promise.resolve(null)), [email]);
  const profile = profileState.data;
  const loading = isPending || (!!email && profileState.loading);
  const user = email ? { ...session.user, ...(profile || {}), photoURL: profile?.photoURL ?? session.user.image ?? "" } : null;

  const logout = async () => {
    await authClient.signOut();
    clearToken();
  };

  const value = {
    user,
    role: profile?.role ?? "user",
    isPremium: !!profile?.isPremium,
    loading,
    refresh: profileState.reload,
    logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
