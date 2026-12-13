"use client";

import { useEffect, useState } from "react";
import { Menu, X, Heart, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { t } = useLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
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
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-500 ${
        scrolled
          ? "border-pink-500/20 bg-[#090609]/95 shadow-[0_8px_35px_rgba(236,72,153,0.10)] backdrop-blur-2xl"
          : "border-white/10 bg-[#090609]/65 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logotipo */}
        <a
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Carlos & Miu Love - Inicio"
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-pink-400/40 bg-pink-500/10 transition duration-300 group-hover:border-pink-300 group-hover:bg-pink-500/20">
            <Heart
              size={22}
              className="fill-pink-500 text-pink-400 transition duration-300 group-hover:scale-110"
            />
            <span className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.18)]" />
          </span>

          <span className="flex flex-col leading-tight">
            <span className="font-serif text-xl font-bold tracking-wide text-white sm:text-2xl">
              Carlos <span className="text-pink-400">&</span> Miu
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.38em] text-pink-300/80">
              Forever Together
            </span>
          </span>
        </a>

        {/* Navegación de escritorio */}
        <nav className="hidden items-center gap-5 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-2 text-[13px] font-medium text-gray-300 transition duration-300 hover:text-pink-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-pink-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Acceso directo al panel de administración */}
        <a
          href="/admin"
          className="ml-auto mr-4 hidden shrink-0 items-center gap-2 rounded-full border border-pink-400/40 bg-pink-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-pink-200 transition duration-300 hover:border-pink-300 hover:bg-pink-500/20 hover:text-white xl:flex"
        >
          <ShieldCheck size={15} />
          Administración
        </a>

        {/* Botón del menú móvil */}
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-pink-400/30 bg-white/5 text-pink-200 transition hover:border-pink-300 hover:bg-pink-500/15 xl:hidden"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Navegación móvil */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out xl:hidden ${
          open
            ? "max-h-[85vh] border-t border-pink-500/20 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="max-h-[85vh] overflow-y-auto bg-[#090609]/98 px-5 py-3 backdrop-blur-2xl">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-white/[0.06] py-4 text-sm font-medium text-gray-300 transition duration-300 hover:pl-2 hover:text-pink-300"
            >
              {link.name}
              <span className="text-pink-500/50">♡</span>
            </a>
          ))}

          <a
            href="/admin"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-pink-400/40 bg-pink-500/10 px-4 py-4 text-sm font-semibold text-pink-200 transition hover:bg-pink-500/20 hover:text-white"
          >
            <ShieldCheck size={18} />
            Administración
          </a>

          <p className="pb-3 pt-5 text-center font-serif text-xs italic tracking-widest text-pink-300/50">
            Carlos & Miu — Forever Together ♡
          </p>
        </nav>
      </div>
    </header>
  );
}
