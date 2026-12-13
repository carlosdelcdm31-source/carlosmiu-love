"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, BookHeart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function MemoryBook() {
  const { t } = useLanguage();
  const memories = [
    { date: t.memory1Date, title: t.memory1Title, text: t.memory1Text, icon: "🌸" },
    { date: t.memory2Date, title: t.memory2Title, text: t.memory2Text, icon: "💕" },
    { date: t.memory3Date, title: t.memory3Title, text: t.memory3Text, icon: "✈️" },
    { date: t.memory4Date, title: t.memory4Title, text: t.memory4Text, icon: "📸" },
    { date: t.memory5Date, title: t.memory5Title, text: t.memory5Text, icon: "💍" },
    { date: t.memory6Date, title: t.memory6Title, text: t.memory6Text, icon: "❤️" },
  ];

  return (
    <section id="album" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(190,24,93,0.11),transparent_65%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <motion.header initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 text-center sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/[0.07] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-pink-200 sm:text-xs">
            <Sparkles size={13} /> {t.navbarAlbum} <Heart size={12} className="fill-pink-400 text-pink-400" />
          </span>
          <div className="mx-auto mt-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/25 bg-pink-400/[0.08] text-pink-200"><BookHeart size={30} /></div>
          <h2 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">{t.album}</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-400 sm:text-base">{t.heroSubtitle}</p>
          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        </motion.header>

        <div className="grid gap-5 md:grid-cols-2 md:gap-7">
          {memories.map((item, index) => (
            <motion.article key={`${item.date}-${index}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: index * 0.04 }}
              className="relative min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.065] to-white/[0.02] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.2)] backdrop-blur-xl transition hover:border-pink-300/30 sm:p-7">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-pink-500/[0.07] blur-2xl" />
              <div className="relative flex flex-wrap items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-pink-300/30 bg-pink-500/10 text-xl">{item.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-pink-200 sm:text-xs">{item.date}</span>
              </div>
              <h3 className="relative mt-5 break-words font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl">{item.title}</h3>
              <p className="relative mt-4 whitespace-pre-line break-words text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">{item.text}</p>
              <div className="relative mt-6 flex items-center gap-3">
                <Heart size={14} className="shrink-0 fill-pink-400/70 text-pink-300" />
                <div className="h-px flex-1 bg-gradient-to-r from-pink-400/50 to-transparent" />
                <span className="font-serif text-xs italic text-pink-200/60">Carlos & Miu</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
