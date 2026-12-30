import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LeftRailNav from "@/components/layout/LeftRailNav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ThemeProvider from "@/components/layout/ThemeProvider";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.role}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-sans bg-white text-[#0A0A0A] dark:bg-black dark:text-[#FAFAFA] transition-colors duration-200 selection:bg-black selection:text-white dark:selection:bg-[#FAFAFA] dark:selection:text-black min-h-screen flex flex-col">
        <ThemeProvider>
          <LeftRailNav />
          <main className="flex-1 w-full md:pl-[72px] pb-16 md:pb-0">
            <SmoothScroll>{children}</SmoothScroll>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
