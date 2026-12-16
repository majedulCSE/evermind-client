"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Star } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import LessonGrid from "@/components/LessonGrid";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDate } from "@/lib/utils";
import { Avatar, ErrorBox, Pagination, Skeleton } from "@/components/ui/kit";

export default function AuthorPage() {
  const { id } = useParams();
  return (
    <RequireAuth>
      <Author key={id} id={id} />
    </RequireAuth>
  );
}

function Author({ id }) {
  const { isPremium } = useAuth();
  const [page, setPage] = useState(1);
  const author = useAsync(() => api(`/users/${id}/public`, { auth: true }), [id]);
  const lessons = useAsync(() => api(`/users/${id}/lessons`, { auth: "optional", query: { page, limit: 9 } }), [id, page, isPremium]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link href="/lessons" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-accent"><ArrowLeft size={16} /> All lessons</Link>

      {author.error ? <ErrorBox message={author.error.message} /> : author.loading ? <Skeleton className="h-32" /> : (
        <div className="card mb-10 flex flex-col items-center gap-5 p-8 text-center sm:flex-row sm:text-left">
          <Avatar src={author.data.photoURL} name={author.data.name} size={88} />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{author.data.name}
              {author.data.isPremium && <span className="badge ml-3 bg-warn-bg align-middle text-warn-fg"><Star size={11} fill="currentColor" /> Premium</span>}
            </h1>
            <p className="mt-1 text-sm text-muted">{author.data.totalLessons} public lesson{author.data.totalLessons === 1 ? "" : "s"} · member since {formatDate(author.data.createdAt)}</p>
          </div>
        </div>
      )}

      <h2 className="mb-6 text-2xl font-bold">Lessons by this author</h2>
      <LessonGrid state={lessons} getItems={(d) => d?.items} emptyTitle="No public lessons yet" />
      {lessons.data && <Pagination page={lessons.data.page} pages={lessons.data.pages} onChange={setPage} />}
    </div>
  );
}
