
import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import HomeNavigationScrollReset from "@/components/ui/HomeNavigationScrollReset";
import { Toaster } from "sonner";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SSPIRE | Premium Gaming Cafe",
    template: "%s | SSPIRE",
  },
  description:
    "Experience premium gaming at SSPIRE. Explore gaming rooms, discover games and book your gaming station.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <HomeNavigationScrollReset />
        </Suspense>
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111b2d",
              border: "1px solid #2b3b55",
              color: "#f8fafc",
            },
          }}
        />
      </body>
    </html>
  );
}
