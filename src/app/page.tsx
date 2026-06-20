import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import SignatureDishes from "@/components/SignatureDishes";
import Testimonials from "@/components/Testimonials";
import MenuSection from "@/components/MenuSection";
import Gallery from "@/components/Gallery";
import Visit from "@/components/Visit";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";

export default function Home() {
  return (
    <>
      <PageLoader />
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <SignatureDishes />
        <Testimonials />
        <MenuSection />
        <Gallery />
        <Visit />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
