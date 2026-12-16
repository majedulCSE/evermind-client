"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2, Eye, Search, Star, CircleCheck, Flag } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import { PageHeader, Pagination, ConfirmModal, TableCard, TableSkeleton, EmptyState, ErrorBox, AccessBadge } from "@/components/ui/kit";

export default function ManageLessonsPage() {
  const [category, setCategory] = useState("");
  const [visibility, setVisibility] = useState("");
  const [flagged, setFlagged] = useState(false);
  const [page, setPage] = useState(1);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const { data, loading, error, reload } = useAsync(
    () => api("/admin/lessons", { auth: true, query: { category, visibility, flagged: flagged ? "true" : "", search, page } }),
    [category, visibility, flagged, search, page]
  );
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setSearch(input.trim()); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [input]);

  const toggle = async (l, what) => {
    try {
      const r = await api(`/admin/lessons/${l._id}/${what}`, { method: "PATCH", auth: true });
      notify.success(what === "featured" ? (r.isFeatured ? "Lesson featured on the home page" : "Removed from featured") : (r.isReviewed ? "Marked as reviewed" : "Review mark removed"));
      reload();
    } catch (err) {
      notify.error(err.message);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await api(`/admin/lessons/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success("Lesson deleted");
      setToDelete(null);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const c = data?.counts;
  return (
    <div>
      <PageHeader title="Manage lessons" subtitle="Feature, review or remove lessons." />
      {c && (
        <div className="mb-4 flex flex-wrap gap-2 text-xs font-bold">
          <span className="badge bg-ok-bg text-ok-fg">Public {c.public}</span>
          <span className="badge bg-surface-2 text-muted">Private {c.private}</span>
          <span className="badge bg-warn-bg text-warn-fg">Flagged {c.flagged}</span>
        </div>
      )}

      <div className="card mb-4 grid gap-3 p-4 md:grid-cols-2 lg:grid-cols-[1fr_190px_150px_auto]">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input !pl-10" placeholder="Search title or author..." value={input} onChange={(e) => setInput(e.target.value)} aria-label="Search lessons" />
        </div>
        <select className="input" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Category"><option value="">All categories</option>{CATEGORIES.map((x) => <option key={x}>{x}</option>)}</select>
        <select className="input" value={visibility} onChange={(e) => { setVisibility(e.target.value); setPage(1); }} aria-label="Visibility"><option value="">All privacy</option><option value="public">Public</option><option value="private">Private</option></select>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={flagged} onChange={(e) => { setFlagged(e.target.checked); setPage(1); }} className="h-4 w-4 accent-[#d6432a]" /> Flagged only</label>
      </div>

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.items.length ? <div className="p-6"><EmptyState title="No lessons match" /></div> : (
            <table className="tbl min-w-[1000px]">
              <thead><tr><th>Lesson</th><th>Author</th><th>Privacy</th><th>Access</th><th>Flags</th><th>Created</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {data.items.map((l) => (
                  <tr key={l._id}>
                    <td className="max-w-[240px]"><p className="truncate font-semibold">{l.title}</p><p className="text-xs text-muted">{l.category}</p></td>
                    <td>{l.creatorName}</td>
                    <td className="capitalize">{l.visibility}</td>
                    <td><AccessBadge level={l.accessLevel} /></td>
                    <td>{l.reportCount > 0 ? <span className="badge bg-err-bg text-err-fg"><Flag size={11} /> {l.reportCount}</span> : <span className="text-muted">0</span>}</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(l.createdAt)}</td>
                    <td>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <Link href={`/lessons/${l._id}`} className="btn btn-ghost btn-sm" aria-label="View lesson"><Eye size={14} /></Link>
                        <button className={`btn btn-sm ${l.isFeatured ? "btn-accent" : "btn-ghost"}`} onClick={() => toggle(l, "featured")} aria-pressed={!!l.isFeatured}><Star size={14} fill={l.isFeatured ? "currentColor" : "none"} /> {l.isFeatured ? "Featured" : "Feature"}</button>
                        <button className={`btn btn-sm ${l.isReviewed ? "btn-primary" : "btn-ghost"}`} onClick={() => toggle(l, "reviewed")} aria-pressed={!!l.isReviewed}><CircleCheck size={14} /> {l.isReviewed ? "Reviewed" : "Review"}</button>
                        <button className="btn btn-danger btn-sm" onClick={() => setToDelete(l)} aria-label="Delete lesson"><Trash2 size={14} /></button>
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
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={busy} title="Delete this lesson?" message={`"${toDelete?.title}" will be permanently deleted with its comments and reports.`} confirmText="Delete lesson" />
    </div>
  );
}
