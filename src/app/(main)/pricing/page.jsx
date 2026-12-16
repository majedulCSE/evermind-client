"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, Star, ShieldCheck } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";
import { Spinner } from "@/components/ui/kit";

const rows = [
  ["Lessons you can create", "Up to 10", "Unlimited"],
  ["Read Free lessons", true, true],
  ["Read Premium lessons", false, true],
  ["Create Premium (paid) lessons", false, true],
  ["Like, save and comment on Premium lessons", false, true],
  ["Favorites, comments and activity streak", true, true],
  ["Premium badge next to your name", false, true],
];

function Cell({ v, highlight }) {
  if (v === true) return <Check size={20} className="mx-auto text-ok-fg" aria-label="Included" />;
  if (v === false) return <X size={20} className="mx-auto text-muted" aria-label="Not included" />;
  return <span className={`text-sm font-bold ${highlight ? "text-accent" : ""}`}>{v}</span>;
}

function Pricing() {
  const { isPremium } = useAuth();
  const [busy, setBusy] = useState(false);

  const upgrade = async () => {
    setBusy(true);
    try {
      const { url } = await api("/create-checkout-session", { method: "POST", auth: true });
      window.location.href = url; // Stripe Checkout
    } catch (err) {
      notify.error(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Free or <span className="text-accent">Premium</span></h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted">Pay once, keep it for life. No subscription, no renewals.</p>
      </div>

      {isPremium ? (
        <div className="card mx-auto max-w-md p-10 text-center">
          <span className="mx-auto mb-4 inline-flex rounded-full bg-warn-bg p-4 text-warn-fg"><Star size={30} fill="currentColor" /></span>
          <h2 className="text-2xl font-bold">You are Premium</h2>
          <p className="mt-2 text-sm text-muted">Thank you for supporting Evermind. Every Premium lesson is unlocked for you.</p>
          <Link href="/lessons" className="btn btn-primary mt-6">Read Premium lessons</Link>
        </div>
      ) : (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="bg-surface-2">
                    <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-muted">Feature</th>
                    <th className="px-5 py-4 text-center text-sm font-bold">Free</th>
                    <th className="px-5 py-4 text-center text-sm font-bold text-accent">Premium ★</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, free, premium]) => (
                    <tr key={label} className="border-t border-line">
                      <td className="px-5 py-4 text-sm">{label}</td>
                      <td className="px-5 py-4 text-center"><Cell v={free} /></td>
                      <td className="px-5 py-4 text-center"><Cell v={premium} highlight /></td>
                    </tr>
                  ))}
                  <tr className="border-t border-line bg-surface-2">
                    <td className="px-5 py-4 text-sm font-bold">Price</td>
                    <td className="px-5 py-4 text-center text-sm font-bold">৳0</td>
                    <td className="px-5 py-4 text-center text-lg font-extrabold text-accent">৳1500 <span className="text-xs font-semibold text-muted">one-time</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button onClick={upgrade} disabled={busy} className="btn btn-accent px-10 py-3.5 text-base">
              {busy ? <><Spinner size={18} className="text-white" /> Connecting to Stripe...</> : <><Star size={17} /> Upgrade to Premium</>}
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted"><ShieldCheck size={14} /> Secured by Stripe. We never see your card details.</p>
          </div>
        </>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <RequireAuth>
      <Pricing />
    </RequireAuth>
  );
}
