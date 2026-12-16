import Link from "next/link";
import { BookOpenText } from "lucide-react";
import { SITE_NAME } from "@/lib/constants";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE_NAME} home`}>
      <span className="rounded-xl p-2 text-white" style={{ background: "#d6432a" }}><BookOpenText size={18} strokeWidth={2.4} /></span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>{SITE_NAME}</span>
    </Link>
  );
}
