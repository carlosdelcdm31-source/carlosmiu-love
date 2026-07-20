"use client";

import Link from "next/link";
import { useLanguage } from "./context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="text-center">
        <div className="text-8xl">💔</div>

        <h1 className="mt-8 text-6xl font-black text-white">
          404
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          {t.notFoundMessage}
        </p>

        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-pink-500 px-8 py-4 font-bold text-white transition hover:scale-105"
        >
          ❤️ {t.backHome}
        </Link>
      </div>
    </main>
  );
}