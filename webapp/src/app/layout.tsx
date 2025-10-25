import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lion Eating Grass",
  description:
    "An immersive Next.js tableau exploring the rare moment a lion grazes in the savanna.",
  openGraph: {
    title: "Lion Eating Grass",
    description:
      "Experience a tranquil savanna vignette of a lion gently grazing among emerald fields.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lion Eating Grass",
    description:
      "Interactive visualization of a carnivore experimenting with herbivory.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
