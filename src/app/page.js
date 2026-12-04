import FeaturesSection from "@/components/FeaturesSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import NewsletterSection from "@/components/NewsletterSection";
import RecentEventsSection from "@/components/RecentEventsSection";

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <FeaturesSection/>
      <RecentEventsSection />
      <GallerySection/>
      <NewsletterSection/>
    </main>
  );
};

export default HomePage;
