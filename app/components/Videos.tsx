
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Crown, Heart, Video as VideoIcon, Loader2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

type Collection = "Queen" | "King" | "Queen-King";

type VideoItem = {
  id: string;
  url: string;
  public_id: string;
};

const albums = [
  { id: "Queen", label: "Queen", icon: Crown },
  { id: "King", label: "King", icon: Crown },
  { id: "Queen-King", label: "Queen & King", icon: Heart },
] as const;

function getVideoThumbnail(url: string) {
  if (!url || !url.includes("/video/upload/")) {
    return "";
  }

  return url
    .replace(
      "/video/upload/",
      "/video/upload/so_1,f_jpg,q_auto,w_900/"
    )
    .replace(/\.(mp4|mov|webm|m4v)(\?.*)?$/i, ".jpg$2");
}

export default function Videos() {
  const { t } = useLanguage();

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeAlbum, setActiveAlbum] =
    useState<Collection>("Queen-King");

  useEffect(() => {
    let active = true;

    async function loadVideos() {
      try {
        const response = await fetch("/api/videos", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("No se pudieron cargar los vídeos");
        }

        const data = await response.json();

        if (active && Array.isArray(data)) {
          setVideos(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadVideos();

    return () => {
      active = false;
    };
  }, []);

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const folder = video.public_id?.split("/")[0];

      const collection =
        folder === "Queen" ||
        folder === "King" ||
        folder === "Queen-King"
          ? folder
          : "Queen-King";

      return collection === activeAlbum;
    });
  }, [videos, activeAlbum]);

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
        ) : filteredVideos.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center backdrop-blur-xl">
            <VideoIcon
              className="mx-auto mb-4 text-pink-300/70"
              size={40}
            />
            <p className="text-lg text-gray-300">
              Todavía no hay vídeos en este álbum.
            </p>
            <p className="mt-2 text-sm text-white/40">
              Los vídeos que subas desde el panel aparecerán aquí.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video, index) => {
              const thumbnail = getVideoThumbnail(video.url);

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
                    preload="metadata"
                    poster={thumbnail || undefined}
                    className="aspect-video w-full bg-black object-cover"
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
              );
            })}
          </div>
        )}

        {!loading && filteredVideos.length > 0 && (
          <p className="mt-6 text-center text-sm text-white/35">
            {filteredVideos.length} vídeos
          </p>
        )}
      </div>
    </section>
  );
}
