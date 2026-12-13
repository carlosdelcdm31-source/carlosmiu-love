"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Music2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Heart,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

type AudioItem = {
  id: string;
  url: string;
  public_id: string;
  name: string;
  format?: string;
};

export default function MusicPlayer() {
  const { t } = useLanguage();

  const audioRef = useRef<HTMLAudioElement>(null);
  const [audios, setAudios] = useState<AudioItem[]>([]);
  const [selectedAudioId, setSelectedAudioId] = useState("");
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(35);
  const [muted, setMuted] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [loadingAudios, setLoadingAudios] = useState(true);
  const [audioError, setAudioError] = useState("");

  const selectedAudio = audios.find((item) => item.id === selectedAudioId);

  useEffect(() => {
    let cancelled = false;

    async function loadAudios() {
      try {
        setLoadingAudios(true);
        setAudioError("");

        const response = await fetch("/api/audios", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("No se pudieron cargar los audios.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("La respuesta de audios no tiene el formato esperado.");
        }

        if (!cancelled) {
          const validAudios = data.filter(
            (item: AudioItem) => item?.id && item?.url
          );

          setAudios(validAudios);
          setSelectedAudioId((current) => {
            if (current && validAudios.some((item: AudioItem) => item.id === current)) {
              return current;
            }
            return validAudios[0]?.id || "";
          });
        }
      } catch (error) {
        console.error("Error cargando música:", error);
        if (!cancelled) {
          setAudioError("No se pudieron cargar los audios. Inténtalo de nuevo.");
        }
      } finally {
        if (!cancelled) setLoadingAudios(false);
      }
    }

    loadAudios();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume / 100;
    audio.muted = muted;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, [volume, muted, selectedAudioId]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    setPlaying(false);
  }, [selectedAudioId]);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio || !selectedAudio) return;

    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (error) {
      console.error("No se pudo reproducir el audio:", error);
      setPlaying(false);
      setAudioError("No se pudo reproducir este audio.");
    }
  }

  function handleVolumeChange(value: number) {
    setVolume(value);
    if (value > 0) setMuted(false);
    else setMuted(true);
  }

  function toggleMute() {
    setMuted((current) => !current);
  }

  function handleAudioChange(value: string) {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlaying(false);
    setAudioError("");
    setSelectedAudioId(value);
  }

  return (
    <>
      {selectedAudio && (
        <audio
          ref={audioRef}
          key={selectedAudio.id}
          src={selectedAudio.url}
          loop
          preload="metadata"
          onError={() => setAudioError("No se pudo cargar este audio.")}
        />
      )}

      <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-[min(19rem,calc(100vw-2rem))] rounded-2xl border border-pink-300/20 bg-[#100910]/95 p-4 text-white shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-pink-300/20 bg-pink-400/10 text-pink-200">
                  <Music2 size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-base">
                    {selectedAudio?.name || t.music || "Reproducir música"}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-pink-200/60">
                    Carlos & Miu · Nuestra música
                  </p>
                </div>
                <Heart
                  size={15}
                  className="shrink-0 fill-pink-400/70 text-pink-400/70"
                />
              </div>

              <label
                htmlFor="music-audio-select"
                className="mb-2 block text-xs font-medium text-pink-100/80"
              >
                Elegir audio
              </label>
              <div className="relative">
                <select
                  id="music-audio-select"
                  value={selectedAudioId}
                  onChange={(event) => handleAudioChange(event.target.value)}
                  disabled={loadingAudios || audios.length === 0}
                  className="w-full appearance-none rounded-xl border border-pink-300/20 bg-white/[0.06] px-3 py-3 pr-9 text-sm text-white outline-none focus:border-pink-300/60 disabled:opacity-60"
                >
                  {loadingAudios && <option value="">Cargando audios...</option>}
                  {!loadingAudios && audios.length === 0 && (
                    <option value="">No hay audios disponibles</option>
                  )}
                  {audios.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                      className="bg-[#180d19] text-white"
                    >
                      {item.name || item.public_id}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-pink-200"
                />
              </div>

              {audioError && (
                <p className="mt-2 text-xs leading-5 text-rose-300">
                  {audioError}
                </p>
              )}

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Activar volumen" : "Silenciar música"}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-pink-200 transition hover:border-pink-300/40 hover:bg-pink-500/10"
                >
                  {muted || volume === 0 ? (
                    <VolumeX size={17} />
                  ) : (
                    <Volume2 size={17} />
                  )}
                </button>

                <input
                  aria-label="Volumen de la música"
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(event) =>
                    handleVolumeChange(Number(event.target.value))
                  }
                  className="h-1.5 min-w-0 flex-1 cursor-pointer accent-pink-400"
                />

                <span className="w-8 text-right text-[11px] tabular-nums text-stone-400">
                  {muted ? "0%" : `${volume}%`}
                </span>
              </div>

              <p className="mt-3 text-[10px] leading-5 text-stone-400">
                {loadingAudios
                  ? "Cargando tu biblioteca musical..."
                  : audios.length > 0
                    ? "Elige una canción y pulsa reproducir."
                    : "Sube tus audios a la biblioteca para poder elegirlos aquí."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowControls((current) => !current)}
            aria-label={
              showControls
                ? "Ocultar controles de música"
                : "Mostrar controles de música"
            }
            aria-expanded={showControls}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#100910]/90 text-pink-200 shadow-lg backdrop-blur-xl transition hover:border-pink-300/40 hover:bg-pink-500/15"
          >
            {muted || volume === 0 ? (
              <VolumeX size={18} />
            ) : (
              <Volume2 size={18} />
            )}
          </button>

          <motion.button
            type="button"
            onClick={toggleMusic}
            disabled={!selectedAudio}
            whileHover={{ scale: selectedAudio ? 1.06 : 1 }}
            whileTap={{ scale: selectedAudio ? 0.94 : 1 }}
            animate={
              playing
                ? {
                    boxShadow: [
                      "0 0 15px rgba(236,72,153,0.22)",
                      "0 0 30px rgba(236,72,153,0.48)",
                      "0 0 15px rgba(236,72,153,0.22)",
                    ],
                  }
                : {}
            }
            transition={{ duration: 2, repeat: playing ? Infinity : 0 }}
            aria-label={playing ? "Pausar música" : "Reproducir música"}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-pink-300/40 bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-[0_10px_35px_rgba(236,72,153,0.3)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 sm:h-16 sm:w-16"
          >
            {playing ? (
              <Pause size={23} fill="currentColor" />
            ) : (
              <Play
                size={23}
                fill="currentColor"
                className="ml-1"
              />
            )}
          </motion.button>
        </div>
      </div>
    </>
  );
}
