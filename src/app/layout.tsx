import type { Metadata } from "next";
import { Playfair_Display, Tangerine, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karol Bagh Designer Sarees — Banarasi · Kanjivaram · Designer Drapes",
  description:
    "A small Karol Bagh saree boutique. Curated Banarasi, Kanjivaram, Chiffon, Georgette and designer drapes. WhatsApp consultations, in-store draping, NRI shipping. New Delhi.",
  authors: [{ name: "Karol Bagh Designer Sarees" }],
  keywords: [
    "Karol Bagh saree shop",
    "designer sarees Delhi",
    "Banarasi saree Karol Bagh",
    "Kanjivaram silk Delhi",
    "bridal saree Karol Bagh",
    "NRI saree shipping",
    "Chiffon saree boutique",
    "trousseau sarees Delhi",
  ],
  openGraph: {
    title: "Karol Bagh Designer Sarees — Delhi",
    description: "Hand-picked silks &amp; designer drapes. Karol Bagh, New Delhi.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${tangerine.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <div className="silk-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
