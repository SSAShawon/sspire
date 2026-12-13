import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import GamingRooms from "@/components/home/GamingRooms";
import PopularGames from "@/components/home/PopularGames";
import HomeDestinations from "@/components/home/HomeDestinations";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PricingPreview from "@/components/home/PricingPreview";
import ArenaCallout from "@/components/home/ArenaCallout";
import ContactLocation from "@/components/home/ContactLocation";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-obsidian">
        <HeroSection />
        <GamingRooms />
        <PopularGames />
        <HomeDestinations />
        <WhyChooseUs />
        <PricingPreview />
        <ArenaCallout />
        <ContactLocation />
      </main>
      <Footer />
    </>
  );
}
