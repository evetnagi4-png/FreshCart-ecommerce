"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, CreditCard, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { IProduct } from "@/types/product.type";
import { Button } from "@/components/ui/button";

export default function AddToCartButton({ product }: { product: IProduct }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.priceAfterDiscount ?? product.price,
      imageCover: product.imageCover,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleCheckout = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.priceAfterDiscount ?? product.price,
      imageCover: product.imageCover,
    });
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Button
        onClick={handleAddToCart}
        className={`flex-1 py-6 flex items-center justify-center gap-2 transition-all duration-300 ${
          added
            ? "bg-green-500 hover:bg-green-600"
            : "bg-black hover:bg-gray-800"
        } text-white`}
      >
        {added ? (
          <>
            <Check size={18} />
            Added!
          </>
        ) : (
          <>
            <ShoppingCart size={18} />
            Add to Cart
          </>
        )}
      </Button>

      <Button
        onClick={handleCheckout}
        className="flex-1 py-6 bg-red-500 hover:bg-red-600 text-white flex items-center justify-center gap-2"
      >
        <CreditCard size={18} />
        Buy Now
      </Button>
    </div>
  );
}
