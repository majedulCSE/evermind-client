"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import LessonForm from "@/components/dashboard/LessonForm";
import { PageHeader, PageLoader, ErrorBox } from "@/components/ui/kit";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";

export default function UpdateLessonPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data, loading, error } = useAsync(() => api(`/lessons/${id}`, { auth: true }), [id]);
  const [busy, setBusy] = useState(false);

  if (loading) return <PageLoader />;
  if (error) return <ErrorBox message={error.message} />;
  if (!data.isOwner) return <ErrorBox message="You can only edit your own lessons." />;

  const submit = async (payload) => {
    setBusy(true);
    try {
      await api(`/lessons/${id}`, { method: "PUT", auth: true, body: payload });
      notify.success("Lesson updated");
      router.push("/dashboard/my-lessons");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Update lesson" subtitle="Change anything you like. Your name and email stay the same." />
      <LessonForm initial={data} onSubmit={submit} busy={busy} submitLabel="Save changes" />
    </div>
  );
}
