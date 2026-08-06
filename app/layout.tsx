import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LuxeCart — Premium Shopping Experience",
    template: "%s | LuxeCart",
  },
  description:
    "Shop the finest collection of premium products. LuxeCart brings you exclusive deals, top brands, and a seamless shopping experience.",
  keywords: ["ecommerce", "premium", "shopping", "luxury", "online store"],
  authors: [{ name: "LuxeCart Team" }],
  creator: "LuxeCart",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://luxecart.store",
    siteName: "LuxeCart",
    title: "LuxeCart — Premium Shopping Experience",
    description:
      "Shop the finest collection of premium products. Exclusive deals, top brands, seamless experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxeCart — Premium Shopping Experience",
    description: "Shop the finest collection of premium products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#7c3aed" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{
              style: {
                background: "hsl(240 8% 8%)",
                border: "1px solid hsl(240 5% 16%)",
                color: "hsl(0 0% 95%)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}