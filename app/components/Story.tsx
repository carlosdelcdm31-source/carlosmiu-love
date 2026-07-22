"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Story() {
  const { t } = useLanguage();

  const events = [
    {
      date: t.chapter1Date,
      title: t.chapter1Title,
      text: t.chapter1Text,
      icon: "🎮",
    },
    {
      date: t.chapter2Date,
      title: t.chapter2Title,
      text: t.chapter2Text,
      icon: "💬",
    },
    {
      date: t.chapter3Date,
      title: t.chapter3Title,
      text: t.chapter3Text,
      icon: "❤️",
    },
    {
      date: t.chapter4Date,
      title: t.chapter4Title,
      text: t.chapter4Text,
      icon: "✨",
    },
  ];

  return (
    <section
      id="story"
      className="relative overflow-hidden py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: -35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.35em] text-pink-300">
            Love Story
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            {t.storyTitle}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 h-full w-[3px] rounded-full bg-gradient-to-b from-pink-500 via-rose-400 to-purple-500 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-16">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -70 : 70,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                }}
                className={`relative flex ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >
                <motion.div
                  whileHover={{
                    scale: 1.15,
                  }}
                  className="absolute left-2 flex h-14 w-14 items-center justify-center rounded-full border-4 border-pink-400 bg-white text-2xl shadow-[0_0_30px_rgba(236,72,153,.35)] md:left-1/2 md:-translate-x-1/2"
                >
                  {event.icon}
                </motion.div>

                <motion.div
                  whileHover={{
                    y: -6,
                  }}
                  className="ml-20 w-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition md:ml-0 md:w-[44%]"
                >
                  <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-pink-300">
                    {event.date}
                  </p>

                  <h3 className="mb-5 text-3xl font-black text-white">
                    {event.title}
                  </h3>

                  <p className="leading-8 text-gray-300">
                    {event.text}
                  </p>

                  <div className="mt-8 flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-pink-400" />
                    <div className="h-px flex-1 bg-gradient-to-r from-pink-500/70 to-transparent" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}