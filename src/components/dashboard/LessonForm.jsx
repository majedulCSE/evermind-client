"use client";

import { useState } from "react";
import Link from "next/link";
import { Upload, X, Lock } from "lucide-react";
import { CATEGORIES, TONES } from "@/lib/constants";
import { uploadImage } from "@/lib/upload";
import { notify } from "@/lib/notify";
import { useAuth } from "@/providers/AuthProvider";
import { Spinner } from "@/components/ui/kit";

function Field({ label, id, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

const EMPTY = { title: "", description: "", category: CATEGORIES[0], emotionalTone: TONES[0], imageUrl: "", visibility: "public", accessLevel: "free" };

// shared by Add Lesson and Update Lesson
export default function LessonForm({ initial, onSubmit, busy, submitLabel = "Publish lesson" }) {
  const { isPremium, role } = useAuth();
  const canPremium = isPremium || role === "admin";
  const [f, setF] = useState(initial ? { ...EMPTY, ...initial } : EMPTY);
  const [uploading, setUploading] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file); // imgBB
      setF((s) => ({ ...s, imageUrl: url }));
      notify.success("Image uploaded");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ ...f, accessLevel: canPremium ? f.accessLevel : "free" });
  };

  return (
    <form onSubmit={submit} className="card space-y-5 p-5 sm:p-8">
      <Field label="Lesson title" id="title">
        <input id="title" className="input" required minLength={3} maxLength={120} value={f.title} onChange={set("title")} placeholder="e.g. I stopped saying yes to everything" />
      </Field>
      <Field label="Full description, story or insight" id="description" hint="Write what happened and what you learned from it.">
        <textarea id="description" className="input min-h-52" required minLength={20} maxLength={8000} value={f.description} onChange={set("description")} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category" id="category">
          <select id="category" className="input" value={f.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
        <Field label="Emotional tone" id="tone">
          <select id="tone" className="input" value={f.emotionalTone} onChange={set("emotionalTone")}>{TONES.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
        <Field label="Privacy" id="visibility">
          <select id="visibility" className="input" value={f.visibility} onChange={set("visibility")}>
            <option value="public">Public (everyone can read)</option>
            <option value="private">Private (only me)</option>
          </select>
        </Field>
        <Field label="Access level" id="access">
          <select id="access" className="input" value={canPremium ? f.accessLevel : "free"} onChange={set("accessLevel")} disabled={!canPremium}>
            <option value="free">Free</option>
            <option value="premium">Premium</option>
          </select>
          {!canPremium && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-muted"><Lock size={12} /> Only Premium members can create Premium lessons. <Link href="/pricing" className="font-bold text-accent hover:underline">Upgrade</Link></p>
          )}
        </Field>
      </div>

      <div>
        <span className="label">Image (optional)</span>
        {f.imageUrl ? (
          <div className="relative inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.imageUrl} alt="Lesson preview" className="h-36 w-60 rounded-xl border border-line object-cover" />
            <button type="button" onClick={() => setF((s) => ({ ...s, imageUrl: "" }))} className="absolute -right-2 -top-2 rounded-full bg-err-fg p-1 text-white" aria-label="Remove image"><X size={14} /></button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line px-6 py-8 text-sm text-muted transition hover:border-accent">
            {uploading ? <Spinner /> : <Upload size={22} />}
            {uploading ? "Uploading..." : "Click to upload an image (max 5MB)"}
            <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={uploading} />
          </label>
        )}
      </div>

      <div className="flex justify-end border-t border-line pt-5">
        <button type="submit" className="btn btn-primary px-8" disabled={busy || uploading}>{busy && <Spinner size={16} className="text-white" />} {submitLabel}</button>
      </div>
    </form>
  );
}
