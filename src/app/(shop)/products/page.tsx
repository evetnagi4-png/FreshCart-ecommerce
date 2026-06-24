import { IProduct } from "@/types/product.type";
import SectionTitle from "@/components/shared/SectionTitle";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";

async function fetchProducts(categoryId?: string) {
  const url = categoryId
    ? `https://ecommerce.routemisr.com/api/v1/products?limit=40&category=${categoryId}`
    : `https://ecommerce.routemisr.com/api/v1/products?limit=40`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(res.statusText);
  return res.json();
}

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; name?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category, name } = await searchParams;
  const { data: products }: { data: IProduct[] } = await fetchProducts(category);
  const pageTitle = name ? decodeURIComponent(name) : "All Products";

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex items-center justify-between flex-wrap gap-4">
          <SectionTitle title={name ? "Category" : "Our Store"} subtitle={pageTitle} />
          {name && (
            <Link
              href="/products"
              className="text-sm text-gray-500 hover:text-red-500 border border-gray-300 hover:border-red-400 px-4 py-2 rounded-md transition-colors"
            >
              ✕ Clear Filter
            </Link>
          )}
        </div>

        {!products?.length ? (
          <div className="flex flex-col items-center py-24 gap-4">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
            <Link href="/categories" className="text-red-500 hover:underline text-sm">
              Browse all categories
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
