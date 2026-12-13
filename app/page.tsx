import Navbar from "./componentes/Navbar";
import Hero from "./componentes/Hero";
import Story from "./componentes/Story";
import Gallery from "./componentes/Gallery";
import LoveLetter from "./componentes/LoveLetter";
import MemoryBook from "./componentes/MemoryBook";
import Videos from "./componentes/Videos";
import Audios from "./componentes/Audios";
import Countdown from "./componentes/Countdown";
import FinalMessage from "./componentes/FinalMessage";
import Footer from "./componentes/Footer";
import MusicPlayer from "./componentes/MusicPlayer";
import FloatingHearts from "./componentes/FloatingHearts";
import Particles from "./componentes/Partículas";
import WelcomeModal from "./componentes/WelcomeModal";
import LanguageSwitcher from "./componentes/LanguageSwitcher";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <Particles />
      <FloatingHearts />

      <WelcomeModal />

      <Navbar />

      <div className="fixed top-24 right-6 z-50">
        <LanguageSwitcher />
      </div>

      <MusicPlayer />

      <Hero />

      <Story />

      <Gallery />

      <LoveLetter />

      <MemoryBook />

      <Videos />

      <Audios />

      <Countdown />

      <FinalMessage />

      <Footer />
    </main>
  );
}
