"use client";

import Link from "next/link";
import type { ComponentProps, MouseEventHandler } from "react";

type HomeLinkProps = Omit<ComponentProps<typeof Link>, "href">;

export default function HomeLink({ onClick, ...props }: HomeLinkProps) {
  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    // Link scroll management can retain the current position when the target
    // page is already considered visible. Home navigation should always reset.
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return <Link {...props} href="/" scroll onClick={handleClick} />;
}
