import Navbar from "./Navbar";
import Hero from "./Hero";
import Story from "./Story";
import MenuSection from "./MenuSection";
import SignatureDishes from "./SignatureDishes";
import Gallery from "./Gallery";
import Experience from "./Experience";
import Reservation from "./Reservation";
import Location from "./Location";
import Footer from "./Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bone text-ink">
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:bg-ember focus:px-4 focus:py-2 focus:text-sm focus:text-bone"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <MenuSection />
        <SignatureDishes />
        <Gallery />
        <Experience />
        <Reservation />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
