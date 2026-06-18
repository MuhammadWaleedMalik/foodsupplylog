import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Food Supply Log | Global Wholesale & Supply Chain Solutions",
  description: "High-quality global food commodities supply. We manage sourcing, certification, and cold chain logistics directly from premium origins to your destination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-background font-sans text-foreground antialiased">
        <AuthProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <AuthProviderClientSettingsWrapper />
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}

// Simple helper component to load custom CSS or settings if needed
function AuthProviderClientSettingsWrapper() {
  return null;
}

