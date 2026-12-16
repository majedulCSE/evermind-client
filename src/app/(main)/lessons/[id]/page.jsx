"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Bookmark, BookmarkCheck, Heart, Flag, Eye, Clock, Lock, CalendarDays, Globe, Send } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import ReportModal from "@/components/ReportModal";
import ShareButtons from "@/components/ShareButtons";
import LessonGrid from "@/components/LessonGrid";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { Avatar, LessonImage, AccessBadge, PageLoader, ErrorBox, Spinner, Skeleton } from "@/components/ui/kit";

export default function LessonDetailsPage() {
  const { id } = useParams();
  return (
    <RequireAuth>
      <Details key={id} id={id} />
    </RequireAuth>
  );
}

function Details({ id }) {
  const { user, isPremium } = useAuth();
  const lesson = useAsync(() => api(`/lessons/${id}`, { auth: true }), [id, isPremium]);
  const comments = useAsync(() => api(`/lessons/${id}/comments`, { auth: true }), [id, isPremium]);
  const similar = useAsync(() => api(`/lessons/${id}/similar`, { auth: "optional" }), [id, isPremium]);

  // null = use the value the server sent
  const [liked, setLiked] = useState(null);
  const [likes, setLikes] = useState(null);
  const [saved, setSaved] = useState(null);
  const [saves, setSaves] = useState(null);
  const [busy, setBusy] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [text, setText] = useState("");

  if (lesson.loading) return <PageLoader label="Loading lesson..." />;
  if (lesson.error) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <ErrorBox message={lesson.error.status === 404 ? "This lesson does not exist or is private." : lesson.error.message} />
        <div className="mt-4 text-center"><Link href="/lessons" className="btn btn-ghost">Back to lessons</Link></div>
      </div>
    );
  }

  const l = lesson.data;
  const isLiked = liked ?? l.isLiked;
  const likeCount = likes ?? l.likesCount ?? 0;
  const isSaved = saved ?? l.isFavorited;
  const saveCount = saves ?? l.favoritesCount ?? 0;

  const toggleLike = async () => {
    // update the screen straight away, then confirm with the server
    const prev = { liked: isLiked, count: likeCount };
    setLiked(!isLiked);
    setLikes(likeCount + (isLiked ? -1 : 1));
    try {
      const r = await api(`/lessons/${id}/like`, { method: "POST", auth: true });
      setLiked(r.liked);
      setLikes(r.likesCount);
    } catch (err) {
      setLiked(prev.liked);
      setLikes(prev.count);
      notify.error(err.message);
    }
  };

  const toggleSave = async () => {
    setBusy("save");
    try {
      const r = await api("/favorites/toggle", { method: "POST", auth: true, body: { lessonId: id } });
      setSaved(r.saved);
      setSaves(r.favoritesCount);
      notify.success(r.saved ? "Saved to your favorites" : "Removed from favorites");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  const postComment = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy("comment");
    try {
      await api(`/lessons/${id}/comments`, { method: "POST", auth: true, body: { text } });
      setText("");
      comments.reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/lessons" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-accent"><ArrowLeft size={16} /> All lessons</Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <article className="card overflow-hidden">
            {l.locked ? (
              <div className="blurred"><LessonImage title={l.title} category={l.category} className="h-64" /></div>
            ) : (
              l.imageUrl && <LessonImage src={l.imageUrl} title={l.title} category={l.category} className="h-64 sm:h-80" />
            )}
            <div className="p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="badge bg-surface-2 text-ink">{l.category}</span>
                <span className="badge bg-accent-soft text-accent">{l.emotionalTone}</span>
                <AccessBadge level={l.accessLevel} />
              </div>
              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{l.title}</h1>

              <dl className="mt-5 grid grid-cols-2 gap-3 text-xs text-muted sm:grid-cols-3">
                <div className="flex items-center gap-1.5"><CalendarDays size={14} /> Created {formatDate(l.createdAt)}</div>
                <div className="flex items-center gap-1.5"><CalendarDays size={14} /> Updated {formatDate(l.updatedAt)}</div>
                <div className="flex items-center gap-1.5"><Globe size={14} /> <span className="capitalize">{l.visibility}</span></div>
                <div className="flex items-center gap-1.5"><Clock size={14} /> {l.readingTime} min read</div>
                <div className="flex items-center gap-1.5"><Eye size={14} /> {(l.views || 0).toLocaleString()} views</div>
              </dl>

              {l.locked ? (
                <div className="relative mt-8 overflow-hidden rounded-2xl border border-line">
                  <p className="blurred p-6 text-base leading-8" aria-hidden="true">
                    This lesson is written for Premium members. The full story, the moment that changed everything and the advice that came out of it are waiting behind the upgrade. Unlock it once and keep it forever, together with every other Premium lesson on Evermind.
                  </p>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-bg/60 p-6 text-center">
                    <span className="rounded-full bg-brand p-3 text-white"><Lock size={22} /></span>
                    <p className="font-bold">Upgrade to Premium to view this lesson</p>
                    <Link href="/pricing" className="btn btn-accent">Upgrade to Premium</Link>
                  </div>
                </div>
              ) : (
                <p className="mt-8 whitespace-pre-line text-base leading-8">{l.description}</p>
              )}
            </div>
          </article>

          {!l.locked && (
            <div className="card flex flex-wrap items-center gap-3 p-5">
              <button onClick={toggleLike} className={`btn ${isLiked ? "btn-accent" : "btn-ghost"}`} aria-pressed={isLiked}>
                <Heart size={16} fill={isLiked ? "currentColor" : "none"} /> {likeCount.toLocaleString()} {likeCount === 1 ? "Like" : "Likes"}
              </button>
              <button onClick={toggleSave} disabled={busy === "save"} className={`btn ${isSaved ? "btn-primary" : "btn-ghost"}`} aria-pressed={isSaved}>
                {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />} {isSaved ? "Saved" : "Save to favorites"} · {saveCount.toLocaleString()}
              </button>
              {!l.isOwner && <button onClick={() => setReportOpen(true)} className="btn btn-danger"><Flag size={16} /> Report</button>}
              <div className="ml-auto"><ShareButtons title={l.title} /></div>
            </div>
          )}

          {!l.locked && (
            <section className="card p-6 sm:p-8">
              <h2 className="mb-5 text-xl font-bold">Comments</h2>
              <form onSubmit={postComment} className="mb-6 flex items-start gap-3">
                <Avatar src={user?.photoURL} name={user?.name} size={40} />
                <div className="flex-1">
                  <textarea className="input min-h-20" maxLength={500} value={text} onChange={(e) => setText(e.target.value)} placeholder="Share your thoughts..." aria-label="Write a comment" />
                  <button type="submit" className="btn btn-primary btn-sm mt-2" disabled={busy === "comment" || !text.trim()}>
                    {busy === "comment" ? <Spinner size={13} className="text-white" /> : <Send size={13} />} Post comment
                  </button>
                </div>
              </form>
              {comments.loading ? <Skeleton className="h-16" /> : !comments.data?.length ? (
                <p className="text-sm text-muted">No comments yet. Be the first to say something kind.</p>
              ) : (
                <ul className="space-y-5">
                  {comments.data.map((c) => (
                    <li key={c._id} className="flex gap-3">
                      <Avatar src={c.userPhoto} name={c.userName} size={36} />
                      <div className="min-w-0 flex-1 rounded-2xl bg-surface-2 px-4 py-3">
                        <p className="text-sm font-bold">{c.userName} <span className="ml-1 text-xs font-normal text-muted">{formatDate(c.createdAt)}</span></p>
                        <p className="mt-1 whitespace-pre-line break-words text-sm">{c.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div className="card p-6 text-center">
            <Avatar src={l.author.photoURL} name={l.author.name} size={72} className="mx-auto" />
            <h2 className="mt-3 text-lg font-bold">{l.author.name}</h2>
            <p className="text-sm text-muted">{l.author.totalLessons} public lesson{l.author.totalLessons === 1 ? "" : "s"} created</p>
            <Link href={`/authors/${l.author._id}`} className="btn btn-ghost btn-sm mt-4 w-full">View all lessons by this author</Link>
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <h2 className="mb-6 text-2xl font-bold">Similar lessons</h2>
        <LessonGrid state={similar} emptyTitle="No similar lessons yet" skeletons={3} />
      </section>

      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} lessonId={id} />
    </div>
  );
}
