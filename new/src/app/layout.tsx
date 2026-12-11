import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Malo Tools - 65 Free Browser Tools, No Signup",
  description:
    "A directory of 65 free browser tools: generators (invoice, QR code, barcode, ID card, certificate), converters (temperature, units, image, PDF), calculators (age, z-score, regression, chi-square) and utilities (JSON formatter, CSV to JSON, base64, word counter, notepad). Everything runs in your browser; nothing is uploaded.",
  keywords: ["free online tools", "generator", "converter", "calculator", "JSON formatter", "QR code generator", "invoice generator", "no signup"],
  openGraph: {
    title: "Malo Tools - 65 Free Browser Tools",
    description: "Generators, converters, calculators and utilities that run in your browser. No signup.",
    siteName: "Malo Tools",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Malo Tools - 65 Free Browser Tools",
    description: "Generators, converters, calculators and utilities that run in your browser. No signup.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
