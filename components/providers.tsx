"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { I18nProvider } from "@/lib/i18n";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
        <I18nProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "hsl(222 47% 7%)",
                border: "1px solid hsl(217 33% 17%)",
                color: "hsl(210 40% 98%)",
              },
            }}
          />
        </I18nProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}