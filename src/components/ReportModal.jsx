"use client";

import { useState } from "react";
import { Flag } from "lucide-react";
import { Modal, Spinner } from "@/components/ui/kit";
import { REPORT_REASONS } from "@/lib/constants";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";

export default function ReportModal({ open, onClose, lessonId }) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    try {
      await api(`/lessons/${lessonId}/report`, { method: "POST", auth: true, body: { reason } });
      notify.success("Thanks. The lesson was reported to the admins.");
      onClose();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Report this lesson?">
      <p className="mb-4 text-sm text-muted">Tell us what is wrong. Admins will review the lesson.</p>
      <label htmlFor="reason" className="label">Reason</label>
      <select id="reason" className="input" value={reason} onChange={(e) => setReason(e.target.value)}>
        {REPORT_REASONS.map((r) => <option key={r}>{r}</option>)}
      </select>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
        <button className="btn btn-danger" onClick={submit} disabled={busy}>{busy ? <Spinner size={14} /> : <Flag size={14} />} Yes, report it</button>
      </div>
    </Modal>
  );
}
