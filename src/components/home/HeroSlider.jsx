"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ArrowRight, PenLine, Sprout, Users } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    icon: PenLine,
    tag: "Capture it before it fades",
    heading: "Your life already taught you something",
    text: "Write down the moments that changed how you think, and keep them in one calm place you can return to.",
    primary: { label: "Start writing", href: "/dashboard/add-lesson" },
    secondary: { label: "Read public lessons", href: "/lessons" },
    bg: "linear-gradient(120deg, #0f1a33 0%, #1d2b53 55%, #3a4a86 100%)",
  },
  {
    icon: Sprout,
    tag: "Grow with every reflection",
    heading: "Turn hard days into wisdom",
    text: "Mistakes, losses and small wins all become lessons when you put them into words. Look back and see how far you came.",
    primary: { label: "Browse lessons", href: "/lessons" },
    secondary: { label: "Create an account", href: "/auth/register" },
    bg: "linear-gradient(120deg, #2a1220 0%, #6b2339 55%, #b4412f 100%)",
  },
  {
    icon: Users,
    tag: "Learn from other lives",
    heading: "Borrow wisdom from people who lived it",
    text: "Read honest stories from writers around the world, save the ones that stay with you and share what helped.",
    primary: { label: "Explore the community", href: "/lessons" },
    secondary: { label: "See Premium", href: "/pricing" },
    bg: "linear-gradient(120deg, #0d2a2f 0%, #14535a 55%, #2d8a8f 100%)",
  },
];

export default function HeroSlider() {
  return (
    <section aria-label="Welcome">
      <Swiper
        className="hero-swiper"
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
      >
        {slides.map((s) => (
          <SwiperSlide key={s.heading}>
            <div className="relative overflow-hidden px-4 py-20 text-white sm:px-6 md:py-28" style={{ background: s.bg }}>
              <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-white/5" aria-hidden="true" />
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto max-w-4xl px-6 text-center md:px-12"
              >
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
                  <s.icon size={14} /> {s.tag}
                </span>
                <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">{s.heading}</h1>
                <p className="mx-auto mt-5 max-w-2xl text-base text-white/85 sm:text-lg">{s.text}</p>
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href={s.primary.href} className="btn btn-light px-6 py-3">{s.primary.label} <ArrowRight size={16} /></Link>
                  <Link href={s.secondary.href} className="btn px-6 py-3 text-white" style={{ border: "1px solid rgba(255,255,255,.4)" }}>{s.secondary.label}</Link>
                </div>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
