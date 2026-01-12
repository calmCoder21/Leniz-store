import { supabase } from "@/lib/supabase";
import ProductClient from "./product-client";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (!product) {
    return (
      <div className="p-20 text-center text-gray-500">
        Product not found
      </div>
    );
  }

  return <ProductClient product={product} />;
}
