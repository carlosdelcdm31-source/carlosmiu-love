"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import Lightbox from "./Lightbox";

type Photo = {
  id: string;
  url: string;
  public_id: string;
};

export default function Gallery() {
  const { t } = useLanguage();

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    loadPhotos();
  }, []);

  async function loadPhotos() {
    try {
      const res = await fetch("/api/images");
      const data = await res.json();
      setPhotos(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (selectedIndex === null) return;

      if (e.key === "Escape") setSelectedIndex(null);

      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }

      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + photos.length) % photos.length
        );
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, photos]);

  const imageUrls = photos.map((photo) => photo.url);

  return (
    <section
      id="gallery"
      className="relative py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.35em] text-pink-300">
            Memories
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            {t.gallery}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-pink-500 border-t-transparent" />
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          >
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.97,
                }}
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

      </div>

      <Lightbox
        images={imageUrls}
        index={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNext={() =>
          setSelectedIndex(
            selectedIndex === null
              ? null
              : (selectedIndex + 1) % photos.length
          )
        }
        onPrev={() =>
          setSelectedIndex(
            selectedIndex === null
              ? null
              : (selectedIndex - 1 + photos.length) % photos.length
          )
        }
      />
    </section>
  );
}