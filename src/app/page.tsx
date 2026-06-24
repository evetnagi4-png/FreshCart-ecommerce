import CategoriesSection from "@/components/home/CategoriesSection";
import MainSlider from "@/components/home/MainSlider";
import ProductsSection from "@/components/home/ProductsSection";

export default function Home() {
  return (
    <div className="pt-20">
      <div className="container mx-auto">
        <MainSlider/>
        <CategoriesSection/>
        <ProductsSection/>
      </div>
    </div>
  );
}
