import HeroSection from "../../shared/components/home/HeroSection";
import CategorySection from "../../shared/components/home/CategorySection";
import FeaturedProducts from "../../shared/components/home/FeaturedProducts";
import PromoBanner from "../../shared/components/home/PromoBanner";

const Home = () => {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
    </>
  );
};

export default Home;
