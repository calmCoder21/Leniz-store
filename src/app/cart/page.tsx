"use client";

import { useEffect, useState } from "react";
import {
  CartItem,
  getCart,
  clearCart,
  updateQuantity,
  removeFromCart,
} from "@/lib/cart";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const refresh = () => setCart(getCart());
    refresh();
    window.addEventListener("cart_updated", refresh);
    return () =>
      window.removeEventListener("cart_updated", refresh);
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  /* 📲 Build WhatsApp message */
  const whatsappMessage = encodeURIComponent(
    `Hello Leniz Store 👋\n\nI would like to order:\n\n` +
      cart
        .map(
          (item) =>
            `• ${item.name}\n` +
            `  Description: ${item.description}\n` + // ✅ HERE
            `  Color: ${item.color || "—"}\n` +
            `  Size: ${item.size || "—"}\n` +
            `  Qty: ${item.quantity}\n` +
            `  Price: ${
              item.price * item.quantity
            } ETB\n`
        )
        .join("\n") +
      `\n---------------------\nTotal: ${total} ETB`
  );


  return (
    <div className="max-w-6xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">
        Your Cart
      </h1>

      {cart.length === 0 && (
        <p className="text-gray-500">
          Your cart is empty
        </p>
      )}

      <div className="space-y-4">
        {cart.map((item, i) => (
          <div
            key={i}
            className="flex gap-4 border rounded-xl p-4 items-center bg-white shadow-sm"
          >
            <img
              src={item.image}
              className="w-24 h-24 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h2 className="font-semibold text-lg">
                {item.name}
              </h2>
              <p className="text-sm text-gray-500">
                {item.color || "—"} /{" "}
                {item.size || "—"}
              </p>

              {/* Quantity controls */}
              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() =>
                    updateQuantity(
                      i,
                      item.quantity - 1
                    )
                  }
                  className="p-1 border rounded"
                >
                  <Minus size={16} />
                </button>

                <span className="font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    updateQuantity(
                      i,
                      item.quantity + 1
                    )
                  }
                  className="p-1 border rounded"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold">
                {item.price *
                  item.quantity}{" "}
                ETB
              </p>

              <button
                onClick={() => removeFromCart(i)}
                className="mt-2 text-red-600 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="mt-8 border-t pt-6">
          <p className="text-xl font-bold">
            Total: {total} ETB
          </p>

          <a
            href={`https://wa.me/251922429417?text=${whatsappMessage}`}
            target="_blank"
            className="inline-block mt-4 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
          >
            Checkout via WhatsApp
          </a>

          <button
            onClick={() => {
              clearCart();
              setCart([]);
            }}
            className="block mt-4 text-red-600"
          >
            Clear cart
          </button>
        </div>
      )}
    </div>
  );
}
