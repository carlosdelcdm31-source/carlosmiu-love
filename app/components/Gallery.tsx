
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import Lightbox from "./Lightbox";

type Collection = "Queen" | "King" | "Queen & King";

type Photo = {
  id: string;
  url: string;
  public_id: string;
  collection?: Collection;
};

export default function Gallery() {
  const { t, language } = useLanguage();

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCollection, setSelectedCollection] =
    useState<Collection>("Queen & King");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const labels = {
    es: {
      queen: "Queen",
      king: "King",
      together: "Queen & King",
      loading: "Cargando recuerdos...",
      empty: "Todavía no hay fotos en este álbum.",
    },
    en: {
      queen: "Queen",
      king: "King",
      together: "Queen & King",
      loading: "Loading memories...",
      empty: "There are no photos in this album yet.",
    },
    vi: {
      queen: "Queen",
      king: "King",
      together: "Queen & King",
      loading: "Đang tải kỷ niệm...",
      empty: "Album này chưa có hình ảnh.",
    },
  };

  const text = labels[language] || labels.es;

  useEffect(() => {
    async function loadPhotos() {
      try {
        const response = await fetch("/api/images");
        if (!response.ok) throw new Error("Error loading photos");

        const data = await response.json();
        setPhotos(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error loading gallery:", error);
      } finally {
        setLoading(false);
      }
    }

    loadPhotos();
  }, []);

  const filteredPhotos = useMemo(
    () =>
      photos.filter(
        (photo) => photo.collection === selectedCollection
      ),
    [photos, selectedCollection]
  );

  const imageUrls = filteredPhotos.map((photo) => photo.url);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (selectedIndex === null || filteredPhotos.length === 0) return;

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

  function changeCollection(collection: Collection) {
    setSelectedCollection(collection);
    setSelectedIndex(null);
  }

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
          <button
            onClick={() => changeCollection("Queen")}
            className={`rounded-full border px-6 py-3 font-bold transition ${
              selectedCollection === "Queen"
                ? "border-pink-400 bg-pink-500 text-white shadow-lg shadow-pink-500/20"
                : "border-white/20 bg-white/5 text-white hover:bg-pink-500/20"
            }`}
          >
            👑 {text.queen}
          </button>

          <button
            onClick={() => changeCollection("King")}
            className={`rounded-full border px-6 py-3 font-bold transition ${
              selectedCollection === "King"
                ? "border-blue-400 bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                : "border-white/20 bg-white/5 text-white hover:bg-blue-500/20"
            }`}
          >
            🤴 {text.king}
          </button>

          <button
            onClick={() => changeCollection("Queen & King")}
            className={`rounded-full border px-6 py-3 font-bold transition ${
              selectedCollection === "Queen & King"
                ? "border-purple-400 bg-purple-500 text-white shadow-lg shadow-purple-500/20"
                : "border-white/20 bg-white/5 text-white hover:bg-purple-500/20"
            }`}
          >
            ❤️ {text.together}
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-pink-500 border-t-transparent" />
          </div>
        ) : filteredPhotos.length === 0 ? (
          <p className="py-20 text-center text-lg text-white/60">
            {text.empty}
          </p>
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
              : (current - 1 + filteredPhotos.length) %
                filteredPhotos.length
          )
        }
      />
    </section>
  );
}
