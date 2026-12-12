import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorEffect from "@/components/effects/CursorEffect";
import ScrollPixelEffect from "@/components/effects/ScrollPixelEffect";
import ScrollReveal from "@/components/effects/ScrollReveal";

export const metadata: Metadata = {
  title: "WYNN. — Arwin Marinta",
  description: "Full Stack Developer portfolio",

  icons: {
    icon: "/images/Logo WYNN.png",
    shortcut: "/images/Logo WYNN.png",
    apple: "/images/Logo WYNN.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main id="app">
          <div className="reveal">{children}</div>
        </main>
        <Footer />
        <CursorEffect />
        <ScrollPixelEffect />
        <ScrollReveal />
      </body>
    </html>
  );
}
