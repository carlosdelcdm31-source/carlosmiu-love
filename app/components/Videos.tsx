"use client";

import { motion } from "framer-motion";

const videos = [
  {
    titulo: "Nuestro primer video",
    descripcion:
      "Aquí aparecerá el primer video de nuestros recuerdos cuando lo subamos.",
  },
  {
    titulo: "Viajes juntos",
    descripcion:
      "En esta sección guardaremos los videos de todos los lugares que conozcamos.",
  },
  {
    titulo: "Momentos especiales",
    descripcion:
      "Cada sonrisa, cada abrazo y cada aventura tendrá un lugar aquí para que podamos recordarlos siempre.",
  },
];

export default function Videos() {
  return (
    <section
      id="videos"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-5xl font-bold mb-16"
      >
        🎥 Nuestros Videos
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-3">
        {videos.map((video, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="rounded-3xl border border-pink-500/30 bg-slate-900/80 p-8 shadow-lg"
          >
            <div className="flex h-48 items-center justify-center rounded-2xl border-2 border-dashed border-pink-500/40 bg-slate-800 text-6xl">
              🎬
            </div>

            <h3 className="mt-6 text-2xl font-bold text-white">
              {video.titulo}
            </h3>

            <p className="mt-4 leading-7 text-gray-300">
              {video.descripcion}
            </p>
          </motion.div>
        ))}
      </div>

      <p className="mt-12 text-center text-gray-400 italic">
        Muy pronto este espacio estará lleno de nuestros mejores recuerdos en video.
      </p>
    </section>
  );
}