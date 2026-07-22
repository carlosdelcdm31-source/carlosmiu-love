"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function MusicPlayer() {
  const { t } = useLanguage();

  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.volume = 0.35;

    const audio = audioRef.current;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  async function toggleMusic() {
    if (!audioRef.current) return;

    try {
      if (audioRef.current.paused) {
        await audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <audio ref={audioRef} loop preload="metadata">
        <source src="/music/our-song.mp3" type="audio/mpeg" />
      </audio>

      <motion.button
        onClick={toggleMusic}
        whileHover={{
          scale: 1.1,
        }}
        whileTap={{
          scale: 0.92,
        }}
        animate={
          playing
            ? {
                scale: [1, 1.08, 1],
              }
            : {}
        }
        transition={{
          duration: 1.6,
          repeat: playing ? Infinity : 0,
        }}
        aria-label={t.music}
        className="fixed bottom-6 right-6 z-[100] flex h-16 w-16 items-center justify-center rounded-full border border-pink-400/30 bg-gradient-to-br from-pink-500 to-rose-500 text-3xl shadow-[0_10px_40px_rgba(236,72,153,0.45)] backdrop-blur-xl transition"
      >
        {playing ? "⏸️" : "🎵"}
      </motion.button>

      {playing && (
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
          }}
          className="fixed bottom-26 right-6 z-[99] rounded-2xl border border-white/10 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-xl"
        >
          {t.music}
        </motion.div>
      )}
    </>
  );
}