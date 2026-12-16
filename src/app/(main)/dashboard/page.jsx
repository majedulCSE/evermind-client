"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, Bookmark, Flame, PenLine, Star, ArrowRight } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatCard, PageLoader, ErrorBox, Skeleton, AccessBadge } from "@/components/ui/kit";
import { ChartCard, BarsChart } from "@/components/dashboard/charts";
import ActivityHeatmap from "@/components/dashboard/ActivityHeatmap";

function UserHome() {
  const { user, isPremium } = useAuth();
  const { data, loading, error, reload } = useAsync(() => api("/stats/me", { auth: true }), []);

  return (
    <div>
      <PageHeader title={`Welcome back, ${user.name?.split(" ")[0] ?? ""}`} subtitle="A quick look at your writing." action={<Link href="/dashboard/add-lesson" className="btn btn-primary"><PenLine size={16} /> Add lesson</Link>} />

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={<BookOpen size={22} />} label="Total lessons created" value={data.totalLessons} tone="accent" />
            <StatCard icon={<Bookmark size={22} />} label="Total saved lessons" value={data.totalFavorites} tone="info" />
            <StatCard icon={<Flame size={22} />} label="Day streak" value={`${data.streak} ${data.streak === 1 ? "day" : "days"}`} tone="warn" />
            <StatCard icon={<Star size={22} />} label="Plan" value={isPremium ? "Premium" : "Free"} tone="ok" />
          </div>

          {!isPremium && (
            <div className="card mt-6 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold">Unlock Premium for ৳1500</h3>
                <p className="mt-1 text-sm text-muted">Read every Premium lesson, create unlimited lessons and publish Premium ones.</p>
              </div>
              <Link href="/pricing" className="btn btn-accent">See Premium</Link>
            </div>
          )}

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <ChartCard title="Lessons this week" subtitle="Lessons you created in the last 7 days">
              <BarsChart data={data.weekly} xKey="date" yKey="lessons" name="Lessons" />
            </ChartCard>
            <div className="card p-5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-muted">Your activity</h3>
              <p className="mb-4 text-xs text-muted">Writing, saving and commenting over the last 16 weeks</p>
              <ActivityHeatmap activity={data.activity} />
            </div>
          </div>

          <div className="card mt-6 overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h3 className="font-bold">Recently added lessons</h3>
              <Link href="/dashboard/my-lessons" className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline">All my lessons <ArrowRight size={13} /></Link>
            </div>
            {!data.recent.length ? (
              <p className="p-6 text-sm text-muted">You have not written a lesson yet. Start with something small.</p>
            ) : (
              <ul className="divide-y divide-line">
                {data.recent.map((l) => (
                  <li key={l._id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <div className="min-w-0">
                      <Link href={`/lessons/${l._id}`} className="block truncate text-sm font-bold hover:text-accent">{l.title}</Link>
                      <p className="text-xs text-muted">{l.category} · {formatDate(l.createdAt)}</p>
                    </div>
                    <AccessBadge level={l.accessLevel} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Link href="/dashboard/add-lesson" className="card p-4 text-sm font-bold transition hover:border-accent">Write a new lesson</Link>
            <Link href="/dashboard/my-favorites" className="card p-4 text-sm font-bold transition hover:border-accent">Open my favorites</Link>
            <Link href="/lessons" className="card p-4 text-sm font-bold transition hover:border-accent">Read public lessons</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function DashboardHome() {
  const { role } = useAuth();
  const router = useRouter();

  // admins land on the admin dashboard
  useEffect(() => {
    if (role === "admin") router.replace("/dashboard/admin");
  }, [role, router]);

  if (role === "admin") return <PageLoader />;
  return <UserHome />;
}
