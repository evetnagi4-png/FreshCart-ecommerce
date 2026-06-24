import { getCategories } from "@/services/categories.service";
import { ICategory } from "@/types/category.type";
import SectionTitle from "@/components/shared/SectionTitle";
import Image from "next/image";
import Link from "next/link";

export default async function CategoriesPage() {
  const { data: categories }: { data: ICategory[] } = await getCategories();

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <SectionTitle title="Shop" subtitle="Browse All Categories" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/products?category=${category._id}&name=${encodeURIComponent(category.name)}`}
              className="group rounded-xl overflow-hidden border border-gray-200 hover:border-red-400 hover:shadow-lg transition-all duration-300"
            >
              <div className="bg-gray-50 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={400}
                  height={300}
                  className="w-full h-[180px] object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-semibold text-sm text-gray-800 group-hover:text-red-500 transition-colors">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
