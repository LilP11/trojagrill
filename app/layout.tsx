import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Troja Grill am Rathaus | Bad Homburg",
  description:
    "Authentische türkische Grillspezialitäten in Bad Homburg. Döner, Lahmacun, Pide und mehr. Louisenstraße 115, Bad Homburg.",
  keywords: ["Troja Grill", "Bad Homburg", "Döner", "Türkisch", "Kebap", "Restaurant"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#0D0D0D] text-[#F0EDE8] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
