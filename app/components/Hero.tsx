"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowDown, CalendarDays, MessageCircleHeart, Globe2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  const highlights = [
    { icon: CalendarDays, date: t.chapter1Date, title: t.chapter1Title, text: t.chapter1Text },
    { icon: MessageCircleHeart, date: t.chapter2Date, title: t.chapter2Title, text: t.chapter2Text },
    { icon: Globe2, date: t.chapter3Date, title: t.chapter3Title, text: t.chapter3Text },
  ];

  return (
    <section id="top" className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#090609] px-5 pb-20 pt-32 sm:px-8">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_20%,rgba(190,24,93,0.24),transparent_55%),linear-gradient(180deg,#100811_0%,#090609_65%,#090609_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="pointer-events-none absolute -left-32 top-1/4 -z-10 h-72 w-72 rounded-full bg-pink-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 -z-10 h-80 w-80 rounded-full bg-rose-500/10 blur-[110px]" />

      <div className="mx-auto w-full max-w-6xl text-center">
        <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/[0.07] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-pink-200 sm:text-xs">
          <Sparkles size={14} className="text-pink-300" /> {t.storyTitle} <Heart size={13} className="fill-pink-400 text-pink-400" />
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }}
          className="mx-auto max-w-5xl font-serif text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          {t.heroTitle}
        </motion.h1>

        <motion.div initial={{ opacity: 0, scaleX: 0.5 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 0.8, delay: 0.35 }}
          className="mx-auto mt-7 h-px w-28 bg-gradient-to-r from-transparent via-pink-300 to-transparent sm:w-40" />

        <motion.h2 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 font-serif text-2xl italic text-pink-300 sm:text-3xl md:text-4xl">{t.heroSubtitle}</motion.h2>

        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55 }}
          className="mx-auto mt-7 max-w-3xl whitespace-pre-line text-base leading-8 text-stone-300 sm:text-lg sm:leading-9">{t.welcomeText}</motion.p>

        <div className="mt-12 grid gap-4 text-left md:grid-cols-3 md:gap-5">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.date + index} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.65 + index * 0.12 }}
                className="group relative overflow-hidden rounded-3xl border border-pink-200/15 bg-gradient-to-br from-[#35152d]/90 via-[#1b1020]/95 to-[#100b16] p-5 shadow-[0_20px_65px_rgba(0,0,0,0.3)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-pink-300/45 sm:p-7">
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-pink-500/10 blur-2xl transition group-hover:bg-pink-500/20" />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-pink-200/20 bg-pink-400/10 text-pink-200">
                    <Icon size={23} />
                  </span>
                  <span className="rounded-full border border-pink-200/20 bg-black/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-pink-200">{item.date}</span>
                </div>
                <h3 className="relative mt-5 font-serif text-xl font-semibold leading-snug text-white sm:text-2xl">{item.title}</h3>
                <p className="relative mt-3 text-sm leading-7 text-stone-300">{item.text}</p>
                <div className="mt-5 flex items-center gap-2 text-pink-300/80"><Heart size={13} className="fill-current" /><span className="text-xs tracking-wider">Carlos & Miu</span></div>
              </motion.article>
            );
          })}
        </div>

        <motion.a href="#story" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.05 }}
          whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
          className="mt-12 inline-flex items-center gap-3 rounded-full border border-pink-300/30 bg-gradient-to-r from-pink-600 to-rose-500 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_10px_35px_rgba(225,29,100,0.25)] transition hover:shadow-[0_12px_42px_rgba(225,29,100,0.4)] sm:px-10 sm:py-5 sm:text-base">
          {t.storyTitle} <ArrowDown size={18} />
        </motion.a>
        <p className="mt-8 font-serif text-xs italic tracking-[0.2em] text-pink-200/40">Carlos & Miu · Forever Together</p>
      </div>
    </section>
  );
}
