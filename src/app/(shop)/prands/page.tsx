import { getBrands } from "@/services/brands.service";
import { IBrand } from "@/types/brand.type";
import SectionTitle from "@/components/shared/SectionTitle";
import Image from "next/image";

export default async function BrandsPage() {
  const { data: brands }: { data: IBrand[] } = await getBrands();

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <SectionTitle title="Shop" subtitle="All Brands" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {brands.map((brand) => (
            <div
              key={brand._id}
              className="group cursor-pointer border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center hover:border-red-400 hover:shadow-lg transition-all duration-300"
            >
              <Image
                src={brand.image}
                alt={brand.name}
                width={200}
                height={200}
                className="w-full h-[120px] object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="mt-3 font-semibold text-sm text-gray-700 group-hover:text-red-500 transition-colors text-center">
                {brand.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
