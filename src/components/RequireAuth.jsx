"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { PageLoader } from "@/components/ui/kit";
import { loginUrl } from "@/lib/utils";

/**
 * Private route guard.
 * - while the session + profile load: spinner (NEVER redirect, so a reload keeps you on the page)
 * - not logged in: go to login, then come back to the same page
 * - wrong role: friendly "no access" screen
 */
export default function RequireAuth({ roles, children }) {
  const { user, role, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.replace(loginUrl(pathname));
  }, [loading, user, pathname, router]);

  if (loading || !user) return <PageLoader label="Checking your session..." />;

  if (roles && !roles.includes(role)) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-md flex-col items-center justify-center text-center">
        <span className="mb-4 rounded-2xl bg-err-bg p-4 text-err-fg"><ShieldAlert size={32} /></span>
        <h1 className="text-xl font-bold">You do not have access</h1>
        <p className="mt-2 text-sm text-muted">This page is only for {roles.join(" / ")} accounts.</p>
        <Link href="/dashboard" className="btn btn-primary mt-6">Back to dashboard</Link>
      </div>
    );
  }
  return children;
}
