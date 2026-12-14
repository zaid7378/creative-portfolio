import type { Metadata } from "next";
import { DM_Mono, Handjet, Inter, Just_Me_Again_Down_Here } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { studio } from "./data";

const display = Handjet({
  variable: "--font-handjet",
  subsets: ["latin"],
  axes: ["ELGR", "ELSH"],
  display: "swap",
});

const hand = Just_Me_Again_Down_Here({
  variable: "--font-justme",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const mono = DM_Mono({
  variable: "--font-dmmono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${studio.name} — ${studio.role}`,
  description: `${studio.name}: ${studio.tagline}. ${studio.availability}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${hand.variable} ${mono.variable} ${sans.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[1] mix-blend-multiply" />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
