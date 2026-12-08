import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  title: "ChrisBuilds | AI Web & Digital Product Builder",
  description: "I help founders turn ideas into scalable, conversion-focused products with high-impact digital experiences.",
  metadataBase: new URL("https://chrisbuids.vercel.app"),
  openGraph: {
    title: "ChrisBuilds | AI Web & Digital Product Builder",
    description: "I help founders turn ideas into scalable, conversion-focused products.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChrisBuilds | AI Web & Digital Product Builder",
    description: "I help founders turn ideas into scalable, conversion-focused products.",
  },
  verification: {
    google: "XKCwkYTwrwJEU8qnseZcxKZQh36VjtZ8dzsv4IVNzyk",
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
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="bg-[#0A0A0A] text-[#EDEDED] font-sans min-h-full flex flex-col selection:bg-[#1E3AFF] selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
