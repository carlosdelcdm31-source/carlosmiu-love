
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

type Collection = "Queen" | "King" | "Queen & King";

type Video = {
  id: string;
  url: string;
  public_id: string;
  collection?: Collection;
};

export default function Videos() {
  const { t, language } = useLanguage();

  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCollection, setSelectedCollection] =
    useState<Collection>("Queen & King");

  const labels = {
    es: {
      queen: "Queen",
      king: "King",
      together: "Queen & King",
      loading: "Cargando vídeos...",
      empty: "Todavía no hay vídeos en este álbum.",
    },
    en: {
      queen: "Queen",
      king: "King",
      together: "Queen & King",
      loading: "Loading videos...",
      empty: "There are no videos in this album yet.",
    },
    vi: {
      queen: "Queen",
      king: "King",
      together: "Queen & King",
      loading: "Đang tải video...",
      empty: "Album này chưa có video.",
    },
  };

  const text = labels[language] || labels.es;

  useEffect(() => {
    async function loadVideos() {
      try {
        const res = await fetch("/api/videos");
        if (!res.ok) throw new Error("Error loading videos");

        const data = await res.json();
        setVideos(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error loading videos:", error);
      } finally {
        setLoading(false);
      }
    }

    loadVideos();
  }, []);

  const filteredVideos = useMemo(
    () =>
      videos.filter(
        (video) => video.collection === selectedCollection
      ),
    [videos, selectedCollection]
  );

  return (
    <section id="videos" className="relative py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.35em] text-pink-300">
            Memories
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            {t.videos}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />
        </motion.div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setSelectedCollection("Queen")}
            className={`rounded-full border px-6 py-3 font-bold transition ${
              selectedCollection === "Queen"
                ? "border-pink-400 bg-pink-500 text-white"
                : "border-white/20 bg-white/5 text-white hover:bg-pink-500/20"
            }`}
          >
            👑 {text.queen}
          </button>

          <button
            onClick={() => setSelectedCollection("King")}
            className={`rounded-full border px-6 py-3 font-bold transition ${
              selectedCollection === "King"
                ? "border-blue-400 bg-blue-500 text-white"
                : "border-white/20 bg-white/5 text-white hover:bg-blue-500/20"
            }`}
          >
            🤴 {text.king}
          </button>

          <button
            onClick={() => setSelectedCollection("Queen & King")}
            className={`rounded-full border px-6 py-3 font-bold transition ${
              selectedCollection === "Queen & King"
                ? "border-purple-400 bg-purple-500 text-white"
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
        ) : filteredVideos.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl">
            <p className="text-lg text-gray-300">
              {text.empty}
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl backdrop-blur-xl"
              >
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full bg-black"
                >
                  <source src={video.url} />
                </video>

                <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
                  <span className="font-semibold text-white">
                    Video #{index + 1}
                  </span>

                  <span className="rounded-full bg-pink-500/20 px-3 py-1 text-xs font-semibold text-pink-300">
                    ▶ Video
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
