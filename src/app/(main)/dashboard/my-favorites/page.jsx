"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, BookmarkMinus, Lock } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { CATEGORIES, TONES } from "@/lib/constants";
import { PageHeader, Pagination, TableCard, TableSkeleton, EmptyState, ErrorBox, Spinner } from "@/components/ui/kit";

export default function MyFavoritesPage() {
  const [category, setCategory] = useState("");
  const [tone, setTone] = useState("");
  const [page, setPage] = useState(1);
  // filtering happens on the server
  const { data, loading, error, reload } = useAsync(() => api("/favorites", { auth: true, query: { category, tone, page, limit: 10 } }), [category, tone, page]);
  const [busyId, setBusyId] = useState("");

  const remove = async (lessonId) => {
    setBusyId(lessonId);
    try {
      await api("/favorites/toggle", { method: "POST", auth: true, body: { lessonId } });
      notify.success("Removed from favorites");
      if (data.items.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusyId("");
    }
  };

  return (
    <div>
      <PageHeader title="My favorites" subtitle="Lessons you saved to read again." />
      <div className="mb-4 grid max-w-xl gap-3 sm:grid-cols-2">
        <select className="input" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Filter by category">
          <option value="">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="input" value={tone} onChange={(e) => { setTone(e.target.value); setPage(1); }} aria-label="Filter by emotional tone">
          <option value="">All tones</option>{TONES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.items.length ? (
            <div className="p-6"><EmptyState title="No saved lessons here" text="Open a lesson and press Save to favorites." action={<Link href="/lessons" className="btn btn-primary">Browse lessons</Link>} /></div>
          ) : (
            <table className="tbl">
              <thead><tr><th>Lesson</th><th>Category</th><th>Tone</th><th>Author</th><th>Saved</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {data.items.map(({ lesson: l, savedAt }) => (
                  <tr key={l._id}>
                    <td className="max-w-[260px] truncate font-semibold">{l.title}</td>
                    <td>{l.category}</td>
                    <td>{l.emotionalTone}</td>
                    <td>{l.creatorName}</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(savedAt)}</td>
                    <td>
                      <div className="flex justify-end gap-2">
                        {l.locked ? (
                          <Link href="/pricing" className="btn btn-ghost btn-sm"><Lock size={14} /> Upgrade</Link>
                        ) : (
                          <Link href={`/lessons/${l._id}`} className="btn btn-ghost btn-sm"><Eye size={14} /> Details</Link>
                        )}
                        <button className="btn btn-danger btn-sm" disabled={busyId === l._id} onClick={() => remove(l._id)}>
                          {busyId === l._id ? <Spinner size={13} /> : <BookmarkMinus size={14} />} Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
    </div>
  );
}
