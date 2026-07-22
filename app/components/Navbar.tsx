"use client";

import { useEffect, useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { t } = useLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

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
          ? "border-b border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <a
          href="#top"
          className="flex items-center gap-2 text-2xl font-black text-white"
        >
          <Heart
            size={24}
            className="fill-pink-500 text-pink-500"
          />

          Carlos & Miu
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-medium text-gray-300 transition hover:text-pink-400"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl bg-white/10 p-2 text-white transition hover:bg-white/20 lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          open ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="border-t border-white/10 bg-slate-950/95 backdrop-blur-xl">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 px-6 py-4 text-gray-300 transition hover:bg-pink-500/10 hover:text-pink-400"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}