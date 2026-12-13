"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const people = [
    {
      flag: "🇵🇪",
      name: "Carlos",
      country: "Peru",
      style:
        "border-white/10 bg-white/[0.04] text-white",
      nameStyle: "text-white",
      countryStyle: "text-white/55",
    },
    {
      flag: "❤️",
      name: t.footerForever,
      country: "Forever Together",
      style:
        "border-pink-400/25 bg-gradient-to-b from-pink-500/[0.13] to-white/[0.035] text-pink-200 shadow-[0_0_45px_rgba(236,72,153,0.08)]",
      nameStyle: "text-pink-200",
      countryStyle: "text-white/70",
    },
    {
      flag: "🇻🇳",
      name: "Miu",
      country: "Vietnam",
      style:
        "border-white/10 bg-white/[0.04] text-white",
      nameStyle: "text-white",
      countryStyle: "text-white/55",
    },
  ];

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/10 bg-[#08070c]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(190,24,93,0.20),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-300/40 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-pink-300/20 bg-pink-400/[0.08] text-3xl shadow-[0_0_35px_rgba(236,72,153,0.12)]"
          >
            ❤️
          </div>

          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            {t.footerTitle}
          </h2>

          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
            {t.footerDescription}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3 sm:gap-5 md:mt-16">
          {people.map((person, index) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`rounded-3xl border px-6 py-8 backdrop-blur-xl transition-colors duration-300 sm:px-7 sm:py-9 ${person.style}`}
            >
              <div aria-hidden="true" className="text-4xl sm:text-5xl">
                {person.flag}
              </div>

              <h3 className={`mt-5 text-xl font-semibold sm:text-2xl ${person.nameStyle}`}>
                {person.name}
              </h3>

              <p className={`mt-2 text-sm tracking-wide ${person.countryStyle}`}>
                {person.country}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 sm:pt-10">
          <p className="text-sm leading-7 text-white/55 sm:text-base">
            {t.footer}
          </p>

          <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.28em] text-white/30 sm:text-xs">
            Carlos &amp; Miu Love <span className="mx-2 text-pink-300/60">•</span> Version 1.0
          </p>

          <p className="mt-5 text-xs text-white/25">
            Made with <span className="text-pink-300">♥</span> for us
          </p>
        </div>
      </div>
    </footer>
  );
}
