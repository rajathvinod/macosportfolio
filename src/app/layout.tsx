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

const SITE_URL = "https://rajathvinod.github.io/macosportfolio";

export const metadata: Metadata = {
  metadataBase: new URL("https://rajathvinod.github.io"),
  title: "Rajath Vinod | Software Engineer — macOS Portfolio",
  description:
    "Interactive macOS & iOS portfolio of Rajath Vinod, Frontend-focused Software Engineer specializing in Next.js, React, React Native, TypeScript, and full-stack systems.",
  keywords: [
    "Rajath Vinod",
    "Software Engineer",
    "Frontend Developer",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "React Native Developer",
    "TypeScript",
    "macOS Portfolio",
  ],
  authors: [{ name: "Rajath Vinod", url: "https://github.com/rajathvinod" }],
  creator: "Rajath Vinod",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "Rajath Vinod — Portfolio",
    title: "Rajath Vinod | Software Engineer — Interactive macOS Portfolio",
    description:
      "Explore Rajath Vinod's interactive macOS portfolio (or switch to standard recruiter view). Built PrepFree (93K+ users), DeskPilot, and PageStreak.",
    images: [
      {
        url: "/macosportfolio/RajathPixel.png",
        width: 512,
        height: 512,
        alt: "Rajath Vinod Pixel Portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajath Vinod | Software Engineer — macOS Portfolio",
    description:
      "Interactive macOS & iOS portfolio of Rajath Vinod (Next.js, React Native, TypeScript).",
    images: ["/macosportfolio/RajathPixel.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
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
