"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function LoveLetter() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <section
      id="carta"
      className="max-w-5xl mx-auto px-6 py-24"
    >
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center text-5xl font-bold mb-12 text-white"
      >
        {t.loveLetter}
      </motion.h2>

      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer rounded-3xl border border-pink-500/40 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-[1.02]"
      >
        <div className="text-6xl mb-4 text-center">❤️</div>

        <h3 className="text-2xl font-bold text-center text-white">
          {open ? t.letterClose : t.letterOpen}
        </h3>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden"
            >
              <div className="mt-10 space-y-7 text-lg leading-9 text-gray-300">

                <p className="text-2xl font-semibold text-pink-400">
                  {t.letterGreeting}
                </p>

                <p>{t.letterParagraph1}</p>

                <p>{t.letterParagraph2}</p>

                <p>{t.letterParagraph3}</p>

                <p>{t.letterParagraph4}</p>

                <p>{t.letterParagraph5}</p>

                <p>{t.letterParagraph6}</p>

                <p>{t.letterParagraph7}</p>

                <p>{t.letterParagraph8}</p>

                <div className="pt-6 border-t border-pink-500/30">
                  <p className="text-center text-3xl font-bold text-pink-400">
                    {t.letterLove}
                  </p>

                  <p className="mt-8 text-center text-xl text-white">
                    {t.letterSignature}
                  </p>

                  <p className="text-center text-4xl font-black text-pink-500 mt-3">
                    {t.letterName}
                  </p>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}