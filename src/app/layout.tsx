import type { Metadata, Viewport } from "next";
import "@fontsource/fredoka/latin-500.css";
import "@fontsource/fredoka/latin-600.css";
import "@fontsource/fredoka/latin-700.css";
import "@fontsource/nunito/latin-600.css";
import "@fontsource/nunito/latin-700.css";
import "@fontsource/nunito/latin-800.css";
import "@fontsource/noto-sans-gujarati/gujarati-500.css";
import "@fontsource/noto-sans-gujarati/gujarati-700.css";
import "@fontsource/dancing-script/latin-600.css";
import "@fontsource/dancing-script/latin-700.css";
import "./globals.css";
import { AppProvider } from "@/hooks/useApp";
import { AppShell } from "@/components/layout/AppShell";
import { PwaRegistrar } from "@/components/layout/PwaRegistrar";

export const metadata: Metadata = {
  title: "Kids Learning World — Play, Learn & Shine!",
  description:
    "An offline-first, ad-free, bilingual (English & Gujarati) educational platform for kids aged 4–8.",
  applicationName: "Kids Learning World",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Kids World",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#38BDF8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-200 selection:text-[#27324A]">
        <AppProvider>
          <PwaRegistrar />
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
