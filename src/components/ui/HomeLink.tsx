"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEventHandler } from "react";
import { HOME_SCROLL_REQUEST_KEY } from "@/lib/navigation";

type HomeLinkProps = Omit<ComponentProps<typeof Link>, "href">;

export default function HomeLink({ onClick, ...props }: HomeLinkProps) {
  const pathname = usePathname();

  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (props.target && props.target !== "_self")
    ) {
      return;
    }

    if (pathname === "/") {
      // A same-route Home click does not cause a Next.js navigation, so reset
      // the scroll position directly in that case.
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    // The root layout consumes this request after the destination route mounts,
    // so Next.js cannot overwrite the reset with its saved scroll position.
    window.sessionStorage.setItem(HOME_SCROLL_REQUEST_KEY, pathname);
  };

  return <Link {...props} href="/" scroll={false} onClick={handleClick} />;
}
