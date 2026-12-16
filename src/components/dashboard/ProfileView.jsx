"use client";

import { useState } from "react";
import { Star, Upload, ShieldCheck } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { uploadImage } from "@/lib/upload";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import LessonGrid from "@/components/LessonGrid";
import { Avatar, PageHeader, Spinner, StatCard } from "@/components/ui/kit";
import { BookOpen, Bookmark } from "lucide-react";

// used by the user profile and the admin profile
export default function ProfileView({ title = "My profile" }) {
  const { user, role, isPremium, refresh } = useAuth();
  const [name, setName] = useState(user.name || "");
  const [photoURL, setPhotoURL] = useState(user.photoURL || "");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const mine = useAsync(() => api(`/users/${user._id}/lessons`, { auth: "optional", query: { limit: 9 } }), [user._id]);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      setPhotoURL(await uploadImage(file));
      notify.success("Photo uploaded. Press Update profile to save it.");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/users/me", { method: "PATCH", auth: true, body: { name, photoURL } });
      notify.success("Profile updated");
      refresh();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title={title} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 text-center">
          <Avatar src={photoURL} name={name} size={104} className="mx-auto" />
          <h2 className="mt-4 text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-muted">{user.email}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {isPremium && <span className="badge bg-warn-bg text-warn-fg"><Star size={11} fill="currentColor" /> Premium</span>}
            {role === "admin" && <span className="badge bg-accent-soft text-accent"><ShieldCheck size={11} /> Admin</span>}
          </div>
          <p className="mt-4 text-xs text-muted">Member since {formatDate(user.createdAt)}</p>
        </div>

        <form onSubmit={save} className="card space-y-4 p-6 lg:col-span-2">
          <h2 className="text-lg font-bold">Edit profile</h2>
          <div>
            <label htmlFor="pname" className="label">Display name</label>
            <input id="pname" className="input" required minLength={2} maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="pemail" className="label">Email (cannot be changed)</label>
            <input id="pemail" className="input" value={user.email} readOnly />
          </div>
          <div>
            <label htmlFor="pphoto" className="label">Photo URL</label>
            <input id="pphoto" className="input" type="url" value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} placeholder="https://..." />
            <label className="btn btn-ghost btn-sm mt-2 cursor-pointer">
              {uploading ? <Spinner size={14} /> : <Upload size={14} />} {uploading ? "Uploading..." : "Upload a photo"}
              <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={uploading} />
            </label>
          </div>
          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary" disabled={busy || uploading}>{busy && <Spinner size={15} className="text-white" />} Update profile</button>
          </div>
        </form>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <StatCard icon={<BookOpen size={22} />} label="Lessons created" value={user.lessonsCount ?? 0} tone="accent" />
        <StatCard icon={<Bookmark size={22} />} label="Lessons saved" value={user.favoritesCount ?? 0} tone="info" />
      </div>

      <h2 className="mb-5 mt-10 text-2xl font-bold">My public lessons</h2>
      <LessonGrid state={mine} getItems={(d) => d?.items} emptyTitle="You have no public lessons yet" />
    </div>
  );
}
