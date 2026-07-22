"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-pink-500/10 via-slate-950 to-slate-950" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.18),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-sm font-semibold uppercase tracking-[10px] text-pink-400 md:text-base"
        >
          {t.storyTitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-black leading-tight text-white md:text-7xl lg:text-8xl"
        >
          {t.heroTitle}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-2xl font-bold text-pink-400 md:text-4xl"
        >
          {t.heroSubtitle}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-10 max-w-3xl text-lg leading-9 text-gray-300 md:text-xl"
        >
          {t.welcomeText}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          <div className="rounded-3xl border border-pink-500/20 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-pink-500/50">
            <div className="mb-5 text-5xl">📅</div>

            <h3 className="text-xl font-bold text-white">
              {t.chapter1Title}
            </h3>

            <p className="mt-3 text-gray-300">
              {t.chapter1Date}
            </p>
          </div>

          <div className="rounded-3xl border border-pink-500/20 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-pink-500/50">
            <div className="mb-5 text-5xl">❤️</div>

            <h3 className="text-xl font-bold text-white">
              {t.chapter2Title}
            </h3>

            <p className="mt-3 text-gray-300">
              {t.chapter2Text}
            </p>
          </div>

          <div className="rounded-3xl border border-pink-500/20 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-pink-500/50">
            <div className="mb-5 text-5xl">🌍</div>

            <h3 className="text-xl font-bold text-white">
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
          whileTap={{ scale: 0.96 }}
          className="mt-16 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-10 py-5 text-lg font-bold text-white shadow-[0_0_30px_rgba(236,72,153,0.35)] transition"
        >
          {t.storyTitle}
          <span>↓</span>
        </motion.a>
      </div>
    </section>
  );
}