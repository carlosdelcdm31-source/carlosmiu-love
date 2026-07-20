"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function FinalMessage() {
  const { t } = useLanguage();

  return (
    <section
      id="final"
      className="max-w-5xl mx-auto px-6 py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="rounded-[40px] border border-pink-500/30 bg-slate-900/80 p-10 md:p-16 text-center shadow-2xl"
      >
        <div className="mb-8 text-7xl">
          ❤️
        </div>

        <h2 className="text-4xl font-black md:text-6xl">
          {t.finalTitle}
        </h2>

        <p className="mt-8 text-xl leading-9 text-gray-300">
          {t.finalParagraph1}
        </p>

        <p className="mt-8 text-xl leading-9 text-gray-300">
          {t.finalParagraph2}
        </p>

        <p className="mt-8 text-xl leading-9 text-gray-300">
          {t.finalParagraph3}
        </p>

        <div className="mt-14">
          <p className="text-3xl font-bold text-pink-400">
            {t.finalLove1}
          </p>

          <p className="mt-2 text-3xl font-bold text-pink-400">
            {t.finalLove2}
          </p>

          <p className="mt-2 text-3xl font-bold text-pink-400">
            {t.finalLove3}
          </p>
        </div>

        <div className="mt-16 border-t border-pink-500/20 pt-10">
          <p className="text-lg text-gray-400">
            {t.finalSignature}
          </p>

          <p className="mt-4 text-5xl font-black text-pink-500">
            Carlos ❤️
          </p>

          <p className="mt-4 text-gray-500">
            {t.finalFor}
          </p>
        </div>
      </motion.div>
    </section>
  );
}