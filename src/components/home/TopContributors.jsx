"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { Avatar, Skeleton, EmptyState } from "@/components/ui/kit";
import SectionHeading from "./SectionHeading";

export default function TopContributors() {
  // MongoDB aggregation: most lessons created in the last 7 days
  const { data, loading } = useAsync(() => api("/stats/top-contributors"), []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Community" title="Top contributors of the" highlight="week" text={data?.period === "all" ? "A quiet week, so here are our most active writers overall." : "Writers who shared the most lessons in the last 7 days."} />
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-28" />)}</div>
      ) : !data?.items?.length ? (
        <EmptyState title="No contributors yet" />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((c, i) => (
            <motion.div key={c._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }}>
              <Link href={`/authors/${c._id}`} className="card flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative">
                  <Avatar src={c.photoURL} name={c.name} size={56} />
                  {i < 3 && <span className="absolute -right-1 -top-1 rounded-full bg-warn-bg p-1 text-warn-fg"><Trophy size={12} /></span>}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bold">{c.name}</p>
                  <p className="text-sm text-muted"><b className="text-ink">{c.lessonsCount}</b> lesson{c.lessonsCount === 1 ? "" : "s"} · {c.likes} likes</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
