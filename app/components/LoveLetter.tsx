"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, MailOpen, Mail } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function LoveLetter() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const paragraphs = [
    t.letterParagraph1, t.letterParagraph2, t.letterParagraph3, t.letterParagraph4,
    t.letterParagraph5, t.letterParagraph6, t.letterParagraph7, t.letterParagraph8,
  ].filter((paragraph) => paragraph && paragraph.trim().length > 0);

  return (
    <section id="carta" className="relative overflow-hidden px-4 py-20 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(190,24,93,0.12),transparent_65%)]" />
      <div className="relative mx-auto max-w-4xl">
        <motion.header initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }} className="mb-10 text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/[0.07] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-pink-200 sm:text-xs">
            <Sparkles size={13} /> {t.navbarLetter} <Heart size={12} className="fill-pink-400 text-pink-400" />
          </span>
          <h2 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">{t.loveLetter}</h2>
          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-[2rem] border border-pink-300/20 bg-gradient-to-br from-[#21101f] via-[#120b14] to-[#0d080e] shadow-[0_25px_90px_rgba(0,0,0,0.35)]">
          <button type="button" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-controls="love-letter-content"
            className="group flex w-full flex-col items-center px-5 py-9 text-center transition duration-300 hover:bg-pink-500/[0.045] sm:px-12 sm:py-12">
            <span className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-pink-300/30 bg-pink-500/10 text-pink-200 shadow-[0_0_45px_rgba(236,72,153,0.15)] transition duration-500 group-hover:scale-105">
              {open ? <MailOpen size={34} /> : <Mail size={34} />}
              <Heart size={17} className="absolute -right-1 -top-1 fill-pink-400 text-pink-400" />
            </span>
            <span className="font-serif text-2xl font-semibold text-white sm:text-3xl">{open ? t.letterClose : t.letterOpen}</span>
            <span className="mt-5 rounded-full border border-pink-300/30 bg-pink-500/10 px-5 py-2 text-xs font-semibold tracking-wide text-pink-200">
              {open ? t.letterClose : t.letterOpen} ♡
            </span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div id="love-letter-content" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease: "easeInOut" }} className="overflow-hidden">
                <div className="mx-5 border-t border-pink-300/20 sm:mx-12" />
                <div className="mx-auto max-w-2xl px-5 py-8 sm:px-12 sm:py-12">
                  <div className="space-y-5 font-serif text-base leading-8 text-stone-200 sm:space-y-6 sm:text-lg sm:leading-9">
                    <p className="text-2xl font-semibold text-pink-300 sm:text-3xl">{t.letterGreeting}</p>
                    {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                    <div className="mt-9 border-t border-pink-300/20 pt-8 text-center">
                      <Heart size={22} className="mx-auto mb-5 fill-pink-400 text-pink-400" />
                      <p className="font-serif text-3xl font-semibold text-pink-300 sm:text-4xl">{t.letterLove}</p>
                      <p className="mt-6 text-lg text-white sm:text-xl">{t.letterSignature}</p>
                      <p className="mt-2 font-serif text-3xl font-bold text-pink-400 sm:text-4xl">{t.letterName}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
