import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import GamingRooms from "@/components/home/GamingRooms";
import PopularGames from "@/components/home/PopularGames";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PricingPreview from "@/components/home/PricingPreview";
import LaunchPreview from "@/components/home/LaunchPreview";
import ContactLocation from "@/components/home/ContactLocation";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-obsidian">
        <HeroSection />
        <GamingRooms />
        <PopularGames />
        <WhyChooseUs />
        <PricingPreview />
        <LaunchPreview />
        <ContactLocation />
      </main>
      <Footer />
    </>
  );
}
