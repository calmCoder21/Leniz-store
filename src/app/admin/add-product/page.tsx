"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { CheckCircle, XCircle } from "lucide-react";

/* 🔧 Smart size options */
const SIZE_OPTIONS: Record<string, string[] | null> = {
  // Clothing
  "T-Shirt": ["XS", "S", "M", "L", "XL", "XXL"],
  Dress: ["XS", "S", "M", "L", "XL", "XXL"],
  Pant: ["XS", "S", "M", "L", "XL", "XXL"],
  Hoodie: ["XS", "S", "M", "L", "XL", "XXL"],
  Jacket: ["XS", "S", "M", "L", "XL", "XXL"],

  // Footwear
  Shoes: ["39", "40", "41", "42", "43", "44", "45"],
  Sandals: ["39", "40", "41", "42", "43", "44", "45"],
  Sneakers: ["39", "40", "41", "42", "43", "44", "45"],

  // No size products
  Bags: null,
  Jewelry: null,
  Watches: null,
  Belts: null,
  Hats: null,
  Sunglasses: null,
  Perfume: null,
};

type ToastType = "success" | "error";

export default function AddProductPage() {
  const router = useRouter();
  const [authLoading, setAuthLoading] = useState(true);

  /* Product state */
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [images, setImages] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);

  /* Toast */
  const [toast, setToast] = useState<{
    type: ToastType;
    message: string;
  } | null>(null);

  const showToast = (type: ToastType, message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  /* 🔐 Auth check */
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.push("/login");
      } else {
        setAuthLoading(false);
      }
    };
    checkSession();
  }, [router]);

  if (authLoading) {
    return <p className="p-10">Checking authentication...</p>;
  }

  const handleSubmit = async () => {
    if (!name || !price || !type || !description) {
      showToast("error", "Please fill all required fields");
      return;
    }

    if (!images || images.length === 0) {
      showToast("error", "Please upload at least one image");
      return;
    }

    setLoading(true);

    try {
      /* 1️⃣ Upload images */
      const formData = new FormData();
      Array.from(images).forEach((file) => {
        formData.append("files", file);
      });

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error("Image upload failed");
      }

      /* 2️⃣ Save product */
      const { error } = await supabase.from("products").insert({
        name,
        price: Number(price),
        type,
        description,
        sizes: SIZE_OPTIONS[type] ? sizes : [],
        colors,
        images: uploadData.urls,
      });

      if (error) throw error;

      showToast("success", "Product added successfully!");

      /* Reset */
      setName("");
      setPrice("");
      setType("");
      setDescription("");
      setSizes([]);
      setColors([]);
      setImages(null);
    } catch (err: any) {
      showToast("error", err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-lg text-white animate-slide-in
          ${toast.type === "success" ? "bg-green-600" : "bg-red-600"}`}
        >
          {toast.type === "success" ? (
            <CheckCircle size={20} />
          ) : (
            <XCircle size={20} />
          )}
          <span className="font-medium">{toast.message}</span>
        </div>
      )}

      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8 space-y-6">
        <h1 className="text-3xl font-bold">Add New Product</h1>

        {/* Name */}
        <input
          className="border rounded-lg p-3 w-full"
          placeholder="Product Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Price */}
        <input
          type="number"
          className="border rounded-lg p-3 w-full"
          placeholder="Price (ETB) *"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Type */}
        <select
          className="border rounded-lg p-3 w-full"
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setSizes([]);
          }}
        >
          <option value="">Select Product Type *</option>
          {Object.keys(SIZE_OPTIONS).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        {/* Sizes */}
        {type && SIZE_OPTIONS[type] && (
          <div>
            <p className="font-medium mb-2">Available Sizes</p>
            <div className="flex flex-wrap gap-4">
              {SIZE_OPTIONS[type]!.map((size) => (
                <label key={size} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={sizes.includes(size)}
                    onChange={(e) =>
                      setSizes(
                        e.target.checked
                          ? [...sizes, size]
                          : sizes.filter((s) => s !== size)
                      )
                    }
                  />
                  {size}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        <textarea
          className="border rounded-lg p-3 w-full min-h-[120px]"
          placeholder="Product description *"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Colors */}
        <input
          className="border rounded-lg p-3 w-full"
          placeholder="Colors (Black, White, Red)"
          onChange={(e) =>
            setColors(
              e.target.value
                .split(",")
                .map((c) => c.trim())
                .filter(Boolean)
            )
          }
        />

        {/* Images */}
        <input
          type="file"
          multiple
          onChange={(e) => setImages(e.target.files)}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          {loading ? "Saving Product..." : "Add Product"}
        </button>
      </div>
    </div>
  );
}
