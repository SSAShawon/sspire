"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { HOME_SCROLL_REQUEST_KEY } from "@/lib/navigation";

export default function HomeNavigationScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    const sourcePathname = window.sessionStorage.getItem(HOME_SCROLL_REQUEST_KEY);
    if (!sourcePathname) return;

    window.sessionStorage.removeItem(HOME_SCROLL_REQUEST_KEY);
    if (pathname !== "/" || sourcePathname === "/") return;

    // Run after Next.js applies its route scroll restoration.
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
