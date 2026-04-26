import HeroBanner from "@/componets/layout/HeroBanner";
import Products from "@/componets/layout/Products";
import TrustBadges from "@/componets/layout/TrustBadges";
import ShopCategories from "@/componets/layout/ShopCategories";
import PromoBanner from "@/componets/layout/PromoBanner";
import Newsletter from "@/componets/layout/Newsletter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <section className="w-full mx-auto" >
        <HeroBanner></HeroBanner>
      </section>
      
      <section className="w-full">
        <TrustBadges />
      </section>

      <section className="w-full mt-4">
        <ShopCategories />
      </section>

      <section className="w-full mt-4">
        <PromoBanner />
      </section>
      
      <section className="w-11/12 md:max-w-7xl mx-auto mt-4 mb-20">
        <Products></Products>
      </section>

      <section className="w-full mt-auto">
        <Newsletter />
      </section>
    </div>
  );
}
