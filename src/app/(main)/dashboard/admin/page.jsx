"use client";

import { Users, BookOpen, Flag, CalendarPlus, Trophy } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { Avatar, PageHeader, StatCard, ErrorBox, Skeleton } from "@/components/ui/kit";
import { ChartCard, LinesChart } from "@/components/dashboard/charts";

export default function AdminHomePage() {
  const { data, loading, error, reload } = useAsync(() => api("/admin/stats", { auth: true }), []);

  return (
    <div>
      <PageHeader title="Admin home" subtitle="A live summary of the platform." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={<Users size={22} />} label="Total users" value={data.totalUsers} tone="accent" />
            <StatCard icon={<BookOpen size={22} />} label="Total public lessons" value={data.publicLessons} tone="ok" />
            <StatCard icon={<Flag size={22} />} label="Total reported lessons" value={data.reportedLessons} tone="warn" />
            <StatCard icon={<CalendarPlus size={22} />} label="Lessons added today" value={data.todayLessons} tone="info" />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <ChartCard title="Lesson growth" subtitle="New lessons per day, last 14 days"><LinesChart data={data.lessonGrowth} xKey="date" yKey="lessons" name="Lessons" /></ChartCard>
            <ChartCard title="User growth" subtitle="New users per day, last 14 days"><LinesChart data={data.userGrowth} xKey="date" yKey="users" name="Users" color="#5b73c9" /></ChartCard>
          </div>

          <div className="card mt-6 overflow-hidden">
            <h3 className="flex items-center gap-2 border-b border-line px-5 py-4 font-bold"><Trophy size={17} className="text-warn-fg" /> Most active contributors</h3>
            {!data.activeContributors.length ? <p className="p-6 text-sm text-muted">No lessons yet.</p> : (
              <ul className="divide-y divide-line">
                {data.activeContributors.map((c, i) => (
                  <li key={c._id} className="flex items-center gap-4 px-5 py-3.5">
                    <span className="w-5 text-sm font-extrabold text-muted">{i + 1}</span>
                    <Avatar src={c.photoURL} name={c.name} size={36} />
                    <span className="flex-1 truncate text-sm font-bold">{c.name}</span>
                    <span className="text-sm text-muted"><b className="text-ink">{c.lessonsCount}</b> lessons</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
