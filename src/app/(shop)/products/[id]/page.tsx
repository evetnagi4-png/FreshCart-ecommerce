import { IProduct } from "@/types/product.type";
import Image from "next/image";
import { TiStarFullOutline } from "react-icons/ti";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/products/AddToCartButton";

async function getProduct(id: string): Promise<IProduct> {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) notFound();
  const data = await res.json();
  return data.data;
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Images */}
          <div className="lg:w-1/2">
            <div className="bg-gray-50 rounded-2xl overflow-hidden mb-4">
              <Image
                src={product.imageCover}
                alt={product.title}
                width={600}
                height={600}
                className="w-full h-[450px] object-contain p-6"
                priority
              />
            </div>
            {product.images?.length > 0 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.slice(0, 4).map((img, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-gray-200 bg-gray-50"
                  >
                    <Image
                      src={img}
                      alt={`${product.title} ${i + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="lg:w-1/2 flex flex-col">
            {/* Category & Brand */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-medium bg-red-50 text-red-500 px-3 py-1 rounded-full">
                {product.category?.name}
              </span>
              {product.brand && (
                <span className="text-xs font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  {product.brand.name}
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-snug">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <TiStarFullOutline
                    key={i}
                    className={
                      i < Math.round(product.ratingsAverage)
                        ? "text-yellow-400"
                        : "text-gray-200"
                    }
                    size={18}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">
                ({product.ratingsQuantity} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-gray-900">
                {product.priceAfterDiscount ?? product.price} EGP
              </span>
              {product.priceAfterDiscount && (
                <span className="text-xl text-gray-400 line-through">
                  {product.price} EGP
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3 mb-8 text-sm">
              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-gray-400 text-xs mb-1">Stock</p>
                <p className="font-semibold text-gray-800">{product.quantity} units</p>
              </div>
              <div className="bg-gray-50 rounded-lg px-4 py-3">
                <p className="text-gray-400 text-xs mb-1">Sold</p>
                <p className="font-semibold text-gray-800">{product.sold ?? 0} units</p>
              </div>
            </div>

            {/* Actions */}
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
