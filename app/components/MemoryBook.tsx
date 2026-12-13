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
    <section id="album" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(190,24,93,0.11),transparent_65%)]" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-pink-600/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-80 w-80 rounded-full bg-rose-500/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center sm:mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/[0.07] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-pink-200 sm:text-xs">
            <Sparkles size={13} />
            Our memories
            <Heart size={12} className="fill-pink-400 text-pink-400" />
          </span>

          <div className="mx-auto mt-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/25 bg-pink-400/[0.08] text-pink-200 shadow-[0_0_35px_rgba(236,72,153,0.12)]">
            <BookHeart size={30} />
          </div>

          <h2 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            {t.album}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-400 sm:text-base">
            Six chapters of moments we want to keep close, today and always.
          </p>
          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-transparent via-pink-400/65 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-6 sm:space-y-9">
            {memories.map((item, index) => (
              <motion.div
                key={`${item.date}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                className={`relative flex ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <div className="absolute left-6 top-7 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-pink-300/45 bg-[#160d16] text-xl shadow-[0_0_26px_rgba(236,72,153,0.2)] md:left-1/2">
                  {item.icon}
                </div>

                <motion.article
                  whileHover={{ y: -4 }}
                  className={`ml-[4.25rem] w-[calc(100%-4.25rem)] rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.065] to-white/[0.02] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:border-pink-300/30 sm:p-7 md:ml-0 md:w-[44%] ${
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-pink-400/70" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-pink-200 sm:text-xs">
                      {item.date}
                    </p>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">
                    {item.text}
                  </p>

                  <div className="mt-7 flex items-center gap-3">
                    <Heart size={14} className="fill-pink-400/70 text-pink-300" />
                    <div className="h-px flex-1 bg-gradient-to-r from-pink-400/50 to-transparent" />
                    <span className="font-serif text-xs italic text-pink-200/50">
                      Carlos & Miu
                    </span>
                  </div>
                </motion.article>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-16 text-center font-serif text-lg italic text-pink-200/65 sm:text-xl">
          Every memory has a place in our hearts ♡
        </p>
      </div>
    </section>
  );
}
