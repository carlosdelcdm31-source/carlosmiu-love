
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Music, Loader2, Crown } from "lucide-react";

type AudioItem = {
  id: string;
  url: string;
  public_id: string;
  name: string;
};

type Collection = "Queen" | "King" | "Queen-King";

const albums: { id: Collection; label: string }[] = [
  { id: "Queen", label: "Queen" },
  { id: "King", label: "King" },
  { id: "Queen-King", label: "Queen & King" },
];

export default function Audios() {
  const [audios, setAudios] = useState<AudioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeAlbum, setActiveAlbum] =
    useState<Collection>("Queen-King");

  useEffect(() => {
    let active = true;

    async function loadAudios() {
      try {
        const response = await fetch("/api/audios", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("No se pudieron cargar los audios");
        }

        const data = await response.json();

        if (active && Array.isArray(data)) {
          setAudios(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAudios();

    return () => {
      active = false;
    };
  }, []);

  const filteredAudios = audios.filter((audio) => {
    const folder = audio.public_id?.split("/")[0];

    const collection =
      folder === "Queen" || folder === "King" || folder === "Queen-King"
        ? folder
        : "Queen-King";

    return collection === activeAlbum;
  });

  return (
    <section
      id="audios"
      className="relative overflow-hidden py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-pink-500/15 text-pink-300">
            <Music size={30} />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-pink-300">
            Our memories
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            Our voices, our songs
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-white/50">
            Cada voz, cada canción y cada recuerdo tiene un lugar especial.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {albums.map((album) => {
            const active = activeAlbum === album.id;

            return (
              <button
                key={album.id}
                onClick={() => setActiveAlbum(album.id)}
                className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${
                  active
                    ? "border-pink-400 bg-pink-500/20 text-pink-200"
                    : "border-white/10 bg-white/5 text-white/60 hover:border-pink-400/40"
                }`}
              >
                {album.id === "Queen-King" ? (
                  <Heart size={16} />
                ) : (
                  <Crown size={16} />
                )}
                {album.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-9 w-9 animate-spin text-pink-400" />
          </div>
        ) : filteredAudios.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-14 text-center">
            <Music
              size={38}
              className="mx-auto mb-4 text-pink-300/70"
            />
            <p className="text-white/70">
              Todavía no hay audios en este álbum.
            </p>
            <p className="mt-2 text-sm text-white/40">
              Cuando subas grabaciones o canciones, aparecerán aquí.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAudios.map((audio, index) => (
              <motion.div
                key={audio.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:flex-row sm:items-center"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-300">
                  <Music size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-3 truncate font-semibold text-white">
                    {audio.name || `Audio ${index + 1}`}
                  </p>

                  <audio
                    controls
                    preload="none"
                    className="w-full"
                  >
                    <source src={audio.url} />
                  </audio>
                </div>

                <Heart
                  size={18}
                  className="hidden shrink-0 text-pink-300/60 sm:block"
                />
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filteredAudios.length > 0 && (
          <p className="mt-6 text-center text-sm text-white/35">
            {filteredAudios.length} audios
          </p>
        )}
      </div>
    </section>
  );
}
