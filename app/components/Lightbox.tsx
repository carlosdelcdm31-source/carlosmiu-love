"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

type Props = {
  images: string[];
  index: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function Lightbox({
  images,
  index,
  onClose,
  onNext,
  onPrev,
}: Props) {
  if (index === null) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Cerrar */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-2xl text-white backdrop-blur-xl transition hover:scale-110 hover:bg-pink-500"
        >
          ✕
        </button>

        {/* Imagen */}
        <motion.div
          key={images[index]}
          initial={{
            opacity: 0,
            scale: 0.92,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.92,
          }}
          transition={{
            duration: 0.25,
          }}
          className="relative h-[85vh] w-[92vw] max-w-7xl"
        >
          <Image
            src={images[index]}
            alt={`Memory ${index + 1}`}
            fill
            priority
            unoptimized
            className="object-contain select-none"
          />
        </motion.div>

        {/* Botón anterior */}
        {images.length > 1 && (
          <button
            onClick={onPrev}
            className="absolute left-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-4xl text-white backdrop-blur-xl transition hover:scale-110 hover:bg-pink-500 md:left-8"
          >
            ‹
          </button>
        )}

        {/* Botón siguiente */}
        {images.length > 1 && (
          <button
            onClick={onNext}
            className="absolute right-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-4xl text-white backdrop-blur-xl transition hover:scale-110 hover:bg-pink-500 md:right-8"
          >
            ›
          </button>
        )}

        {/* Contador */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-white/10 px-6 py-2 text-sm font-semibold text-white backdrop-blur-xl">
          {index + 1} / {images.length}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}