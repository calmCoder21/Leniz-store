"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter, useSearchParams } from "next/navigation";

const SIZE_OPTIONS: Record<string, string[] | null> = {
  "T-Shirt": ["XS", "S", "M", "L", "XL", "XXL"],
  Dress: ["XS", "S", "M", "L", "XL", "XXL"],
  Pant: ["XS", "S", "M", "L", "XL", "XXL"],
  Hoodie: ["XS", "S", "M", "L", "XL", "XXL"],
  Jacket: ["XS", "S", "M", "L", "XL", "XXL"],

  Shoes: ["39", "40", "41", "42", "43", "44", "45"],
  Sandals: ["39", "40", "41", "42", "43", "44", "45"],
  Sneakers: ["39", "40", "41", "42", "43", "44", "45"],

  Bags: null,
  Jewelry: null,
  Watches: null,
  Belts: null,
  Hats: null,
  Sunglasses: null,
  Perfume: null,
};

export default function ShopClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<any[]>([]);

  /* Local UI state */
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [color, setColor] = useState(searchParams.get("color") || "");
  const [size, setSize] = useState(searchParams.get("size") || "");

  /* Fetch products */
  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      setProducts(data || []);
    };

    fetchProducts();
  }, []);

  /* Sync UI → URL */
  useEffect(() => {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (type) params.set("type", type);
    if (color) params.set("color", color);
    if (size) params.set("size", size);

    router.replace(`/shop?${params.toString()}`);
  }, [search, type, color, size, router]);

  /* Filtering */
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name
        ?.toLowerCase()
        .includes(search.toLowerCase());

      const matchesType = type ? p.type === type : true;
      const matchesColor = color ? p.colors?.includes(color) : true;
      const matchesSize = size ? p.sizes?.includes(size) : true;

      return matchesSearch && matchesType && matchesColor && matchesSize;
    });
  }, [products, search, type, color, size]);

  const allColors = Array.from(
    new Set(products.flatMap((p) => p.colors || []))
  );

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Shop</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <input
          type="text"
          placeholder="Search..."
          className="border p-3 rounded-lg"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-3 rounded-lg"
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setSize("");
          }}
        >
          <option value="">All Types</option>
          {Object.keys(SIZE_OPTIONS).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          className="border p-3 rounded-lg"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        >
          <option value="">All Colors</option>
          {allColors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {type && SIZE_OPTIONS[type] && (
          <select
            className="border p-3 rounded-lg"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="">All Sizes</option>
            {SIZE_OPTIONS[type]!.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            href={`/shop/${product.id}`}
            className="border rounded-xl overflow-hidden hover:shadow-lg transition bg-white"
          >
            <img
              src={product.images?.[0]}
              alt={product.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-4 space-y-1">
              <h2 className="font-semibold">{product.name}</h2>
              <p className="text-gray-600">{product.price} ETB</p>
            </div>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="mt-10 text-gray-500">
          No products match your filters.
        </p>
      )}
    </div>
  );
}
