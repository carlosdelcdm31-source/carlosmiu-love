"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Countdown() {
  const { t } = useLanguage();

  // Fecha original conservada: 13 de julio de 2025.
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
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTime({ days, hours, minutes, seconds });
    }

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    { label: t.countdownDays, value: time.days, icon: "📅" },
    { label: t.countdownHours, value: time.hours, icon: "⏰" },
    { label: t.countdownMinutes, value: time.minutes, icon: "🕒" },
    { label: t.countdownSeconds, value: time.seconds, icon: "❤️" },
  ];

  return (
    <section
      id="countdown"
      className="relative mt-20 overflow-hidden px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(190,24,93,0.14),transparent_65%)]" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-pink-600/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-rose-500/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-pink-300/20 bg-gradient-to-br from-[#21101f]/95 via-[#120b14]/95 to-[#0d080e]/95 p-6 shadow-[0_25px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10 md:p-14">
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(rgba(255,255,255,0.8)_0.7px,transparent_0.7px)] [background-size:18px_18px]" />

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/[0.07] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-pink-200 sm:text-xs">
              <Sparkles size={13} />
              Every second together
              <Heart size={12} className="fill-pink-400 text-pink-400" />
            </span>

            <h3 className="mt-6 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              {t.countdownTitle}
            </h3>

            <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-stone-300 sm:text-base">
              Every second is another beautiful memory together.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-pink-300/15 bg-white/[0.045] p-4 text-center shadow-[0_14px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-300 hover:border-pink-300/35 hover:bg-pink-500/[0.07] sm:rounded-3xl sm:p-7"
              >
                <div className="mb-3 text-3xl sm:mb-5 sm:text-4xl">
                  {card.icon}
                </div>

                <motion.div
                  key={card.value}
                  initial={{ scale: 0.88, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.22 }}
                  className="text-4xl font-semibold tabular-nums tracking-tight text-white sm:text-5xl md:text-6xl"
                >
                  {String(card.value).padStart(2, "0")}
                </motion.div>

                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-pink-200 sm:mt-4 sm:text-xs sm:tracking-[0.28em]">
                  {card.label}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-9 text-center font-serif text-sm italic tracking-wide text-pink-200/65 sm:mt-12 sm:text-base">
            Carlos & Miu · Every moment matters ♡
          </p>
        </div>
      </div>
    </section>
  );
}
