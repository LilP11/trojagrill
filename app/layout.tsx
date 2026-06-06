import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Troja Grill am Rathaus | Türkisches Restaurant in Bad Homburg",
  description:
    "Troja Grill am Rathaus in Bad Homburg: frischer Döner, Lahmacun, Pide, Falafel und türkische Grillspezialitäten in der Louisenstraße 115.",
  keywords: [
    "Troja Grill",
    "Bad Homburg",
    "Döner",
    "Lahmacun",
    "Pide",
    "Türkisches Restaurant",
    "Kebap",
  ],
  openGraph: {
    title: "Troja Grill am Rathaus",
    description:
      "Authentische türkische Grillküche, täglich frisch zubereitet im Herzen von Bad Homburg.",
    type: "website",
    locale: "de_DE",
    images: [
      {
        url: "/images/troja-grill-hero.png",
        width: 1536,
        height: 1024,
        alt: "Türkische Grillspezialitäten bei Troja Grill",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-stone-950 text-stone-50 font-sans antialiased">{children}</body>
    </html>
  );
}
