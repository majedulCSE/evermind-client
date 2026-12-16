"use client";

import { useState } from "react";
import { Eye, Trash2, ShieldCheck } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, Modal, ConfirmModal, TableCard, TableSkeleton, EmptyState, ErrorBox, Spinner } from "@/components/ui/kit";

function ReportsModal({ lesson, onClose }) {
  const { data, loading, error } = useAsync(() => (lesson ? api(`/admin/reports/${lesson.lessonId}`, { auth: true }) : null), [lesson?.lessonId]);
  return (
    <Modal open={!!lesson} onClose={onClose} title={`Reports: ${lesson?.title ?? ""}`} wide>
      {loading ? <Spinner /> : error ? <ErrorBox message={error.message} /> : (
        <ul className="divide-y divide-line">
          {data?.map((r) => (
            <li key={r._id} className="py-3">
              <p className="text-sm font-bold">{r.reason}</p>
              <p className="text-xs text-muted">Reported by {r.reporterName} ({r.reporterEmail}) · {formatDate(r.timestamp)}</p>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

export default function ReportedLessonsPage() {
  const { data, loading, error, reload } = useAsync(() => api("/admin/reports", { auth: true }), []);
  const [viewing, setViewing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState("");

  const ignore = async (r) => {
    setBusy(`i${r.lessonId}`);
    try {
      await api(`/admin/reports/${r.lessonId}/ignore`, { method: "POST", auth: true });
      notify.success("Reports ignored. The lesson stays live.");
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  const remove = async () => {
    setBusy("delete");
    try {
      await api(`/admin/lessons/${toDelete.lessonId}`, { method: "DELETE", auth: true });
      notify.success("Lesson deleted");
      setToDelete(null);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div>
      <PageHeader title="Reported lessons" subtitle="Lessons that members flagged, most reported first." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.length ? <div className="p-6"><EmptyState title="No reported lessons" text="Everything looks good right now." /></div> : (
            <table className="tbl">
              <thead><tr><th>Lesson</th><th>Author</th><th>Reports</th><th>Last reported</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {data.map((r) => (
                  <tr key={r.lessonId}>
                    <td className="max-w-[260px]"><p className="truncate font-semibold">{r.title}</p><p className="text-xs text-muted">{r.category}</p></td>
                    <td>{r.creatorName}</td>
                    <td><span className="badge bg-err-bg text-err-fg">{r.reportCount}</span></td>
                    <td className="whitespace-nowrap text-muted">{formatDate(r.lastReportedAt)}</td>
                    <td>
                      <div className="flex flex-wrap justify-end gap-2">
                        <button className="btn btn-ghost btn-sm" onClick={() => setViewing(r)}><Eye size={14} /> View reports</button>
                        <button className="btn btn-ghost btn-sm" disabled={!!busy} onClick={() => ignore(r)}>{busy === `i${r.lessonId}` ? <Spinner size={13} /> : <ShieldCheck size={14} />} Ignore</button>
                        <button className="btn btn-danger btn-sm" disabled={!!busy} onClick={() => setToDelete(r)}><Trash2 size={14} /> Delete lesson</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
      <ReportsModal lesson={viewing} onClose={() => setViewing(null)} />
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={busy === "delete"} title="Delete the reported lesson?" message={`"${toDelete?.title}" will be permanently deleted.`} confirmText="Delete lesson" />
    </div>
  );
}
