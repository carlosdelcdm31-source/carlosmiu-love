"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { translations } from "../translations/translations";

export type Language = "es" | "en" | "vi";

const STORAGE_KEY = "carlosmiu_language";

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (typeof translations)["es"];
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [language, setCurrentLanguage] = useState<Language>("es");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedLanguage = localStorage.getItem(
      STORAGE_KEY
    ) as Language | null;

    if (
      savedLanguage === "es" ||
      savedLanguage === "en" ||
      savedLanguage === "vi"
    ) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const setLanguage = (newLanguage: Language) => {
    setCurrentLanguage(newLanguage);

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, newLanguage);
    }
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage debe utilizarse dentro de LanguageProvider."
    );
  }

  return context;
}