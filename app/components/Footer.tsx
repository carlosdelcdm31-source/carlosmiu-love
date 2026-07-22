"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.20),transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 text-6xl">❤️</div>

          <h2 className="text-4xl font-black text-white md:text-6xl">
            {t.footerTitle}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-300 md:text-xl">
            {t.footerDescription}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <motion.div
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl"
          >
            <div className="text-5xl">🇵🇪</div>

            <h3 className="mt-5 text-2xl font-bold text-white">
              Carlos
            </h3>

            <p className="mt-3 text-gray-400">
              Peru
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="rounded-3xl border border-pink-500/20 bg-gradient-to-b from-pink-500/10 to-white/5 p-8 shadow-xl backdrop-blur-xl"
          >
            <div className="text-5xl">❤️</div>

            <h3 className="mt-5 text-2xl font-bold text-pink-300">
              {t.footerForever}
            </h3>

            <p className="mt-3 text-gray-300">
              Forever Together
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl"
          >
            <div className="text-5xl">🇻🇳</div>

            <h3 className="mt-5 text-2xl font-bold text-white">
              Miu
            </h3>

            <p className="mt-3 text-gray-400">
              Vietnam
            </p>
          </motion.div>

        </div>

        <div className="mt-20 border-t border-white/10 pt-10">

          <p className="text-lg text-gray-400">
            {t.footer}
          </p>

          <p className="mt-5 text-sm tracking-[0.25em] text-gray-500 uppercase">
            Carlos & Miu Love • Version 1.0
          </p>

        </div>

      </div>
    </footer>
  );
}