"use client";

import Link from "next/link";
import { Heart, Bookmark, Clock, Lock } from "lucide-react";
import { Avatar, LessonImage, AccessBadge } from "@/components/ui/kit";
import { useAuth } from "@/providers/AuthProvider";
import { formatDate, loginUrl } from "@/lib/utils";

const TONE = { Motivational: "bg-info-bg text-info-fg", Sad: "bg-surface-2 text-muted", Realization: "bg-accent-soft text-accent", Gratitude: "bg-ok-bg text-ok-fg" };

export default function LessonCard({ lesson: l }) {
  const { user } = useAuth();
  // Free users see a blurred card for Premium lessons. The server sends no text and no image for them.
  const upgradeHref = user ? "/pricing" : loginUrl("/pricing");

  return (
    <article className="card relative flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">
      <div className={l.locked ? "blurred" : ""} aria-hidden={l.locked}>
        <LessonImage src={l.imageUrl} title={l.title} category={l.category} className="h-40" />
        <div className="p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="badge bg-surface-2 text-ink">{l.category}</span>
            <span className={`badge ${TONE[l.emotionalTone] || TONE.Sad}`}>{l.emotionalTone}</span>
            <AccessBadge level={l.accessLevel} />
          </div>
          <h3 className="line-clamp-2 min-h-[3.2rem] text-lg font-bold leading-snug">{l.title}</h3>
          <p className="mt-2 line-clamp-3 min-h-[3.75rem] text-sm leading-relaxed text-muted">
            {l.locked ? "This lesson is part of Premium. Upgrade to read the full story and learn from it." : l.preview}
          </p>
        </div>
      </div>

      {l.locked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-bg/55 p-6 text-center">
          <span className="rounded-full bg-brand p-3 text-white"><Lock size={22} /></span>
          <p className="text-sm font-bold">Premium Lesson</p>
          <p className="text-xs text-muted">Upgrade to view</p>
          <Link href={upgradeHref} className="btn btn-accent btn-sm">Upgrade to Premium</Link>
        </div>
      )}

      <div className="mt-auto px-5 pb-5">
        <div className="flex items-center gap-2.5 border-t border-line pt-4">
          <Avatar src={l.creatorPhoto} name={l.creatorName} size={30} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold">{l.creatorName}</p>
            <p className="text-[11px] text-muted">{formatDate(l.createdAt)}</p>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-muted">
            <span className="flex items-center gap-1"><Heart size={12} /> {l.likesCount}</span>
            <span className="flex items-center gap-1"><Bookmark size={12} /> {l.favoritesCount}</span>
            <span className="flex items-center gap-1"><Clock size={12} /> {l.readingTime}m</span>
          </div>
        </div>
        {l.locked ? (
          <span className="btn btn-ghost mt-4 w-full cursor-not-allowed opacity-60" aria-disabled="true">See Details</span>
        ) : (
          <Link href={`/lessons/${l._id}`} className="btn btn-primary mt-4 w-full">See Details</Link>
        )}
      </div>
    </article>
  );
}
