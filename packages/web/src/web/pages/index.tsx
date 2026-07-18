import { Navbar } from "../components/navbar";
import { Hero } from "../components/hero";
import { About } from "../components/about";
import { MenuSection } from "../components/menu-section";
import { Gallery } from "../components/gallery";
import { Reservation } from "../components/reservation";
import { Reviews } from "../components/reviews";
import { Contact, Footer } from "../components/contact";

export default function Index() {
  return (
    <div className="relative min-h-screen bg-ink text-sand">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Reviews />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
