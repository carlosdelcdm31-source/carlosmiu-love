"use client";

import { motion } from "framer-motion";

export default function FloatingHearts() {
  const hearts = Array.from({ length: 20 });

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400/30"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${18 + Math.random() * 24}px`,
            bottom: "-40px",
          }}
          animate={{
            y: [-20, -1200],
            x: [0, (Math.random() - 0.5) * 120],
            rotate: [0, 360],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 12 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear",
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}