import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "AgriLease GIS - Next-Generation Agricultural Form Leasing",
  description: "End-to-end ecosystem connecting stakeholders across agricultural and renewable energy landscapes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased text-foreground bg-background`}>
        <Navbar />
        <main className="min-h-screen flex flex-col pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
