"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function FinalMessage() {
  const { t } = useLanguage();

  return (
    <section
      id="final"
      className="relative isolate overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Soft romantic background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-pink-600/10 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2rem] border border-pink-300/20 bg-gradient-to-br from-[#21101f]/95 via-[#130d1c]/95 to-[#090912]/95 px-5 py-12 text-center shadow-[0_25px_90px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:rounded-[2.5rem] sm:px-10 sm:py-16 md:px-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/[0.04]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-pink-300/30 bg-pink-500/10 text-4xl shadow-[0_0_45px_rgba(236,72,153,0.16)] sm:h-24 sm:w-24 sm:text-5xl"
          >
            ❤️
          </motion.div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-pink-200/80 sm:text-sm">
            Carlos &amp; Miu · Forever Together
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            {t.finalTitle}
          </h2>

          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent sm:w-32" />

          <div className="mx-auto mt-9 max-w-3xl space-y-6 sm:mt-12 sm:space-y-8">
            <p className="text-base leading-8 text-white/75 sm:text-lg sm:leading-9 md:text-xl">
              {t.finalParagraph1}
            </p>

            <p className="text-base leading-8 text-white/75 sm:text-lg sm:leading-9 md:text-xl">
              {t.finalParagraph2}
            </p>

            <p className="text-base leading-8 text-white/75 sm:text-lg sm:leading-9 md:text-xl">
              {t.finalParagraph3}
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-pink-300/20 bg-gradient-to-br from-pink-500/[0.10] to-violet-500/[0.07] px-5 py-7 sm:mt-16 sm:px-8 sm:py-9">
            <div className="space-y-4">
              <p className="text-xl font-semibold text-pink-200 sm:text-2xl md:text-3xl">
                {t.finalLove1}
              </p>
              <p className="text-xl font-semibold text-pink-200 sm:text-2xl md:text-3xl">
                {t.finalLove2}
              </p>
              <p className="text-xl font-semibold text-pink-200 sm:text-2xl md:text-3xl">
                {t.finalLove3}
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 sm:mt-16 sm:pt-10">
            <p className="text-sm tracking-wide text-white/55 sm:text-base">
              {t.finalSignature}
            </p>

            <p className="mt-3 bg-gradient-to-r from-pink-300 via-rose-200 to-violet-300 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl md:text-5xl">
              Carlos ❤️ Miu
            </p>

            <p className="mt-3 text-sm font-medium tracking-[0.18em] text-pink-200/75 sm:text-base">
              {t.finalFor}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
