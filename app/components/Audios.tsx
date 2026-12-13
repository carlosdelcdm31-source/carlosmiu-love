"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Music,
  Loader2,
  Crown,
  Sparkles,
  Headphones,
} from "lucide-react";

type Collection = "Queen" | "King" | "Queen-King";

type AudioItem = {
  id: string;
  url: string;
  public_id: string;
  name: string;
  resource_type?: string;
  collection?: Collection;
  format?: string;
};

const albums: {
  id: Collection;
  label: string;
  description: string;
}[] = [
  {
    id: "Queen",
    label: "Queen",
    description: "Her voice and favorite memories",
  },
  {
    id: "King",
    label: "King",
    description: "His voice and favorite memories",
  },
  {
    id: "Queen-King",
    label: "Queen & King",
    description: "Sounds that belong to both of us",
  },
];

function getCollection(audio: AudioItem): Collection {
  if (
    audio.collection === "Queen" ||
    audio.collection === "King" ||
    audio.collection === "Queen-King"
  ) {
    return audio.collection;
  }

  const folder = audio.public_id?.split("/")[0];

  if (folder === "Queen") return "Queen";
  if (folder === "King") return "King";

  return "Queen-King";
}

export default function Audios() {
  const [audios, setAudios] = useState<AudioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [activeAlbum, setActiveAlbum] =
    useState<Collection>("Queen-King");

  useEffect(() => {
    let active = true;

    async function loadAudios() {
      try {
        // Usamos la misma biblioteca que consulta Administración.
        // Así no se muestra una lista diferente desde /api/audios.
        const response = await fetch("/api/admin/media", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("No se pudo cargar la biblioteca multimedia");
        }

        const data = await response.json();

        if (!data?.success || !Array.isArray(data.media)) {
          throw new Error("La respuesta de la biblioteca no es válida");
        }

        const currentAudios = data.media.filter(
          (item: AudioItem) =>
            item.resource_type === "audio" &&
            typeof item.url === "string" &&
            item.url.length > 0
        );

        if (active) {
          setAudios(currentAudios);
          setLoadError(false);
        }
      } catch (error) {
        console.error("Error cargando audios:", error);
        if (active) {
          setAudios([]);
          setLoadError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAudios();

    // Actualiza la lista al volver a la página y periódicamente,
    // para reflejar los cambios hechos desde Administración.
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        loadAudios();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    const refreshInterval = window.setInterval(loadAudios, 30000);

    return () => {
      active = false;
      document.removeEventListener("visibilitychange", handleVisibility);
      window.clearInterval(refreshInterval);
    };
  }, []);

  const filteredAudios = useMemo(
    () =>
      audios.filter((audio) => getCollection(audio) === activeAlbum),
    [audios, activeAlbum]
  );

  const counts = useMemo(() => {
    const result: Record<Collection, number> = {
      Queen: 0,
      King: 0,
      "Queen-King": 0,
    };

    audios.forEach((audio) => {
      result[getCollection(audio)] += 1;
    });

    return result;
  }, [audios]);

  return (
    <section id="audios" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(190,24,93,0.12),transparent_62%)]" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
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

          <div className="mx-auto mt-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/25 bg-pink-400/[0.08] text-pink-200 shadow-[0_0_35px_rgba(236,72,153,0.12)]">
            <Headphones size={29} />
          </div>

          <h2 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Our voices, our songs
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-400 sm:text-base">
            Cada voz, cada canción y cada recuerdo tiene un lugar especial.
          </p>
          <div className="mx-auto mt-7 h-px w-32 bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        </motion.div>

        <div className="mb-10 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {albums.map((album) => {
            const isActive = activeAlbum === album.id;
            const Icon = album.id === "Queen-King" ? Heart : Crown;

            return (
              <motion.button
                key={album.id}
                type="button"
                onClick={() => setActiveAlbum(album.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`relative flex min-h-[104px] items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 sm:p-5 ${
                  isActive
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
                    {counts[album.id]} audios
                  </span>
                </span>
                {isActive && (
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
              {filteredAudios.length} audios
            </span>
          )}
        </div>

        {loading ? (
          <div className="flex min-h-56 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.025]">
            <div className="text-center">
              <Loader2 className="mx-auto h-9 w-9 animate-spin text-pink-300" />
              <p className="mt-4 text-sm text-stone-400">
                Loading audio memories...
              </p>
            </div>
          </div>
        ) : loadError ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.025] px-5 py-12 text-center">
            <p className="font-serif text-2xl text-white">
              No se pudo cargar la biblioteca de audios.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-full border border-pink-300/30 px-5 py-2 text-sm text-pink-200"
            >
              Volver a cargar
            </button>
          </div>
        ) : filteredAudios.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.025] px-5 py-16 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-300/20 bg-pink-400/[0.07] text-pink-200">
              <Music size={30} />
            </span>
            <p className="mt-5 font-serif text-2xl text-white">
              Todavía no hay audios en este álbum.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-stone-400">
              Cuando subas grabaciones o canciones, aparecerán aquí.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAudios.map((audio, index) => (
              <motion.article
                key={audio.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-5 shadow-[0_16px_45px_rgba(0,0,0,0.18)] transition duration-300 hover:border-pink-300/30 hover:bg-pink-500/[0.045] sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-pink-300/20 bg-pink-400/10 text-pink-200 transition group-hover:scale-105">
                  <Music size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-3 truncate font-serif text-lg text-white sm:text-xl">
                    {audio.name || `Audio ${index + 1}`}
                  </p>
                  <audio controls preload="none" className="h-10 w-full">
                    <source src={audio.url} />
                    Tu navegador no admite la reproducción de audio.
                  </audio>
                </div>

                <Heart
                  size={18}
                  className="hidden shrink-0 text-pink-300/60 sm:block"
                />
              </motion.article>
            ))}
          </div>
        )}

        {!loading && !loadError && filteredAudios.length > 0 && (
          <p className="mt-7 text-center text-xs tracking-wide text-stone-500">
            {filteredAudios.length} audios · A little piece of our story, kept forever ♡
          </p>
        )}
      </div>
    </section>
  );
}
