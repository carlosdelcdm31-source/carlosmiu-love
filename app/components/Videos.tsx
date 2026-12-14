"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Crown,
  Heart,
  Video as VideoIcon,
  Loader2,
  Sparkles,
  Play,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

type Collection = "Queen" | "King" | "Queen-King";

type VideoItem = {
  id: string;
  url: string;
  public_id: string;
  resource_type: string;
  collection?: string | null;
};

const albums = [
  { id: "Queen", label: "Queen", icon: Crown, description: "Her special moments" },
  { id: "King", label: "King", icon: Crown, description: "His special moments" },
  { id: "Queen-King", label: "Queen & King", icon: Heart, description: "Our moments together" },
] as const;

function getCollection(video: VideoItem): Collection {
  const collection = video.collection;
  if (
    collection === "Queen" ||
    collection === "King" ||
    collection === "Queen-King"
  ) {
    return collection;
  }

  const folder = video.public_id?.split("/")[0];
  return folder === "Queen" || folder === "King" || folder === "Queen-King"
    ? folder
    : "Queen-King";
}

function getVideoThumbnail(url: string) {
  if (!url || !url.includes("/video/upload/")) return "";

  return url
    .replace("/video/upload/", "/video/upload/so_1,f_jpg,q_auto,w_900/")
    .replace(/\.(mp4|mov|webm|m4v)(\?.*)?$/i, ".jpg$2");
}

export default function Videos() {
  const { t } = useLanguage();

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeAlbum, setActiveAlbum] = useState<Collection>("Queen-King");

  useEffect(() => {
    let active = true;

    async function loadVideos() {
      try {
        const response = await fetch("/api/admin/media", { cache: "no-store" });
        if (!response.ok) throw new Error("No se pudieron cargar los vídeos");

        const data = await response.json();
        if (!data?.success || !Array.isArray(data.media)) {
          throw new Error("La respuesta de la biblioteca multimedia no es válida");
        }

        const videoItems = data.media.filter(
          (item: VideoItem) =>
            item.resource_type === "video" &&
            typeof item.url === "string" &&
            item.url.length > 0
        );

        if (active) setVideos(videoItems);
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
    return videos.filter((video) => getCollection(video) === activeAlbum);
  }, [videos, activeAlbum]);

  const albumCounts = useMemo(() => {
    const counts: Record<Collection, number> = {
      Queen: 0,
      King: 0,
      "Queen-King": 0,
    };

    videos.forEach((video) => {
      counts[getCollection(video)] += 1;
    });

    return counts;
  }, [videos]);

  return (
    <section id="videos" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(190,24,93,0.11),transparent_60%)]" />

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
            {t.videos}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-400 sm:text-base">
            Relive the moments, smiles and adventures we want to keep forever.
          </p>
          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        </motion.div>

        <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {albums.map((album) => {
            const Icon = album.icon;
            const active = activeAlbum === album.id;

            return (
              <motion.button
                key={album.id}
                type="button"
                onClick={() => setActiveAlbum(album.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex min-h-[96px] items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition duration-300 sm:p-5 ${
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
                    {albumCounts[album.id]} videos
                  </span>
                </span>
                {active && (
                  <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-pink-300 shadow-[0_0_12px_rgba(249,168,212,0.9)]" />
                )}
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
              {filteredVideos.length} videos
            </span>
          )}
        </div>

        {loading ? (
          <div className="flex min-h-64 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.025]">
            <div className="text-center">
              <Loader2 className="mx-auto h-9 w-9 animate-spin text-pink-300" />
              <p className="mt-4 text-sm text-stone-400">Loading videos...</p>
            </div>
          </div>
        ) : filteredVideos.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.025] px-5 py-16 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/20 bg-pink-400/[0.07] text-pink-200">
              <VideoIcon size={30} />
            </span>
            <p className="mt-5 font-serif text-2xl text-white">
              Todavía no hay vídeos en este álbum.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-stone-400">
              Los vídeos que subas desde el panel de administración aparecerán aquí.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video, index) => {
              const thumbnail = getVideoThumbnail(video.url);

              return (
                <motion.article
                  key={video.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#120b12] shadow-[0_18px_55px_rgba(0,0,0,0.25)] transition duration-300 hover:border-pink-300/30"
                >
                  <div className="relative overflow-hidden bg-black">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={thumbnail || undefined}
                      className="aspect-video w-full bg-black object-cover"
                    >
                      <source src={video.url} />
                    </video>
                    <div className="pointer-events-none absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                      <Play size={15} fill="currentColor" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] px-4 py-4 sm:px-5">
                    <div className="min-w-0">
                      <p className="font-serif text-lg text-white">
                        Memory #{index + 1}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-pink-200/60">
                        Carlos & Miu
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-pink-300/20 bg-pink-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-pink-200">
                      Video
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {!loading && filteredVideos.length > 0 && (
          <p className="mt-7 text-center text-xs tracking-wide text-stone-500">
            {filteredVideos.length} videos · A little piece of our story, kept forever ♡
          </p>
        )}
      </div>
    </section>
  );
}
