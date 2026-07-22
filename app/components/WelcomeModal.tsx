"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  useLanguage,
  type Language,
} from "../context/LanguageContext";

const STORAGE_KEY = "carlosmiu_welcome_v1";

export default function WelcomeModal() {
  const { t, language, setLanguage } = useLanguage();

  const [open, setOpen] = useState(false);

  useEffect(() => {
    const viewed = localStorage.getItem(STORAGE_KEY);

    if (!viewed) {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleEnter = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 px-5 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{
              scale: 0.85,
              opacity: 0,
              y: 40,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
            }}
            exit={{
              scale: 0.9,
              opacity: 0,
              y: 30,
            }}
            transition={{
              duration: 0.45,
            }}
            className="relative w-full max-w-2xl overflow-hidden rounded-[36px] border border-pink-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-pink-950 shadow-[0_0_60px_rgba(236,72,153,0.25)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.15),transparent_60%)]" />

            <div className="relative p-8 text-center md:p-12">
              {/* Selector de idioma */}
              <div className="mb-8 flex justify-end">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-md">
                  <select
                    value={language}
                    onChange={(e) =>
                      setLanguage(e.target.value as Language)
                    }
                    className="cursor-pointer rounded-xl bg-transparent px-3 py-2 text-sm font-medium text-white outline-none"
                  >
                    <option value="es" className="text-black">
                      🇪🇸 Español
                    </option>

                    <option value="en" className="text-black">
                      🇺🇸 English
                    </option>

                    <option value="vi" className="text-black">
                      🇻🇳 Tiếng Việt
                    </option>
                  </select>
                </div>
              </div>

              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-7xl md:text-8xl"
              >
                ❤️
              </motion.div>

              <h1 className="mt-6 text-4xl font-black tracking-wide text-white md:text-5xl">
                {t.welcomeTitle}
              </h1>

              <p className="mx-auto mt-6 max-w-xl whitespace-pre-line text-base leading-8 text-gray-300 md:text-lg">
                {t.welcomeText}
              </p>

              <div className="mt-10 flex justify-center">
                <button
                  onClick={handleEnter}
                  className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-10 py-4 text-lg font-bold text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-pink-500/40 active:scale-95"
                >
                  {t.welcomeButton}
                </button>
              </div>

              <p className="mt-8 text-sm font-medium text-gray-400">
                Carlos ❤️ Para Miu
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}