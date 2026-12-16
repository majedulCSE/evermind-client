"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LessonForm from "@/components/dashboard/LessonForm";
import { PageHeader } from "@/components/ui/kit";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";

export default function AddLessonPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [limitHit, setLimitHit] = useState(false);

  const submit = async (payload) => {
    setBusy(true);
    try {
      await api("/lessons", { method: "POST", auth: true, body: payload });
      notify.success("Lesson published");
      router.push("/dashboard/my-lessons");
    } catch (err) {
      if (err.code === "LIMIT_REACHED") setLimitHit(true);
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Add a new lesson" subtitle="Write what life taught you. You can change it later." />
      {limitHit ? (
        <div className="card p-8 text-center">
          <h2 className="text-lg font-bold">Free plan limit reached</h2>
          <p className="mt-2 text-sm text-muted">Free members can create up to 10 lessons. Upgrade to Premium to write without a limit.</p>
          <Link href="/pricing" className="btn btn-accent mt-6">Upgrade to Premium</Link>
        </div>
      ) : (
        <LessonForm onSubmit={submit} busy={busy} />
      )}
    </div>
  );
}
