import HeroBanner from "@/componets/layout/HeroBanner";
import Products from "@/componets/layout/Products";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <section className="w-full mx-auto" >
        <HeroBanner></HeroBanner>
      </section>
      <section className="w-11/12 mx-auto">
        <Products></Products>
      </section>
    </div>
  );
}
