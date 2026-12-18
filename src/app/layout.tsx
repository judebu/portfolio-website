import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { siteDescription, siteName, siteUrl } from "@/content/site";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400" },
    { path: "./fonts/poppins-500.woff2", weight: "500" },
    { path: "./fonts/poppins-600.woff2", weight: "600" },
    { path: "./fonts/poppins-800.woff2", weight: "800" },
  ],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} | Portfolio`, template: `%s | ${siteName}` },
  description: siteDescription,
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#18191c" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-dvh bg-canvas font-sans leading-[1.65] text-ink">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
