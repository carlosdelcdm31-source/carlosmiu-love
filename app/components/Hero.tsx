"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-pink-500/10 via-slate-950 to-slate-950" />

      <div className="relative z-10 max-w-5xl text-center">

        <motion.p
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 font-semibold uppercase tracking-[8px] text-pink-400"
        >
          {t.storyTitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-black leading-tight md:text-8xl"
        >
          {t.heroTitle}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-3xl font-bold text-pink-400 md:text-5xl"
        >
          {t.heroSubtitle}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-10 max-w-3xl text-xl leading-9 text-gray-300"
        >
          {t.welcomeText}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          <div className="rounded-3xl border border-pink-500/30 bg-slate-900/70 p-8">
            <div className="mb-4 text-5xl">📅</div>

            <h3 className="text-xl font-bold">
              {t.chapter1Title}
            </h3>

            <p className="mt-3 text-gray-300">
              {t.chapter1Date}
            </p>
          </div>

          <div className="rounded-3xl border border-pink-500/30 bg-slate-900/70 p-8">
            <div className="mb-4 text-5xl">❤️</div>

            <h3 className="text-xl font-bold">
              {t.chapter2Title}
            </h3>

            <p className="mt-3 text-gray-300">
              {t.chapter2Text}
            </p>
          </div>
          <div className="rounded-3xl border border-pink-500/30 bg-slate-900/70 p-8">
            <div className="mb-4 text-5xl">🌍</div>

            <h3 className="text-xl font-bold">
              {t.chapter3Title}
            </h3>

            <p className="mt-3 text-gray-300">
              {t.chapter3Text}
            </p>
          </div>
        </motion.div>

        <motion.a
          href="#story"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-16 inline-flex rounded-full bg-pink-500 px-10 py-5 text-lg font-bold text-white shadow-lg transition hover:bg-pink-600"
        >
          {t.storyTitle} ↓
        </motion.a>
        </div>
    </section>
  );
}