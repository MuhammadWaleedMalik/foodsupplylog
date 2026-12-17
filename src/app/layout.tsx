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
  icons: {"icon":"/foodsupplylog.png"},

  title: "foodsupplylog",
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
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="foodsupplylog.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/foodsupplylog-brand.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />foodsupplylog.com</a></div>
        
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

