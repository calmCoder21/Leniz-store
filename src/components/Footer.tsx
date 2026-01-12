import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="relative w-10 h-10">
              <Image
                src="/Logo.jpeg"
                alt="Leniz Store Logo"
                fill
                className="object-contain rounded-lg"
              />
            </div>
            <span className="font-semibold text-lg">
              Leniz Store
            </span>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">
            Premium fashion for every style.
            <br />
            Dresses · Shoes · Streetwear
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-4">Shop</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <Link href="/shop" className="hover:text-black">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/shop?type=Dress" className="hover:text-black">
                Women
              </Link>
            </li>
            <li>
              <Link href="/shop?type=T-Shirt" className="hover:text-black">
                Men
              </Link>
            </li>
            <li>
              <Link href="/shop?type=Shoe" className="hover:text-black">
                Shoes
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <Phone size={16} />
              <a
                href="https://wa.me/251922429417"
                target="_blank"
                className="hover:text-black"
              >
                WhatsApp Order
              </a>
            </li>

            <li className="flex items-center gap-2">
              <Mail size={16} />
              <span>support@lenizstore.com</span>
            </li>

            <li className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Hawassa, Ethiopia</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Leniz Store. All rights reserved.
      </div>
    </footer>
  );
}
