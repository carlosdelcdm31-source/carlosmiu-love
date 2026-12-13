
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Crown, Images, Loader2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Lightbox from "./Lightbox";

type Collection = "Queen" | "King" | "Queen-King";

type Photo = {
  id: string;
  url: string;
  public_id: string;
};

const albums = [
  { id: "Queen", label: "Queen", icon: Crown },
  { id: "King", label: "King", icon: Crown },
  { id: "Queen-King", label: "Queen & King", icon: Heart },
] as const;

export default function Gallery() {
  const { t } = useLanguage();

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeAlbum, setActiveAlbum] =
    useState<Collection>("Queen-King");
  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function loadPhotos() {
      try {
        const response = await fetch("/api/images", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("No se pudieron cargar las fotos");
        }

        const data = await response.json();

        if (active && Array.isArray(data)) {
          setPhotos(data);
        }
      } catch (error) {
        console.error(error);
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
    return photos.filter((photo) => {
      const folder = photo.public_id?.split("/")[0];

      // Las fotos antiguas que no tienen carpeta se muestran
      // en Queen & King para no hacerlas desaparecer.
      const collection =
        folder === "Queen" || folder === "King" || folder === "Queen-King"
          ? folder
          : "Queen-King";

      return collection === activeAlbum;
    });
  }, [photos, activeAlbum]);

  const imageUrls = filteredPhotos.map((photo) => photo.url);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (selectedIndex === null) return;

      if (event.key === "Escape") setSelectedIndex(null);

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current + 1) % filteredPhotos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + filteredPhotos.length) %
              filteredPhotos.length
        );
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, filteredPhotos.length]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeAlbum]);

  return (
    <section id="gallery" className="relative py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.35em] text-pink-300">
            Memories
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            {t.gallery}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />
        </motion.div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {albums.map((album) => {
            const Icon = album.icon;
            const active = activeAlbum === album.id;

            return (
              <button
                key={album.id}
                onClick={() => setActiveAlbum(album.id)}
                className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${
                  active
                    ? "border-pink-400 bg-pink-500/20 text-pink-200 shadow-lg shadow-pink-500/10"
                    : "border-white/10 bg-white/5 text-white/60 hover:border-pink-400/40 hover:text-white"
                }`}
              >
                <Icon size={17} />
                {album.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-pink-400" />
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-16 text-center">
            <Images className="mx-auto mb-4 text-pink-300/70" size={40} />
            <p className="text-white/60">
              Todavía no hay fotos en este álbum.
            </p>
            <p className="mt-2 text-sm text-white/35">
              Las fotos que subas desde el panel aparecerán aquí.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          >
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl backdrop-blur-xl"
              >
                <Image
                  src={photo.url}
                  alt={`Memory ${index + 1}`}
                  fill
                  unoptimized
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="absolute bottom-4 left-4 right-4 translate-y-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="rounded-full bg-white/15 px-4 py-2 text-center text-sm font-semibold text-white backdrop-blur-lg">
                    ❤️ {index + 1}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && filteredPhotos.length > 0 && (
          <p className="mt-6 text-center text-sm text-white/35">
            {filteredPhotos.length} recuerdos
          </p>
        )}
      </div>

      <Lightbox
        images={imageUrls}
        index={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNext={() =>
          setSelectedIndex((current) =>
            current === null
              ? null
              : (current + 1) % filteredPhotos.length
          )
        }
        onPrev={() =>
          setSelectedIndex((current) =>
            current === null
              ? null
              : (current - 1 + filteredPhotos.length) %
                filteredPhotos.length
          )
        }
      />
    </section>
  );
}
