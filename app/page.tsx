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
      {/* Fondo */}
      <Particles />
      <FloatingHearts />

      {/* Bienvenida */}
      <WelcomeModal />

      {/* Barra superior */}
      <Navbar />

      {/* Selector de idioma */}
      <div className="fixed top-24 right-6 z-50">
        <LanguageSwitcher />
      </div>

      {/* Música */}
      <MusicPlayer />

      {/* Contenido */}
      <Hero />

      <Story />

      <Gallery />

      <LoveLetter />

      <MemoryBook />

      <Videos />

      <Countdown />

      <FinalMessage />

      <Footer />
    </main>
  );
}