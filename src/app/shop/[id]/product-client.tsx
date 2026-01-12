"use client";

import { useState } from "react";
import { addToCart } from "@/lib/cart";
import Image from "next/image";

export default function ProductClient({ product }: { product: any }) {
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.images[0],
      color: selectedColor || undefined,
      size: selectedSize || undefined,
      quantity,
    });

    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-6 md:py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* IMAGE GALLERY */}
        <div className="md:sticky md:top-24 space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {product.images.map((img: string, i: number) => (
              <button
                key={i}
                onClick={() => setMainImage(img)}
                className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border
                  ${
                    mainImage === img
                      ? "border-black"
                      : "border-gray-200 hover:border-black"
                  }
                `}
              >
                <Image
                  src={img}
                  alt=""
                  fill
                  className="object-cover"
                  unoptimized
                />
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCT INFO */}
        <div className="space-y-6">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {product.name}
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-green-700">
            {product.price} ETB
          </p>

          {/* DESCRIPTION */}
          {product.description && (
            <div className="space-y-1">
              <h3 className="font-semibold">Description</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                {product.description}
              </p>
            </div>
          )}

          {/* COLORS */}
          {product.colors?.length > 0 && (
            <div>
              <p className="font-semibold mb-2">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color: string) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-full border text-sm transition
                      ${
                        selectedColor === color
                          ? "bg-black text-white border-black"
                          : "border-gray-300 hover:border-black"
                      }
                    `}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIZES */}
          {product.sizes?.length > 0 && (
            <div>
              <p className="font-semibold mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-md border text-sm transition
                      ${
                        selectedSize === size
                          ? "bg-black text-white border-black"
                          : "border-gray-300 hover:border-black"
                      }
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUANTITY */}
          <div>
            <p className="font-semibold mb-2">Quantity</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 border rounded-lg text-xl hover:border-black"
              >
                −
              </button>

              <span className="w-12 text-center text-lg font-medium">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 border rounded-lg text-xl hover:border-black"
              >
                +
              </button>
            </div>
          </div>

          {/* ADD TO CART */}
          <button
            disabled={
              quantity < 1 ||
              (product.colors?.length && !selectedColor) ||
              (product.sizes?.length && !selectedSize)
            }
            onClick={handleAddToCart}
            className="w-full bg-black text-white px-8 py-4 rounded-xl
                       text-base sm:text-lg font-semibold
                       hover:bg-gray-900 transition
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* SUCCESS TOAST */}
      {showToast && (
        <div
          className="
            fixed bottom-6 left-1/2 -translate-x-1/2
            sm:left-auto sm:right-6 sm:translate-x-0
            bg-black text-white px-6 py-4
            rounded-xl shadow-xl animate-slide-in
          "
        >
          ✅ Added to cart
        </div>
      )}
    </div>
  );
}
