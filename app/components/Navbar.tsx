"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: t.navbarHome, href: "#top" },
    { name: t.navbarStory, href: "#story" },
    { name: t.navbarGallery, href: "#gallery" },
    { name: t.navbarLetter, href: "#letter" },
    { name: t.navbarAlbum, href: "#album" },
    { name: t.navbarVideos, href: "#videos" },
    { name: t.navbarCountdown, href: "#countdown" },
    { name: t.navbarFinal, href: "#final" },
  ];

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-slate-900/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a
          href="#top"
          className="text-2xl font-black text-white"
        >
          ❤️ Carlos ❤️ Miu
        </a>

        <nav className="hidden gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-semibold text-gray-300 transition hover:text-pink-400"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}