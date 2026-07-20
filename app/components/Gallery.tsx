"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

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
    async function loadPhotos() {
      try {
        const res = await fetch("/api/images");
        const data = await res.json();
        setPhotos(data);
      } finally {
        setLoading(false);
      }
    }

    loadPhotos();
  }, []);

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
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, photos]);

  return (
    <>
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">

          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center text-4xl font-black text-white md:text-6xl"
          >
            {t.gallery}
          </motion.h2>

          {loading ? (
            <p className="text-center text-gray-300">
              Cargando recuerdos...
            </p>
          ) : (
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.25 }}
                  className="mb-6 cursor-pointer break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl"
                  onClick={() => setSelectedIndex(index)}
                >
                  <Image
                    src={photo.url}
                    alt={`Foto ${index + 1}`}
                    width={900}
                    height={1200}
                    unoptimized
                    className="h-auto w-full object-cover transition duration-500 hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>
          )}

        </div>
      </section>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[90vh] w-full max-w-6xl"
            >
              <Image
                src={photos[selectedIndex].url}
                alt="Recuerdo"
                fill
                unoptimized
                className="object-contain"
              />

              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-5 right-5 h-12 w-12 rounded-full bg-white text-2xl font-bold text-black transition hover:scale-110"
              >
                ✕
              </button>

              {photos.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + photos.length) % photos.length
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-5 py-3 text-3xl text-black"
                  >
                    ‹
                  </button>

                  <button
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % photos.length
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-5 py-3 text-3xl text-black"
                  >
                    ›
                  </button>
                </>
              )}

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-5 py-2 text-white backdrop-blur">
                {selectedIndex + 1} / {photos.length}
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}