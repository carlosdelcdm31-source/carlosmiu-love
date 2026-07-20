"use client";

import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/10 bg-gradient-to-b from-slate-900 to-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ec489933,transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-black text-white"
        >
          ❤️ {t.footerTitle} ❤️
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-300"
        >
          {t.footerDescription}
        </motion.p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <div className="rounded-2xl border border-white/10 bg-white/10 px-8 py-5 backdrop-blur-xl">
            <div className="text-3xl">🇵🇪</div>
            <p className="mt-2 font-bold text-white">
              Carlos
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 px-8 py-5 backdrop-blur-xl">
            <div className="text-3xl">❤️</div>
            <p className="mt-2 font-bold text-white">
              {t.footerForever}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 px-8 py-5 backdrop-blur-xl">
            <div className="text-3xl">🇻🇳</div>
            <p className="mt-2 font-bold text-white">
              Miu
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-gray-400">
            {t.footer}
          </p>
        </div>
      </div>
    </footer>
  );
}