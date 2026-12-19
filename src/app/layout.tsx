import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { CommandMenu } from "@/components/command-menu";
import { MotionRoot } from "@/components/motion-primitives";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { PortfolioToaster } from "@/components/toaster";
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

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111215" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
  ],
};

// Synchronously apply persisted/preferred theme before paint to avoid flash.
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem("theme");
    var isDark = stored === "dark" || (stored !== "light" && (stored === null || window.matchMedia("(prefers-color-scheme: dark)").matches));
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-canvas font-sans leading-[1.65] text-ink">
        <ThemeProvider>
          <MotionRoot>
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
            <CommandMenu />
            <PortfolioToaster />
          </MotionRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}
