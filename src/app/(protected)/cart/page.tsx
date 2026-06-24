"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import SectionTitle from "@/components/shared/SectionTitle";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal } = useCart();
  const router = useRouter();

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <SectionTitle title="Home" subtitle="Your Cart" />
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <p className="text-xl text-gray-500">Your cart is empty</p>
            <Button asChild className="bg-red-500 hover:bg-red-600">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Cart Items */}
            <div className="flex-1">
              {/* Header row */}
              <div className="hidden md:grid grid-cols-4 text-sm text-gray-500 font-medium pb-3 border-b border-gray-200 mb-2">
                <span className="col-span-2">Product</span>
                <span className="text-center">Quantity</span>
                <span className="text-right">Subtotal</span>
              </div>

              {items.map((item, index) => (
                <div key={item.id}>
                  <div className="flex items-center gap-4 py-5 flex-wrap sm:flex-nowrap">
                    {/* Image */}
                    <Link href={`/products/${item.id}`} className="flex-shrink-0">
                      <Image
                        src={item.imageCover}
                        alt={item.title}
                        width={100}
                        height={100}
                        className="w-20 h-20 object-contain bg-gray-100 rounded-lg"
                      />
                    </Link>

                    {/* Title + price */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${item.id}`}>
                        <h3 className="font-semibold text-sm text-gray-800 line-clamp-2 hover:text-red-500 transition-colors">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-red-500 font-medium text-sm mt-1">{item.price} EGP</p>
                    </div>

                    {/* Qty controls */}
                    <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center hover:text-red-500 font-bold text-lg transition-colors"
                      >
                        −
                      </button>
                      <span className="font-semibold w-6 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center hover:text-red-500 font-bold text-lg transition-colors"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal */}
                    <span className="font-bold text-gray-900 w-24 text-right text-sm">
                      {item.price * item.quantity} EGP
                    </span>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors ml-1"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  {index < items.length - 1 && <Separator />}
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:w-80">
              <div className="border border-gray-200 rounded-xl p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-6">Cart Total</h2>
                <div className="flex justify-between mb-3 text-gray-600 text-sm">
                  <span>Subtotal:</span>
                  <span>{subtotal} EGP</span>
                </div>
                <div className="flex justify-between mb-3 text-gray-600 text-sm">
                  <span>Shipping:</span>
                  <span className="text-green-500 font-medium">Free</span>
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between font-bold text-lg mb-6">
                  <span>Total:</span>
                  <span className="text-red-500">{subtotal} EGP</span>
                </div>
                <Button
                  onClick={() => router.push("/checkout")}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-6"
                >
                  Proceed to Checkout
                </Button>
                <Link
                  href="/products"
                  className="block text-center mt-3 text-sm text-gray-400 hover:text-gray-600 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
