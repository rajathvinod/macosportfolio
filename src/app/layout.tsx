import type { Metadata } from "next";
import { Inter, Playfair_Display, VT323, Caveat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const vt323 = VT323({
  weight: "400",
  variable: "--font-vt323",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rajath | Developer Portfolio",
  description: "A macOS-style interactive developer portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${vt323.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="h-full flex flex-col font-sans overflow-hidden select-none">
        {children}
      </body>
    </html>
  );
}
