"use client";

import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Plus,
  LayoutDashboard,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getCart } from "@/lib/cart";

export default function Navbar() {
  const router = useRouter();

  /* Cart */
  const [count, setCount] = useState(0);
  const [bounce, setBounce] = useState(false);

  /* UI */
  const [menuOpen, setMenuOpen] = useState(false);

  /* Auth */
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [session, setSession] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  /* 🛒 Cart badge */
  useEffect(() => {
    const updateCount = () => {
      const cart = getCart();
      const total = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCount(total);
      setBounce(true);
      setTimeout(() => setBounce(false), 300);
    };

    updateCount();
    window.addEventListener("cart_updated", updateCount);
    window.addEventListener("storage", updateCount);

    return () => {
      window.removeEventListener("cart_updated", updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  /* 🔐 Auth + admin check */
  useEffect(() => {
    const initAuth = async () => {
      const { data } = await supabase.auth.getSession();
      const currentSession = data.session;
      setSession(currentSession);

      if (currentSession) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("is_admin")
          .eq("id", currentSession.user.id)
          .single();

        setIsAdmin(Boolean(profile?.is_admin));
      }

      setLoadingAuth(false);
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      initAuth();
    });

    return () => subscription.unsubscribe();
  }, []);

  /* 🚪 Logout */
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    router.push("/login");
    router.refresh();
  };

  const linkClass =
    "relative after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full";

  return (
    <nav className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            <Image
              src="/Logo.jpeg"
              alt="Leniz Store Logo"
              fill
              className="object-contain rounded-lg"
              priority
            />
          </div>
          <span className="font-semibold text-lg tracking-wide">
            Leniz Store
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/shop" className={linkClass}>
            Shop
          </Link>
          <Link href="/shop" className={linkClass}>
            Women
          </Link>
          <Link href="/shop" className={linkClass}>
            Men
          </Link>

          {/* 👤 Admin */}
          {!loadingAuth && session ? (
            isAdmin && (
              <div className="relative group">
                <div className="absolute -inset-6" />

                <button className="relative z-10 flex items-center justify-center w-9 h-9 rounded-full border hover:bg-black/5 transition">
                  <User size={18} />
                  <ChevronDown
                    size={14}
                    className="absolute -right-4 transition-transform group-hover:rotate-180"
                  />
                </button>

                <div
                  className="
                    absolute right-0 top-full mt-2 w-52
                    rounded-xl border bg-white shadow-xl
                    opacity-0 translate-y-2 scale-95
                    pointer-events-none
                    group-hover:opacity-100
                    group-hover:translate-y-0
                    group-hover:scale-100
                    group-hover:pointer-events-auto
                    transition-all duration-200 ease-out
                  "
                >
                  <Link
                    href="/admin"
                    className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-black/5 rounded-t-xl"
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>

                  <Link
                    href="/admin/add-product"
                    className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-black/5"
                  >
                    <Plus size={16} />
                    Add Product
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-b-xl"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            )
          ) : (
            !loadingAuth && (
              <Link
                href="/login"
                className="px-4 py-2 border rounded-lg hover:bg-black/5 transition"
              >
                Login
              </Link>
            )
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/shop" className="p-2 rounded-full hover:bg-black/5">
            <Search size={20} />
          </Link>

          <Link
            href="/cart"
            className="relative p-2 rounded-full hover:bg-black/5"
          >
            <ShoppingCart size={20} />
            {count > 0 && (
              <span
                className={`absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center ${
                  bounce ? "animate-bounce" : ""
                }`}
              >
                {count}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-black/5"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* 📱 Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-out overflow-hidden ${
          menuOpen ? "max-h-[600px]" : "max-h-0"
        }`}
      >
        <div className="border-t bg-white px-6 py-6 space-y-2">
          {["Shop", "Women", "Men"].map((item) => (
            <Link
              key={item}
              href="/shop"
              onClick={() => setMenuOpen(false)}
              className="block w-full py-3 border-b hover:bg-black/5 transition"
            >
              {item}
            </Link>
          ))}

          {!loadingAuth && session ? (
            isAdmin && (
              <div className="pt-4 space-y-2">
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 border-b hover:bg-black/5"
                >
                  Admin Dashboard
                </Link>

                <Link
                  href="/admin/add-product"
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 border-b hover:bg-black/5"
                >
                  Add Product
                </Link>

                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="block w-full py-3 text-left text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            )
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block py-3 hover:bg-black/5"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
