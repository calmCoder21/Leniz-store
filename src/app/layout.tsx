import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* 🌍 SEO Metadata */
export const metadata: Metadata = {
  metadataBase: new URL("https://lenizstore.com"), // change when deployed

  title: {
    default: "Leniz Store | Fashion for Men & Women in Hawassa",
    template: "%s | Leniz Store",
  },

  description:
    "Leniz Store is a fashion store for men and women in Hawassa, Ethiopia. Discover stylish dresses, shoes, streetwear, and premium outfits at affordable prices.",

  keywords: [
    "Leniz Store",
    "fashion store in Hawassa",
    "Ethiopia fashion",
    "men fashion Ethiopia",
    "women fashion Ethiopia",
    "dresses in Hawassa",
    "shoes Ethiopia",
    "streetwear Ethiopia",
  ],

  authors: [{ name: "Leniz Store" }],
  creator: "Leniz Store",
  publisher: "Leniz Store",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_ET",
    url: "https://lenizstore.com",
    siteName: "Leniz Store",
    title: "Leniz Store | Fashion for Men & Women in Hawassa",
    description:
      "Shop premium fashion for men and women in Hawassa, Ethiopia. Dresses, shoes, and modern streetwear at Leniz Store.",
    images: [
      {
        url: "/og-image.jpg", // add later (1200x630 recommended)
        width: 1200,
        height: 630,
        alt: "Leniz Store Fashion Collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Leniz Store | Fashion for Men & Women",
    description:
      "Discover modern fashion for men and women in Hawassa, Ethiopia. Shop now at Leniz Store.",
    images: ["/og-image.jpg"],
  },

  alternates: {
    canonical: "https://lenizstore.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
