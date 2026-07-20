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
    <section id="story" className="py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center text-4xl font-black text-white md:text-6xl"
        >
          {t.storyTitle}
        </motion.h2>

        <div className="relative">
          <div className="absolute left-6 top-0 h-full w-1 rounded-full bg-gradient-to-b from-pink-500 via-rose-400 to-purple-500 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-16">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -80 : 80,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`relative flex ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >
                <div className="absolute left-2 flex h-12 w-12 items-center justify-center rounded-full border-4 border-pink-400 bg-white text-2xl shadow-xl md:left-1/2 md:-translate-x-1/2">
                  {event.icon}
                </div>

                <div className="ml-20 w-full rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/15 md:ml-0 md:w-[44%]">

                  <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-pink-300">
                    {event.date}
                  </p>

                  <h3 className="mb-5 text-3xl font-bold text-white">
                    {event.title}
                  </h3>

                  <p className="text-lg leading-9 text-gray-300">
                    {event.text}
                  </p>

                  <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-pink-500/60 to-transparent" />

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}