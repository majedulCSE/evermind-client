"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import LessonGrid from "@/components/LessonGrid";
import SectionHeading from "./SectionHeading";

// Featured Life Lessons and Most Saved Lessons share this layout
export default function LessonsSection({ endpoint, eyebrow, title, highlight, text, shaded = false }) {
  const { user, isPremium } = useAuth();
  // refetch when the viewer changes, because Premium lessons are blurred for Free users
  const state = useAsync(() => api(endpoint, { auth: "optional" }), [endpoint, user?.email ?? "", isPremium]);

  return (
    <section className={`py-20 ${shaded ? "border-y border-line bg-surface" : ""}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} text={text} />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
          <LessonGrid state={state} emptyTitle="Nothing here yet" emptyText="Lessons will appear here soon." />
        </motion.div>
        <div className="mt-10 flex justify-center">
          <Link href="/lessons" className="btn btn-ghost px-6 py-3">See all lessons <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
