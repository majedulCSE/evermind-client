"use client";

import { motion } from "framer-motion";
import { Lightbulb, HeartHandshake, TrendingUp, ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const benefits = [
  { icon: Lightbulb, title: "Self-awareness", text: "Writing a lesson forces you to understand why something happened, not just what happened." },
  { icon: TrendingUp, title: "Better decisions", text: "A written lesson is a reminder. You stop repeating the same mistake because the answer is one click away." },
  { icon: HeartHandshake, title: "Empathy", text: "Reading how others handled loss, change and doubt makes it easier to understand the people around you." },
  { icon: ShieldCheck, title: "Resilience", text: "Seeing your own growth in writing proves that you survived what once felt impossible." },
];

export default function WhyLearning() {
  return (
    <section className="border-y border-line bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Why it matters" title="Why learning from life" highlight="matters" text="Experience only turns into wisdom when you stop and reflect on it." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="rounded-2xl border border-line bg-bg p-6"
            >
              <span className="mb-5 inline-flex rounded-xl bg-accent-soft p-3 text-accent"><b.icon size={22} /></span>
              <h3 className="mb-2 text-lg font-bold">{b.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
