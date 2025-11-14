import AboutSection from "./_components/AboutSection";
import CTABanner from "./_components/CTABanner";
import FeaturedMenuSection from "./_components/FeaturedMenuSection";
import HeroSection from "./_components/HeroSection";

function Home() {
  return (
    <main className="">
      <HeroSection />
      <AboutSection />
      <FeaturedMenuSection />
      <CTABanner />
    </main>
  );
}

export default Home;
