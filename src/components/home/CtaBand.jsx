"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CtaBand() {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="hero-bg rounded-3xl p-10 text-center text-white sm:p-14">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What did this year teach you?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">Write it down today. It takes five minutes, and a future version of you will be grateful.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/dashboard/add-lesson" className="btn btn-light px-7 py-3">Write a lesson</Link>
          <Link href="/lessons" className="btn px-7 py-3 text-white" style={{ border: "1px solid rgba(255,255,255,.4)" }}>Read lessons first</Link>
        </div>
      </motion.div>
    </section>
  );
}
