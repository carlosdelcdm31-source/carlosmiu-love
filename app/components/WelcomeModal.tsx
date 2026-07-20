"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function WelcomeModal() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const viewed = sessionStorage.getItem("welcome");

    if (!viewed) {
      setOpen(true);
      sessionStorage.setItem("welcome", "true");
    }
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="w-full max-w-xl rounded-[40px] border border-pink-500/20 bg-slate-900 p-10 text-center shadow-2xl"
          >
            <div className="text-7xl">
              ❤️
            </div>

            <h2 className="mt-6 text-4xl font-black text-white">
              {t.welcomeTitle}
            </h2>

            <p className="mt-6 whitespace-pre-line text-lg leading-8 text-gray-300">
              {t.welcomeText}
            </p>

            <button
              onClick={() => setOpen(false)}
              className="mt-10 rounded-full bg-pink-500 px-8 py-4 text-lg font-bold text-white transition hover:scale-105"
            >
              {t.welcomeButton}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}