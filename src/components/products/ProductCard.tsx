"use client";

import Image from "next/image";
import Link from "next/link";
import { TiStarFullOutline } from "react-icons/ti";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { IProduct } from "@/types/product.type";

export default function ProductCard({ product }: { product: IProduct }) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      imageCover: product.imageCover,
    });
  };

  return (
    <Link
      href={`/products/${product.id}`}
      className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      <div className="relative overflow-hidden">
        <Image
          src={product.imageCover}
          alt={product.title}
          width={400}
          height={300}
          className="w-full h-[260px] object-contain bg-gray-100 group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 w-full py-3 bg-black text-white text-sm font-medium flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-900"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-red-500 font-medium mb-1">
          {product.category?.name}
        </p>
        <h3 className="font-semibold text-sm text-gray-800 line-clamp-2 mb-3 flex-1">
          {product.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="font-bold text-gray-900">{product.price} EGP</span>
          <div className="flex items-center gap-1">
            <TiStarFullOutline className="text-yellow-400" />
            <span className="text-sm text-gray-500">{product.ratingsAverage}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
