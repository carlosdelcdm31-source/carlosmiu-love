"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Crown, Images, Loader2, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Lightbox from "./Lightbox";

type Collection = "Queen" | "King" | "Queen-King";

type Photo = {
  id: string;
  url: string;
  public_id: string;
  resource_type: string;
  collection?: string | null;
};

const albums = [
  { id: "Queen", label: "Queen", icon: Crown, description: "A collection of her moments" },
  { id: "King", label: "King", icon: Crown, description: "A collection of his moments" },
  { id: "Queen-King", label: "Queen & King", icon: Heart, description: "Our moments together" },
] as const;

function getCollection(photo: Photo): Collection {
  const collection = photo.collection;
  if (
    collection === "Queen" ||
    collection === "King" ||
    collection === "Queen-King"
  ) {
    return collection;
  }

  const folder = photo.public_id?.split("/")[0];

  return folder === "Queen" || folder === "King" || folder === "Queen-King"
    ? folder
    : "Queen-King";
}

export default function Gallery() {
  const { t } = useLanguage();

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeAlbum, setActiveAlbum] = useState<Collection>("Queen-King");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function loadPhotos() {
      try {
        const response = await fetch("/api/admin/media", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("No se pudieron cargar las fotos");
        }

        const data = await response.json();

        if (!data?.success || !Array.isArray(data.media)) {
          throw new Error("La respuesta de la biblioteca multimedia no es válida");
        }

        const imageItems = data.media.filter(
          (item: Photo) =>
            item.resource_type === "image" &&
            typeof item.url === "string" &&
            item.url.length > 0
        );

        if (active) {
          setPhotos(imageItems);
        }
      } catch (error) {
        console.error("Error cargando la galería:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPhotos();

    return () => {
      active = false;
    };
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) => getCollection(photo) === activeAlbum);
  }, [photos, activeAlbum]);

  const imageUrls = filteredPhotos.map((photo) => photo.url);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (selectedIndex === null || filteredPhotos.length === 0) return;

      if (event.key === "Escape") setSelectedIndex(null);

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % filteredPhotos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, filteredPhotos.length]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeAlbum]);

  const albumCounts = useMemo(() => {
    const counts: Record<Collection, number> = {
      Queen: 0,
      King: 0,
      "Queen-King": 0,
    };

    photos.forEach((photo) => {
      counts[getCollection(photo)] += 1;
    });

    return counts;
  }, [photos]);

  return (
    <section id="gallery" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(190,24,93,0.10),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12 text-center sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-400/[0.07] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-pink-200 sm:text-xs">
            <Sparkles size={13} />
            Our memories
            <Heart size={12} className="fill-pink-400 text-pink-400" />
          </span>

          <h2 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            {t.gallery}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-400 sm:text-base">
            Every photograph keeps a moment of our story.
          </p>
          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        </motion.div>

        <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {albums.map((album, index) => {
            const Icon = album.icon;
            const active = activeAlbum === album.id;

            return (
              <motion.button
                key={album.id}
                type="button"
                onClick={() => setActiveAlbum(album.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative flex min-h-[104px] items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition duration-300 sm:p-5 ${
                  active
                    ? "border-pink-300/50 bg-gradient-to-br from-pink-500/20 to-rose-500/[0.06] shadow-[0_12px_40px_rgba(190,24,93,0.12)]"
                    : "border-white/10 bg-white/[0.035] hover:border-pink-300/30 hover:bg-pink-500/[0.06]"
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-pink-300/20 bg-pink-400/10 text-pink-200">
                  <Icon size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-xl text-white sm:text-2xl">
                    {album.label}
                  </span>
                  <span className="mt-1 block text-xs text-stone-400">
                    {album.description}
                  </span>
                  <span className="mt-2 block text-[11px] font-medium tracking-wide text-pink-200/75">
                    {albumCounts[album.id]} photos
                  </span>
                </span>
                {active && (
                  <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-pink-300 shadow-[0_0_12px_rgba(249,168,212,0.9)]" />
                )}
                <span className="sr-only">Album {index + 1}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-pink-300/75">
              Selected collection
            </p>
            <h3 className="mt-2 font-serif text-2xl text-white sm:text-3xl">
              {albums.find((album) => album.id === activeAlbum)?.label}
            </h3>
          </div>
          {!loading && (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-stone-300">
              {filteredPhotos.length} memories
            </span>
          )}
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.025]">
            <div className="text-center">
              <Loader2 className="mx-auto h-9 w-9 animate-spin text-pink-300" />
              <p className="mt-4 text-sm text-stone-400">Loading memories...</p>
            </div>
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.025] px-5 py-16 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/20 bg-pink-400/[0.07] text-pink-200">
              <Images size={30} />
            </span>
            <p className="mt-5 font-serif text-2xl text-white">
              No photos in this album yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-stone-400">
              Photos you add from the administration panel will appear here.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          >
            {filteredPhotos.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                layout
                whileHover={{ y: -5, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open memory ${index + 1}`}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left shadow-[0_12px_35px_rgba(0,0,0,0.22)] focus:outline-none focus:ring-2 focus:ring-pink-300/70"
              >
                <Image
                  src={photo.url}
                  alt={`Memory ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-70 transition duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <Heart size={12} className="fill-pink-300 text-pink-300" />
                  {index + 1}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}

        {!loading && filteredPhotos.length > 0 && (
          <p className="mt-7 text-center text-xs tracking-wide text-stone-500">
            A little piece of our story, kept forever ♡
          </p>
        )}
      </div>

      <Lightbox
        images={imageUrls}
        index={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNext={() =>
          setSelectedIndex((current) =>
            current === null || filteredPhotos.length === 0
              ? null
              : (current + 1) % filteredPhotos.length
          )
        }
        onPrev={() =>
          setSelectedIndex((current) =>
            current === null || filteredPhotos.length === 0
              ? null
              : (current - 1 + filteredPhotos.length) % filteredPhotos.length
          )
        }
      />
    </section>
  );
}
