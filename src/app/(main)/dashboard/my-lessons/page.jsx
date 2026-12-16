"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Pencil, Trash2, Heart, Bookmark, Plus } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, Pagination, ConfirmModal, TableCard, TableSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";

export default function MyLessonsPage() {
  const { isPremium, role } = useAuth();
  const canPremium = isPremium || role === "admin";
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useAsync(() => api("/lessons/mine", { auth: true, query: { page, limit: 8 } }), [page]);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const patch = async (lesson, field, value) => {
    try {
      await api(`/lessons/${lesson._id}/${field}`, { method: "PATCH", auth: true, body: { [field]: value } });
      notify.success(field === "visibility" ? `Lesson is now ${value}` : `Access level changed to ${value}`);
      reload();
    } catch (err) {
      notify.error(err.message);
    }
  };

  const remove = async () => {
    setDeleting(true);
    try {
      await api(`/lessons/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success("Lesson deleted");
      setToDelete(null);
      if (data.items.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader title="My lessons" subtitle="Everything you have written." action={<Link href="/dashboard/add-lesson" className="btn btn-primary"><Plus size={16} /> Add lesson</Link>} />

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.items.length ? (
            <div className="p-6"><EmptyState title="You have not written any lessons yet" action={<Link href="/dashboard/add-lesson" className="btn btn-primary">Write your first lesson</Link>} /></div>
          ) : (
            <table className="tbl min-w-[960px]">
              <thead><tr><th>Lesson</th><th>Privacy</th><th>Access</th><th>Created</th><th>Stats</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {data.items.map((l) => (
                  <tr key={l._id}>
                    <td className="max-w-[260px]"><p className="truncate font-semibold">{l.title}</p><p className="text-xs text-muted">{l.category} · {l.emotionalTone}</p></td>
                    <td>
                      <select className="input !w-32 !py-1.5" value={l.visibility} onChange={(e) => patch(l, "visibility", e.target.value)} aria-label={`Privacy of ${l.title}`}>
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                      </select>
                    </td>
                    <td>
                      <select className="input !w-32 !py-1.5" value={l.accessLevel} disabled={!canPremium} title={canPremium ? "" : "Upgrade to Premium to create Premium lessons"} onChange={(e) => patch(l, "access", e.target.value)} aria-label={`Access level of ${l.title}`}>
                        <option value="free">Free</option>
                        <option value="premium">Premium</option>
                      </select>
                    </td>
                    <td className="whitespace-nowrap text-muted">{formatDate(l.createdAt)}</td>
                    <td className="whitespace-nowrap text-xs font-semibold text-muted">
                      <span className="mr-3 inline-flex items-center gap-1"><Heart size={13} /> {l.likesCount || 0}</span>
                      <span className="inline-flex items-center gap-1"><Bookmark size={13} /> {l.favoritesCount || 0}</span>
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <Link href={`/lessons/${l._id}`} className="btn btn-ghost btn-sm" aria-label={`Details of ${l.title}`}><Eye size={14} /></Link>
                        <Link href={`/dashboard/update-lesson/${l._id}`} className="btn btn-ghost btn-sm" aria-label={`Update ${l.title}`}><Pencil size={14} /></Link>
                        <button className="btn btn-danger btn-sm" onClick={() => setToDelete(l)} aria-label={`Delete ${l.title}`}><Trash2 size={14} /></button>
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
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={deleting} title="Delete this lesson?" message={`"${toDelete?.title}" and its comments will be permanently deleted.`} confirmText="Delete lesson" />
    </div>
  );
}
