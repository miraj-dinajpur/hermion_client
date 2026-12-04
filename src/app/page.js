import FeaturesSection from "@/components/FeaturesSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import RecentEventsSection from "@/components/RecentEventsSection";

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <FeaturesSection/>
      <RecentEventsSection />
      <GallerySection/>
    </main>
  );
};

export default HomePage;
