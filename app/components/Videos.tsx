
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

type Video = {
  id: string;
  url: string;
  public_id: string;
};

export default function Videos() {
  const { t } = useLanguage();
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadVideos() {
      try {
        const res = await fetch("/api/videos");
        if (!res.ok) throw new Error("Error al cargar vídeos");

        const data = await res.json();
        setVideos(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadVideos();
  }, []);

  function getThumbnail(publicId: string) {
    const cloudName = "fyosvefc";
    const encodedId = publicId
      .split("/")
      .map(encodeURIComponent)
      .join("/");

    return `https://res.cloudinary.com/${cloudName}/video/upload/so_1,f_jpg,q_auto,w_900/${encodedId}.jpg`;
  }

  return (
    <section id="videos" className="relative py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.35em] text-pink-300">
            Memories
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            {t.videos}
          </h2>

          <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-pink-500 to-rose-400" />
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-pink-500 border-t-transparent" />
          </div>
        ) : videos.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center">
            <p className="text-lg text-gray-300">
              Todavía no hay videos.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, index) => {
              const thumbnail = getThumbnail(video.public_id);

              return (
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
                    preload="none"
                    poster={thumbnail}
                    className="aspect-video w-full bg-black object-cover"
                  >
                    <source src={video.url} type="video/mp4" />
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
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
