"use client";

import { Toaster } from "sonner";
import { useTheme } from "./theme-provider";

export function PortfolioToaster() {
  const { theme } = useTheme();

  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      toastOptions={{
        style: {
          background: "var(--surface)",
          color: "var(--ink)",
          border: "1px solid var(--line-strong)",
          fontFamily: "var(--font-poppins), sans-serif",
          fontSize: "13px",
          borderRadius: "8px",
        },
      }}
    />
  );
}
