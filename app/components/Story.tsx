"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Story() {
  const { t } = useLanguage();
  const events = [
    { date: t.chapter1Date, title: t.chapter1Title, text: t.chapter1Text, icon: "🎮" },
    { date: t.chapter2Date, title: t.chapter2Title, text: t.chapter2Text, icon: "💬" },
    { date: t.chapter3Date, title: t.chapter3Title, text: t.chapter3Text, icon: "❤️" },
    { date: t.chapter4Date, title: t.chapter4Title, text: t.chapter4Text, icon: "✨" },
  ];

  return (
    <section id="story" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(190,24,93,0.12),transparent_65%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <motion.header initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 text-center sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/[0.07] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-pink-200 sm:text-xs">
            <Sparkles size={13} /> {t.navbarStory} <Heart size={12} className="fill-pink-400 text-pink-400" />
          </span>
          <h2 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">{t.storyTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-400 sm:text-base">{t.heroSubtitle}</p>
          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        </motion.header>

        <div className="grid gap-5 md:grid-cols-2 md:gap-7">
          {events.map((event, index) => (
            <motion.article key={`${event.date}-${index}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: index * 0.06 }}
              className="relative min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.22)] backdrop-blur-xl transition hover:border-pink-300/30 sm:p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-pink-500/[0.08] blur-2xl" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-pink-300/30 bg-pink-500/10 text-2xl">{event.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-pink-200 sm:text-xs">{event.date}</span>
              </div>
              <h3 className="relative mt-5 break-words font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl">{event.title}</h3>
              <p className="relative mt-4 whitespace-pre-line break-words text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">{event.text}</p>
              <div className="relative mt-6 flex items-center gap-3">
                <Heart size={14} className="shrink-0 fill-pink-400/70 text-pink-300" />
                <div className="h-px flex-1 bg-gradient-to-r from-pink-400/50 to-transparent" />
                <span className="font-serif text-xs italic text-pink-200/60">Carlos & Miu</span>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-12 text-center font-serif text-lg italic text-pink-200/65 sm:text-xl">Carlos & Miu · Forever Together ♡</p>
      </div>
    </section>
  );
}
