"use client";

import { motion } from "framer-motion";

const memories = [
  {
    fecha: "MAYO 2025",
    titulo: "🎮 Nuestro primer encuentro",
    texto:
      "Todo comenzó durante una batalla de TikTok. Lo que parecía una simple transmisión terminó siendo el inicio de la historia más bonita de nuestras vidas. Ninguno imaginaba que aquel momento cambiaría nuestro destino.",
  },
  {
    fecha: "MAYO 2025",
    titulo: "💬 Nuestro primer mensaje",
    texto:
      "Después de aquella batalla empezamos a hablar. Aún recuerdo cuando te pregunté: «¿Te gustan los Cheetos?». Esa conversación tan sencilla terminó siendo el primer paso de algo maravilloso.",
  },
  {
    fecha: "13 JULIO 2025",
    titulo: "💖 El comienzo de nosotros",
    texto:
      "Ese día decidimos caminar juntos. Desde entonces cada llamada, cada fotografía, cada risa y cada momento compartido hicieron que nuestro amor creciera cada día un poco más.",
  },
  {
    fecha: "AGOSTO 2025",
    titulo: "🌙 Noches interminables",
    texto:
      "Pasábamos horas hablando hasta quedarnos dormidos. No importaba la distancia ni la diferencia de horario; siempre encontrábamos tiempo para estar juntos.",
  },
  {
    fecha: "SEPTIEMBRE 2025",
    titulo: "❤️ Aprendiendo a amar",
    texto:
      "Aprendimos que amar también significa tener paciencia, confiar y apoyarnos incluso cuando las cosas no son fáciles. Cada dificultad nos hizo más fuertes.",
  },
  {
    fecha: "HOY",
    titulo: "♾️ Nuestra promesa",
    texto:
      "Todavía nos queda mucho camino por recorrer. Sueño con viajar contigo, construir un hogar, cumplir nuestras metas y seguir escribiendo nuevos capítulos de esta hermosa historia.",
  },
];

export default function MemoryBook() {
  return (
    <section
      id="album"
      className="max-w-5xl mx-auto px-6 py-24"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-5xl font-bold mb-16"
      >
        📖 Nuestro Álbum
      </motion.h2>

      <div className="space-y-8">
        {memories.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="rounded-3xl border border-pink-500/40 bg-slate-900/70 p-8 backdrop-blur-lg shadow-xl"
          >
            <p className="text-pink-400 font-bold tracking-[4px] uppercase">
              {item.fecha}
            </p>

            <h3 className="mt-3 text-3xl font-bold text-white">
              {item.titulo}
            </h3>

            <p className="mt-5 text-lg leading-8 text-gray-300">
              {item.texto}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}