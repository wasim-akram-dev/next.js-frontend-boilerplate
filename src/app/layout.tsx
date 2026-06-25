import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { inter } from "./fonts";
import "./globals.css";
import Providers from "@/Providers/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// const inter = Inter({
//   subsets: ['latin'],
//   variable: '--font-inter',
//   display: 'swap',
// })

// const roboto_mono = Roboto_Mono({
//   subsets: ['latin'],
//   variable: '--font-roboto-mono',
//   display: 'swap',
// })

export const metadata: Metadata = {
  title: "Next.js TypeScript Starter Pack",
  description:
    "This is a Frontend Starter Pack Using Next.js, TypeScript and TailwindCSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.className}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        // className={`${inter.variable} ${roboto_mono.variable}`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
