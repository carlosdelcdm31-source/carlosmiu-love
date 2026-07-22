"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function FinalMessage() {
  const { t } = useLanguage();

  return (
    <section
      id="final"
      className="relative overflow-hidden py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[40px] border border-pink-500/20 bg-white/5 p-10 text-center shadow-2xl backdrop-blur-xl md:p-16"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 180,
            }}
            className="mb-8 text-7xl"
          >
            ❤️
          </motion.div>

          <h2 className="text-4xl font-black text-white md:text-6xl">
            {t.finalTitle}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />

          <div className="mx-auto mt-10 max-w-3xl space-y-8">
            <p className="text-lg leading-9 text-gray-300 md:text-xl">
              {t.finalParagraph1}
            </p>

            <p className="text-lg leading-9 text-gray-300 md:text-xl">
              {t.finalParagraph2}
            </p>

            <p className="text-lg leading-9 text-gray-300 md:text-xl">
              {t.finalParagraph3}
            </p>
          </div>

          <div className="mt-16 rounded-3xl border border-pink-500/20 bg-pink-500/5 p-8">
            <p className="text-2xl font-bold text-pink-300 md:text-3xl">
              {t.finalLove1}
            </p>

            <p className="mt-4 text-2xl font-bold text-pink-300 md:text-3xl">
              {t.finalLove2}
            </p>

            <p className="mt-4 text-2xl font-bold text-pink-300 md:text-3xl">
              {t.finalLove3}
            </p>
          </div>

          <div className="mt-16 border-t border-white/10 pt-10">
            <p className="text-lg text-gray-400">
              {t.finalSignature}
            </p>

            <motion.p
              animate={{
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
              className="mt-5 bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-5xl font-black text-transparent md:text-6xl"
            >
              Carlos ❤️ Para Miu
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}