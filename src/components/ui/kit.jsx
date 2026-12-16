"use client";
import { useEffect, useState } from "react";
import { LoaderCircle, X, ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import { hueFrom, initials } from "@/lib/utils";

/* ---------- loading ---------- */
export function Spinner({ size = 20, className = "" }) {
  return <LoaderCircle size={size} className={`animate-spin text-accent ${className}`} aria-label="Loading" />;
}

export function PageLoader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3">
      <Spinner size={34} />
      <p className="text-xs font-semibold text-muted">{label}</p>
    </div>
  );
}

export const Skeleton = ({ className = "" }) => <div className={`skeleton ${className}`} />;

export function LessonCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Skeleton className="h-40 rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return <div className="space-y-3 p-4">{Array.from({ length: rows }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}</div>;
}

/* ---------- modal ---------- */
export function Modal({ open, onClose, title, children, wide = false }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`card max-h-[90vh] w-full overflow-y-auto p-6 shadow-2xl ${wide ? "max-w-2xl" : "max-w-md"}`}>
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold tracking-tight">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1 text-muted hover:bg-surface-2 hover:text-ink" aria-label="Close"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ConfirmModal({ open, onClose, onConfirm, title, message, confirmText = "Confirm", danger = true, loading = false }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn btn-ghost" onClick={onClose} disabled={loading}>Cancel</button>
        <button className={`btn ${danger ? "btn-danger" : "btn-primary"}`} onClick={onConfirm} disabled={loading}>
          {loading && <Spinner size={14} />} {confirmText}
        </button>
      </div>
    </Modal>
  );
}

/* ---------- pagination ---------- */
export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const nums = Array.from({ length: Math.min(5, pages) }, (_, i) => start + i);
  const base = "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 text-sm font-bold transition";
  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button className={`${base} border-line bg-surface hover:bg-surface-2 disabled:opacity-40`} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeft size={16} /></button>
      {nums.map((n) => (
        <button key={n} onClick={() => onChange(n)} aria-current={n === page ? "page" : undefined}
          className={`${base} ${n === page ? "border-brand bg-brand text-white" : "border-line bg-surface hover:bg-surface-2"}`}>{n}</button>
      ))}
      <button className={`${base} border-line bg-surface hover:bg-surface-2 disabled:opacity-40`} disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRight size={16} /></button>
    </nav>
  );
}

/* ---------- people / images ---------- */
export function Avatar({ src, name, size = 40, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <span style={{ width: size, height: size, fontSize: size * 0.38 }} className={`inline-flex shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white ${className}`}>
        {initials(name)}
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={name || "avatar"} width={size} height={size} style={{ width: size, height: size }} onError={() => setFailed(true)} className={`shrink-0 rounded-full object-cover ${className}`} />;
}

// lesson picture, with a designed fallback when there is no image
export function LessonImage({ src, title = "", category = "", className = "h-40" }) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} className={`w-full object-cover ${className}`} />;
  }
  const hue = hueFrom(category || title);
  return (
    <div className={`flex w-full items-center justify-center ${className}`} style={{ background: `linear-gradient(135deg, hsl(${hue} 45% 28%), hsl(${(hue + 40) % 360} 50% 20%))` }} aria-hidden="true">
      <span className="font-display text-5xl font-bold text-white/85">&ldquo;</span>
    </div>
  );
}

/* ---------- misc ---------- */
export function EmptyState({ title, text, action }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-14 text-center">
      <span className="mb-3 rounded-2xl bg-surface-2 p-3 text-muted"><Inbox size={24} /></span>
      <h3 className="text-sm font-bold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-xs text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="rounded-2xl bg-err-bg p-6 text-center">
      <p className="text-sm font-semibold text-err-fg">{message || "Something went wrong"}</p>
      {onRetry && <button className="btn btn-ghost btn-sm mt-3" onClick={onRetry}>Try again</button>}
    </div>
  );
}

const TONE_STYLES = {
  accent: "bg-accent-soft text-accent",
  ok: "bg-ok-bg text-ok-fg",
  warn: "bg-warn-bg text-warn-fg",
  info: "bg-info-bg text-info-fg",
};
export function StatCard({ icon, label, value, tone = "accent" }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className={`rounded-xl p-3 ${TONE_STYLES[tone]}`}>{icon}</span>
      <div className="min-w-0">
        <p className="truncate text-2xl font-extrabold tracking-tight">{value}</p>
        <p className="text-xs font-semibold text-muted">{label}</p>
      </div>
    </div>
  );
}

export function AccessBadge({ level }) {
  return level === "premium"
    ? <span className="badge bg-warn-bg text-warn-fg">★ Premium</span>
    : <span className="badge bg-ok-bg text-ok-fg">Free</span>;
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function TableCard({ children }) {
  return <div className="card overflow-hidden"><div className="overflow-x-auto">{children}</div></div>;
}
