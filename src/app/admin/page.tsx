"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { CheckCircle, XCircle } from "lucide-react";

type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  images: string[];
  is_active: boolean;
  colors?: string[];
  sizes?: string[];
};

type ToastType = "success" | "error";

const ITEMS_PER_PAGE = 5;

export default function AdminPage() {
  const router = useRouter();

  /* Core state */
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  /* Pagination */
  const [page, setPage] = useState(1);

  /* Per-item loading */
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  /* Delete confirmation */
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  /* Toast */
  const [toast, setToast] = useState<{
    type: ToastType;
    message: string;
  } | null>(null);

  /* Edit */
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [editData, setEditData] = useState<{
    name: string;
    description: string;
    price: number | string;
    colorsText: string;
    sizesText: string;
  } | null>(null);

  /* Toast helper */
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
        await fetchProducts();
        setLoading(false);
      }
    };
    checkSession();
  }, [router]);

  /* Fetch products */
  const fetchProducts = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setProducts(data);
  };

  /* 🔍 Search */
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  /* Pagination logic */
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  /* 👁️ Toggle visibility */
  const toggleVisibility = async (id: string, isActive: boolean) => {
    setActionLoading(id);

    const { error } = await supabase
      .from("products")
      .update({ is_active: !isActive })
      .eq("id", id);

    if (error) {
      showToast("error", "Failed to update visibility");
    } else {
      showToast("success", isActive ? "Product hidden" : "Product visible");
      fetchProducts();
    }

    setActionLoading(null);
  };

  /* 🗑️ Delete */
  const deleteProduct = async (id: string) => {
    setActionLoading(id);

    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      showToast("error", "Failed to delete product");
    } else {
      showToast("success", "Product deleted");
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }

    setConfirmDeleteId(null);
    setActionLoading(null);
  };

  /* ✏️ Start edit */
  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditData({
      name: product.name,
      description: product.description || "",
      price: product.price,
      colorsText: (product.colors || []).join(", "),
      sizesText: (product.sizes || []).join(", "),
    });
  };

  /* 💾 Save edit */
  const saveEdit = async (id: string) => {
    if (!editData) return;

    setSaving(true);

    const colors = editData.colorsText
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    const sizes = editData.sizesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const { error } = await supabase
      .from("products")
      .update({
        name: editData.name,
        description: editData.description,
        price: Number(editData.price),
        colors,
        sizes,
      })
      .eq("id", id);

    setSaving(false);

    if (error) {
      showToast("error", error.message);
    } else {
      showToast("success", "Product updated");
      setEditingId(null);
      fetchProducts();
    }
  };

  if (loading) {
    return <p className="p-6 md:p-10">Checking authentication...</p>;
  }

  return (
    <div className="p-4 sm:p-6 md:p-10 relative">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-4 right-4 md:top-6 md:right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-lg text-white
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

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full md:w-72"
          />

          <Link
            href="/admin/add-product"
            className="px-4 py-2 bg-black text-white rounded-lg font-medium
                      hover:bg-black/90 transition whitespace-nowrap text-center"
          >
            + Add Product
          </Link>
        </div>
      </div>

      {/* Products */}
      <div className="space-y-4">
        {paginatedProducts.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded-xl bg-white shadow-sm space-y-4"
          >
            {/* Row becomes column on mobile */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Image */}
              <div className="relative w-full sm:w-20 h-48 sm:h-20 bg-gray-100 rounded-lg overflow-hidden">
                {product.images?.[0] && (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-gray-600">{product.price} ETB</p>
                <p
                  className={`text-sm font-medium ${
                    product.is_active ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {product.is_active ? "Visible" : "Hidden"}
                </p>
              </div>

              {/* Actions wrap on mobile */}
              <div className="flex flex-wrap gap-2">
                <button
                  disabled={actionLoading === product.id}
                  onClick={() =>
                    toggleVisibility(product.id, product.is_active)
                  }
                  className="px-4 py-1.5 border rounded-lg text-sm disabled:opacity-50"
                >
                  {actionLoading === product.id
                    ? "..."
                    : product.is_active
                    ? "Hide"
                    : "Show"}
                </button>

                <button
                  onClick={() => startEdit(product)}
                  className="px-3 py-1 border rounded-lg"
                >
                  Edit
                </button>

                {confirmDeleteId === product.id ? (
                  <>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      disabled={actionLoading === product.id}
                      className="px-4 py-1.5 bg-red-600 text-white rounded-lg"
                    >
                      {actionLoading === product.id ? "..." : "Confirm"}
                    </button>
                    <button
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-4 py-1.5 border rounded-lg"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setConfirmDeleteId(product.id)}
                    className="px-4 py-1.5 bg-red-600 text-white rounded-lg"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>

            {/* Edit Panel */}
            {editingId === product.id && editData && (
              <div className="bg-gray-50 p-4 rounded-xl space-y-3">
                <input
                  className="border p-2 rounded w-full"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                />

                <input
                  type="number"
                  className="border p-2 rounded w-full"
                  value={editData.price}
                  onChange={(e) =>
                    setEditData({ ...editData, price: e.target.value })
                  }
                />

                <textarea
                  className="border p-2 rounded w-full"
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      description: e.target.value,
                    })
                  }
                />

                <input
                  className="border p-2 rounded w-full"
                  placeholder="Black, White, Red"
                  value={editData.colorsText}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      colorsText: e.target.value,
                    })
                  }
                />

                <input
                  className="border p-2 rounded w-full"
                  placeholder="XS, S, M, L"
                  value={editData.sizesText}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      sizesText: e.target.value,
                    })
                  }
                />

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => saveEdit(product.id)}
                    disabled={saving}
                    className="px-4 py-2 bg-black text-white rounded"
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>

                  <button
                    onClick={() => setEditingId(null)}
                    className="px-4 py-2 border rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination wraps on mobile */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 border rounded ${
                page === i + 1 ? "bg-black text-white" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {filteredProducts.length === 0 && (
        <p className="mt-10 text-gray-500 text-center">No products found.</p>
      )}
    </div>
  );
}
