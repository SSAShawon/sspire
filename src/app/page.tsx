
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import GamingRooms from "@/components/home/GamingRooms";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularGames from "@/components/home/PopularGames";
import PricingPreview from "@/components/home/PricingPreview";
import LiveAvailability from "@/components/home/LiveAvailability";
import ContactLocation from "@/components/home/ContactLocation";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian">
      <Navbar />
      <HeroSection />
      <GamingRooms />
      <WhyChooseUs />
      <PopularGames />
      <PricingPreview />
      <LiveAvailability />
      <ContactLocation />
      <Footer />
    </main>
  );
}
