"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Countdown() {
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
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTime({ days, hours, minutes, seconds });
    }

    update();

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  const cards = [
    { label: "Días", value: time.days },
    { label: "Horas", value: time.hours },
    { label: "Minutos", value: time.minutes },
    { label: "Segundos", value: time.seconds },
  ];

  return (
    <div className="mt-10">
      <h3 className="mb-8 text-center text-2xl font-bold text-pink-300">
        ❤️ Tiempo que llevamos juntos ❤️
      </h3>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {cards.map((card) => (
          <motion.div
            key={card.label}
            whileHover={{ scale: 1.05 }}
            className="rounded-3xl border border-pink-400/20 bg-white/10 p-6 text-center shadow-xl backdrop-blur-xl"
          >
            <motion.div
              key={card.value}
              initial={{ scale: 0.8, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="text-5xl font-black text-white"
            >
              {String(card.value).padStart(2, "0")}
            </motion.div>

            <p className="mt-3 text-sm uppercase tracking-widest text-pink-300">
              {card.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}