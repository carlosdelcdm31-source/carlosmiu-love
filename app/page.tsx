import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import LoveLetter from "./components/LoveLetter";
import MemoryBook from "./components/MemoryBook";
import Videos from "./components/Videos";
import Countdown from "./components/Countdown";
import FinalMessage from "./components/FinalMessage";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";
import FloatingHearts from "./components/FloatingHearts";
import Particles from "./components/Particles";
import WelcomeModal from "./components/WelcomeModal";
import LanguageSwitcher from "./components/LanguageSwitcher";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      {/* Animaciones de fondo */}
      <Particles />
      <FloatingHearts />

      {/* Pantalla de bienvenida */}
      <WelcomeModal />

      {/* Navegación */}
      <Navbar />

      {/* Selector de idioma */}
      <div className="fixed top-24 right-6 z-50">
        <LanguageSwitcher />
      </div>

      {/* Reproductor de música */}
      <MusicPlayer />

      {/* ---------- Contenido principal ---------- */}

      {/* Hero */}
      <Hero />

      {/* Nuestra historia */}
      <Story />

      {/* Galería de fotos */}
      <Gallery />

      {/* Carta de amor */}
      <LoveLetter />

      {/* Libro de recuerdos */}
      <MemoryBook />

      {/* Galería de videos */}
      <Videos />

      {/* Cuenta regresiva */}
      <Countdown />

      {/* Mensaje final */}
      <FinalMessage />

      {/* Pie de página */}
      <Footer />
    </main>
  );
}