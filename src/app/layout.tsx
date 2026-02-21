import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coffeehunt.co"),
  title: {
    default: "CoffeeHunt — Discover Your Perfect Coffee Setup",
    template: "%s | CoffeeHunt",
  },
  description:
    "Your guide to finding the best espresso machines, grinders, and coffee gear. Honest reviews, comparisons, and buying guides.",
  openGraph: {
    title: "CoffeeHunt — Discover Your Perfect Coffee Setup",
    description:
      "Your guide to finding the best espresso machines, grinders, and coffee gear.",
    url: "https://coffeehunt.co",
    siteName: "CoffeeHunt",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoffeeHunt",
    description:
      "Your guide to finding the best espresso machines, grinders, and coffee gear.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('coffeehunt-theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans bg-bg text-text-primary antialiased`}
      >
        <ThemeProvider>
          <Header />
          <main className="min-h-screen ambient-glow">{children}</main>
          <Footer />
          <MobileBottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
