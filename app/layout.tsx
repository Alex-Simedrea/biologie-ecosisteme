import type { Metadata } from "next";
import { Anton, Lora, Inter } from "next/font/google";
import "./globals.css";

const fontDisplay = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const fontSerif = Lora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
});

const fontSans = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ecosisteme & Sănătate Umană",
  description: "Efectele deteriorării ecosistemelor asupra sănătății umane",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body
        className={`${fontDisplay.variable} ${fontSerif.variable} ${fontSans.variable} font-sans antialiased selection:bg-toxic-green selection:text-black min-h-screen bg-void text-off-white`}
      >
        <div className="fixed inset-0 z-0 pointer-events-none noise-bg-dark opacity-40 mix-blend-overlay"></div>
        {children}
      </body>
    </html>
  );
}
