"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, Volume2, VolumeX, Heart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function MusicPlayer() {
  const { t } = useLanguage();

  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(35);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume / 100;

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
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (error) {
      console.error("No se pudo reproducir la música:", error);
      setPlaying(false);
    }
  }

  function handleVolumeChange(value: number) {
    setVolume(value);
    if (audioRef.current && value > 0 && audioRef.current.muted) {
      audioRef.current.muted = false;
    }
  }

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.muted || volume === 0) {
      audio.muted = false;
      setVolume((current) => (current === 0 ? 35 : current));
    } else {
      audio.muted = true;
    }
  }

  return (
    <>
      <audio ref={audioRef} loop preload="metadata">
        <source src="/music/our-song.mp3" type="audio/mpeg" />
      </audio>

      <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-64 rounded-2xl border border-pink-300/20 bg-[#100910]/95 p-4 shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-300/20 bg-pink-400/10 text-pink-200">
                  <Music2 size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-base text-white">
                    {t.music}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-pink-200/60">
                    Carlos & Miu · Our song
                  </p>
                </div>
                <Heart size={15} className="fill-pink-400/70 text-pink-400/70" />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={volume === 0 ? "Activar volumen" : "Silenciar música"}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-pink-200 transition hover:border-pink-300/40 hover:bg-pink-500/10"
                >
                  {volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>

                <input
                  aria-label="Volumen de la música"
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(event) => handleVolumeChange(Number(event.target.value))}
                  className="h-1.5 min-w-0 flex-1 cursor-pointer accent-pink-400"
                />

                <span className="w-8 text-right text-[11px] tabular-nums text-stone-400">
                  {volume}%
                </span>
              </div>

              <p className="mt-3 text-[10px] leading-5 text-stone-500">
                La música comienza cuando pulsas el botón de reproducción.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowControls((current) => !current)}
            aria-label={showControls ? "Ocultar controles de música" : "Mostrar controles de música"}
            aria-expanded={showControls}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#100910]/90 text-pink-200 shadow-lg backdrop-blur-xl transition hover:border-pink-300/40 hover:bg-pink-500/15"
          >
            {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          <motion.button
            type="button"
            onClick={toggleMusic}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            animate={playing ? { boxShadow: ["0 0 15px rgba(236,72,153,0.22)", "0 0 30px rgba(236,72,153,0.48)", "0 0 15px rgba(236,72,153,0.22)"] } : {}}
            transition={{ duration: 2, repeat: playing ? Infinity : 0 }}
            aria-label={playing ? "Pausar música" : "Reproducir música"}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-pink-300/40 bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-[0_10px_35px_rgba(236,72,153,0.3)] transition hover:brightness-110 sm:h-16 sm:w-16"
          >
            {playing ? <Pause size={23} fill="currentColor" /> : <Play size={23} fill="currentColor" className="ml-1" />}
          </motion.button>
        </div>
      </div>
    </>
  );
}
