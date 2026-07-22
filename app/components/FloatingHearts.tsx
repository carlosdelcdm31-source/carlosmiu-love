"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Heart = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  emoji: string;
};

const EMOJIS = ["❤️", "💖", "💕", "💗", "💞"];

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 22 }, () => ({
      left: Math.random() * 100,
      size: 18 + Math.random() * 26,
      duration: 12 + Math.random() * 10,
      delay: Math.random() * 10,
      drift: (Math.random() - 0.5) * 140,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    }));

    setHearts(generated);
  }, []);

  if (hearts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      {hearts.map((heart, index) => (
        <motion.div
          key={index}
          className="absolute drop-shadow-[0_0_10px_rgba(236,72,153,0.35)]"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            bottom: "-60px",
          }}
          animate={{
            y: [0, -1400],
            x: [0, heart.drift],
            rotate: [0, 180, 360],
            scale: [0.8, 1.15, 1],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  );
}