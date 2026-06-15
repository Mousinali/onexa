import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import 'remixicon/fonts/remixicon.css'
import { LenisProvider } from "@/components/lenis-provider";
import { Navbar } from "@/components/navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Onexa - Education & Learning",
  description: "Your platform for learning and growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${inter.className} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-black" suppressHydrationWarning>
        <LenisProvider>
          <Navbar />
          <div className="pt-20 flex-1 flex flex-col">
            {children}
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
