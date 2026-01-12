import { supabase } from "@/lib/supabase";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .limit(8);

  return (
    <main className="bg-[#fafafa]">
      {/* HERO SECTION */}
<section className="relative overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-white to-neutral-200" />

  <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
    
    {/* LEFT – TEXT */}
    <div>
      <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-neutral-900">
        Timeless Fashion
        <br />
        <span className="text-neutral-600">
          Made for You
        </span>
      </h1>

      <p className="text-lg text-neutral-600 mb-8">
        Discover premium dresses, shoes, and streetwear
        crafted to elevate your everyday style.
      </p>

      <div className="flex gap-4">
        <Link
          href="/shop"
          className="bg-black text-white px-7 py-3 rounded-full font-medium hover:bg-neutral-800 transition"
        >
          Shop Collection
        </Link>

        <Link
          href="/shop?type=Dress"
          className="border border-black px-7 py-3 rounded-full font-medium hover:bg-black hover:text-white transition"
        >
          Women
        </Link>
      </div>
    </div>

    {/* RIGHT – HERO IMAGE */}
<div className="relative md:pl-10">
  <div className="relative mx-auto max-w-sm md:max-w-md">
    <div className="absolute -inset-4 bg-neutral-300/40 rounded-3xl blur-xl" />

    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-white">
      <Image
        src="/hero-product.jpg"
        alt="Featured Leniz product"
        fill
        className="object-cover"
        priority
        unoptimized
      />
    </div>
  </div>
</div>


  </div>
</section>


      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900">
              Featured Products
            </h2>
            <p className="text-neutral-500 mt-1">
              Handpicked styles you’ll love
            </p>
          </div>

          <Link
            href="/shop"
            className="text-sm font-medium hover:underline"
          >
            View all →
          </Link>
        </div>

        {!products || products.length === 0 ? (
          <p className="text-neutral-500">No products yet</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.id}`}
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">
                  <div className="relative aspect-square bg-neutral-100">
                    {product.images?.[0] ? (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-300"
                        unoptimized
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-neutral-400 text-sm">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-sm text-neutral-900 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-neutral-600 text-sm mt-1">
                      {product.price} ETB
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
