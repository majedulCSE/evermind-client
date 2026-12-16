"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleCheck, CircleX, Star } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { PageLoader } from "@/components/ui/kit";

// React strict mode runs effects twice in dev. Share one request per Stripe session.
const inflight = new Map();

function Confirm() {
  const sessionId = useSearchParams().get("session_id");
  const { refresh } = useAuth();

  const { error, loading } = useAsync(async () => {
    if (!sessionId) throw new Error("Missing payment session");
    if (!inflight.has(sessionId)) {
      inflight.set(
        sessionId,
        (async () => {
          // the server asks Stripe if the payment is really paid, then sets isPremium (the webhook does the same)
          const result = await api("/payment/verify", { method: "POST", auth: true, body: { sessionId } });
          refresh(); // the whole site now knows the user is Premium
          notify.success("Payment successful. You are now Premium!");
          import("canvas-confetti").then((m) => m.default({ particleCount: 130, spread: 85, origin: { y: 0.6 } }));
          return result;
        })()
      );
    }
    return inflight.get(sessionId);
  }, [sessionId]);

  if (loading) return <PageLoader label="Confirming your payment with Stripe..." />;

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      {error ? (
        <>
          <span className="mb-4 rounded-2xl bg-err-bg p-4 text-err-fg"><CircleX size={36} /></span>
          <h1 className="text-2xl font-bold">Payment not confirmed</h1>
          <p className="mt-2 text-sm text-muted">{error.message}</p>
          <Link href="/pricing" className="btn btn-primary mt-6">Back to pricing</Link>
        </>
      ) : (
        <>
          <span className="mb-4 rounded-2xl bg-ok-bg p-4 text-ok-fg"><CircleCheck size={36} /></span>
          <h1 className="text-3xl font-bold">Welcome to Premium <Star className="inline text-warn-fg" size={24} fill="currentColor" /></h1>
          <p className="mt-2 text-sm text-muted">Your payment was successful. Every Premium lesson is now unlocked.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/lessons" className="btn btn-primary">Read lessons</Link>
            <Link href="/dashboard/add-lesson" className="btn btn-ghost">Write a Premium lesson</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function SuccessClient() {
  return (
    <RequireAuth>
      <Confirm />
    </RequireAuth>
  );
}
