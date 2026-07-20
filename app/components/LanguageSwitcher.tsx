"use client";

import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const base =
    "rounded-xl px-4 py-2 font-bold transition-all duration-300 border";

  return (
    <div className="flex gap-2 rounded-2xl border border-white/10 bg-black/30 p-2 backdrop-blur-xl shadow-2xl">
      <button
        onClick={() => setLanguage("es")}
        className={`${base} ${
          language === "es"
            ? "border-pink-500 bg-pink-500 text-white"
            : "border-white/10 bg-white/10 text-white hover:bg-white/20"
        }`}
      >
        🇪🇸 ES
      </button>

      <button
        onClick={() => setLanguage("en")}
        className={`${base} ${
          language === "en"
            ? "border-pink-500 bg-pink-500 text-white"
            : "border-white/10 bg-white/10 text-white hover:bg-white/20"
        }`}
      >
        🇺🇸 EN
      </button>

      <button
        onClick={() => setLanguage("vi")}
        className={`${base} ${
          language === "vi"
            ? "border-pink-500 bg-pink-500 text-white"
            : "border-white/10 bg-white/10 text-white hover:bg-white/20"
        }`}
      >
        🇻🇳 VI
      </button>
    </div>
  );
}