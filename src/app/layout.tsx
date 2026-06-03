import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Osmé — Parfumerie de niche à Marseille",
  description:
    "Parfumerie de niche à Marseille, quartier Endoume. Sélection rare de créateurs du Sud, créations sur-mesure et ateliers de parfumerie.",
  keywords: ["parfumerie niche", "Marseille", "Endoume", "parfum sur-mesure", "ateliers parfumerie"],
  openGraph: {
    title: "Osmé — Parfumerie de niche à Marseille",
    description: "Composez le parfum qui vous ressemble.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
