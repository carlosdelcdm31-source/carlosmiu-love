"use client";

import { useEffect, useRef, useState } from "react";
import {
  Globe,
  ChevronDown,
  Check,
} from "lucide-react";
import {
  useLanguage,
  type Language,
} from "../context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const languages = [
    {
      code: "es",
      flag: "🇪🇸",
      label: "Español",
    },
    {
      code: "en",
      flag: "🇺🇸",
      label: "English",
    },
    {
      code: "vi",
      flag: "🇻🇳",
      label: "Tiếng Việt",
    },
  ] as const;

  const current =
    languages.find((l) => l.code === language) ?? languages[0];

  return (
    <div
      ref={menuRef}
      className="relative"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-white backdrop-blur-xl transition hover:bg-black/60"
      >
        <Globe size={18} />

        <span className="font-medium">
          {current.flag} {current.code.toUpperCase()}
        </span>

        <ChevronDown
          size={16}
          className={`transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-52 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-2xl backdrop-blur-xl">
          {languages.map((item) => (
            <button
              key={item.code}
              onClick={() => {
                setLanguage(item.code as Language);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-white transition hover:bg-white/10"
            >
              <span className="flex items-center gap-3">
                <span>{item.flag}</span>
                <span>{item.label}</span>
              </span>

              {language === item.code && (
                <Check
                  size={18}
                  className="text-pink-400"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}