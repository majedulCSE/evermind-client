import Link from "next/link";
import { CircleAlert } from "lucide-react";

export const metadata = { title: "Payment cancelled | Evermind" };

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <span className="mb-4 rounded-2xl bg-warn-bg p-4 text-warn-fg"><CircleAlert size={36} /></span>
      <h1 className="text-2xl font-bold">Payment cancelled</h1>
      <p className="mt-2 text-sm text-muted">No money was taken. You can upgrade whenever you are ready.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/pricing" className="btn btn-primary">Back to pricing</Link>
        <Link href="/lessons" className="btn btn-ghost">Browse lessons</Link>
      </div>
    </div>
  );
}
