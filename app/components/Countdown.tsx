"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Countdown() {
  const { t } = useLanguage();

  const startDate = new Date("2025-07-13T00:00:00");

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    function update() {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor(
        (diff % (1000 * 60)) / 1000
      );

      setTime({
        days,
        hours,
        minutes,
        seconds,
      });
    }

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      label: t.countdownDays,
      value: time.days,
      icon: "📅",
    },
    {
      label: t.countdownHours,
      value: time.hours,
      icon: "⏰",
    },
    {
      label: t.countdownMinutes,
      value: time.minutes,
      icon: "🕒",
    },
    {
      label: t.countdownSeconds,
      value: time.seconds,
      icon: "❤️",
    },
  ];

  return (
    <section className="relative mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 via-transparent to-pink-500/5" />

      <div className="relative rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-12">

        <motion.h3
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-3xl font-black text-white md:text-4xl"
        >
          {t.countdownTitle}
        </motion.h3>

        <div className="mx-auto mt-5 h-1 w-28 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />

        <p className="mt-5 text-center text-gray-300">
          Every second is another beautiful memory together.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {cards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="rounded-3xl border border-pink-500/20 bg-gradient-to-b from-white/10 to-white/5 p-7 text-center shadow-xl backdrop-blur-xl"
            >
              <div className="mb-4 text-4xl">
                {card.icon}
              </div>

              <motion.div
                key={card.value}
                initial={{
                  scale: 0.85,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="text-5xl font-black tracking-tight text-white md:text-6xl"
              >
                {String(card.value).padStart(2, "0")}
              </motion.div>

              <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-pink-300">
                {card.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}