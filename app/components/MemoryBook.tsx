"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function MemoryBook() {
  const { t } = useLanguage();

  const memories = [
    {
      date: t.memory1Date,
      title: t.memory1Title,
      text: t.memory1Text,
      icon: "🌸",
    },
    {
      date: t.memory2Date,
      title: t.memory2Title,
      text: t.memory2Text,
      icon: "💕",
    },
    {
      date: t.memory3Date,
      title: t.memory3Title,
      text: t.memory3Text,
      icon: "✈️",
    },
    {
      date: t.memory4Date,
      title: t.memory4Title,
      text: t.memory4Text,
      icon: "📸",
    },
    {
      date: t.memory5Date,
      title: t.memory5Title,
      text: t.memory5Text,
      icon: "💍",
    },
    {
      date: t.memory6Date,
      title: t.memory6Title,
      text: t.memory6Text,
      icon: "❤️",
    },
  ];

  return (
    <section
      id="album"
      className="relative overflow-hidden py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.35em] text-pink-300">
            Love Story
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            {t.album}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-pink-500/50 via-pink-400/20 to-transparent md:block" />

          <div className="space-y-10">
            {memories.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="relative md:pl-20"
              >
                <div className="absolute left-0 top-6 hidden h-12 w-12 items-center justify-center rounded-full border border-pink-500/40 bg-slate-900 text-2xl shadow-lg md:flex">
                  {item.icon}
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-pink-500/40">
                  <p className="text-sm font-bold uppercase tracking-[0.35em] text-pink-400">
                    {item.date}
                  </p>

                  <h3 className="mt-4 text-3xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-5 text-lg leading-8 text-gray-300">
                    {item.text}
                  </p>

                  <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-pink-500/40 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}