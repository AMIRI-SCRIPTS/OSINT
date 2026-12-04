import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "DETECTED — open source intelligence console",
  description:
    "A self-hostable OSINT console. Username sweeps, email intel, domain recon, IP intelligence, crypto and phone parsing.",
  metadataBase: new URL("https://detected.local"),
  openGraph: {
    title: "DETECTED",
    description: "Open source intelligence console. No API keys, no accounts, no telemetry.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        <Nav />
        <main className="mx-auto w-full max-w-6xl px-5 pb-24">{children}</main>
        <footer className="mx-auto w-full max-w-6xl px-5 py-10 text-[11px] font-mono text-neutral-500 hair border-t">
          DETECTED · MIT · public sources only · verify before you rely
        </footer>
      </body>
    </html>
  );
}